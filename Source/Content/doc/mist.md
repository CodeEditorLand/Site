---
title: Mist
section: "Elements"
order: 6
description:
    Mist is a local DNS isolation server that intercepts all DNS queries for the
    editor.land zone, resolving its fixed private names to loopback and
    refusing every external name when its opt-in DNS feature is enabled.
---

<a id="mist-dns-isolation-server"></a>

[Land](https://github.com/CodeEditorLand/Land)'s private networking layer is
[Mist](https://github.com/CodeEditorLand/Mist): a Rust library that can run an
authoritative Hickory DNS server for the `editor.land` zone on loopback, plus a
local-first resolver and an optional JSON-RPC WebSocket transport. When its DNS
server is compiled and started, it binds only `127.0.0.1`, answers the fixed
`editor.land` records itself, and refuses every other name rather than
forwarding it. There is no upstream forwarder and no allowlist in the current
checkout.

> [!IMPORTANT]
> The DNS server and the WebSocket transport are **opt-in Cargo features**, both
> off by default (`default = []`). Without `--features DNS`, Mist compiles no
> Hickory server, zone or resolver. Starting the server additionally requires
> `MistDNS=Enabled` in the runtime environment. The current `Element/Mist`
> checkout is `ba0c2454` (2026-12-27), pinned by `Element` `a0dcb144`; Land root
> HEAD `d8c80b5f` still records `Element` at `cc2ebac2` (Mist `edd16b36`).

## Why DNS isolation

VS Code extensions run arbitrary code. Without a network boundary a compromised
or buggy extension can resolve any hostname and exfiltrate data through DNS.
[Mist](https://github.com/CodeEditorLand/Mist) offers a local policy point: the
authoritative server answers only names in the `editor.land` zone, binds only
loopback, and returns `REFUSED` for every other name. The zone's A records all
point at loopback addresses, so `*.editor.land` names never leave the machine.

Consumers must opt in. In the current checkout [Air](https://github.com/CodeEditorLand/Air)'s
HTTP client attaches Mist's `Resolver::Loopback` only when Air is built with the
`MistDNS` feature and `MistDNS` is enabled at runtime; otherwise it uses the
default resolver. [Mountain](https://github.com/CodeEditorLand/Mountain) carries
opt-in `MistDNS` and `MistWebSocket` features; neither is in its default feature
set. [SideCar](https://github.com/CodeEditorLand/SideCar) no longer depends on
Mist and ships no DNS-override preload script.

## Architecture

Mist's crate root is `Configuration/Source/Library.rs`. `Template`, `Assembly`,
`Boundary` and `Function` are always compiled; the `DNS` feature adds `Server`,
`Zone`, `Resolver` and `ForwardSecurity`; the `WebSocket` feature adds the
WebSocket transport.

<img src="/Mermaid/a08c62373866bebb.svg" alt="Mermaid diagram" />

### Module Map

| Path                                                                                                                     | Purpose                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| [`Configuration/Source/Library.rs`](https://github.com/CodeEditorLand/Mist/tree/Current/Configuration/Source/Library.rs) | Crate root; declares feature-gated modules and re-exports                                                                                   |
| `Configuration/Source/Function.rs`                                                                                       | Crate-root entry points: `Function::Start::Fn`, `Function::Port::Fn`, `Function::Enabled::Fn`, `Function::DNSPort::Const`                   |
| `Configuration/Source/Server.rs`, `Server/Build.rs`, `Server/Serve.rs`                                                   | Hickory catalog and loopback UDP/TCP listeners                                                                                              |
| `Configuration/Source/Zone.rs`, `Zone/Authority.rs`, `Zone/Record.rs`, `Zone/Handler.rs`, `Zone/Custom.rs`               | `editor.land` zone handler and its fixed SOA/NS/A records                                                                                   |
| `Configuration/Source/Resolver.rs`, `Resolver/Loopback.rs`, `Resolver/Land.rs`                                           | `reqwest::dns::Resolve` implementations: loopback short-circuit and the Tokio resolver that queries Mist's own server                       |
| `Configuration/Source/Resolver/Tokio/`                                                                                   | UDP/TCP exchange, wire helpers, CNAME/reply handling, A/AAAA resolution, typed records, positive TTL cache, opt-in search and hosts         |
| `Configuration/Source/ForwardSecurity.rs`                                                                                | Documentation-only boundary module: pins the no-forwarding and loopback-only policy; there is no allowlist or upstream forwarder to edit    |
| `Configuration/Source/WebSocket.rs` and its `Dispatch/` and `Runtime/` children                                          | JSON-RPC over WebSocket for the [Sky](https://github.com/CodeEditorLand/Sky)↔[Cocoon](https://github.com/CodeEditorLand/Cocoon) direct path |

## Hickory DNS

[Mist](https://github.com/CodeEditorLand/Mist) is built on Hickory DNS (formerly Trust-DNS), a pure-Rust async DNS
library. With the `DNS` feature, `Server::Serve::Fn` binds UDP and TCP on
`127.0.0.1:<port>`, checks that the requested address and both bound sockets
are loopback, and serves until the server stops. `Server::Build::Fn` builds a
catalog with exactly one authoritative `editor.land.` handler; a name with no
matching handler is `REFUSED` by `Catalog::lookup`. No allowlist or upstream
forwarder is configured. The `hickory-server` and `hickory-proto` dependencies
are optional and only compiled under the `DNS` feature.

## Zone configuration

The authoritative zone covers `editor.land` and a fixed set of names. The
records are built in memory by `Zone::Record::Fn`; no zone file on disk is
required. The SOA has serial `2025010100` and NS `ns1.editor.land.`; all records
use TTL 300. A records exist for the apex `editor.land`, `ns1`, `editor`, `www`,
`localhost`, `sidecar` and `cocoon`, each a loopback address (`127.0.0.1` or
`127.0.(index / 255).(index % 255)`). AXFR transfers are denied
(`AxfrPolicy::Deny`). The zone is fixed literals, not a wildcard: a name outside
the listed records is not resolved by this zone.

### Resolution Rules

| Query Pattern                  | Response            | Behavior                                                    |
| ------------------------------ | ------------------- | ----------------------------------------------------------- |
| Listed `editor.land` names     | loopback `A` record | Authoritative answer from the zone                          |
| Other `*.editor.land` names    | zone lookup result  | No wildcard is generated; the fixed record list is the zone |
| Any name outside `editor.land` | `REFUSED`           | No forwarding, no upstream resolver, no allowlist           |

The distinction matters: an unlisted host is refused rather than reported as
`NXDOMAIN`, because `NXDOMAIN` would claim the name does not exist while the
truth is that this resolver will not answer for it.

## Resolver and cache

`Resolver::Loopback` implements `reqwest::dns::Resolve`: it returns
`[127.0.0.1:0]` for `editor.land` or a name ending in `.editor.land`, and an
empty iterator for any other name so `reqwest` falls through to system
resolution. No server is consulted and the port plays no part in that answer.

`Resolver::Land::Fn` builds the `Resolver::Tokio` resolver, which queries Mist's
own DNS server on `127.0.0.1:<port>` over UDP with `hickory-proto` messages:

- retries a timed-out UDP attempt once (two sends maximum, fixed 2 s per
  attempt) and falls back to DNS-over-TCP on the same loopback port when the
  reply carries the TC bit;
- follows in-reply and cross-reply CNAME chains with a bounded hop count
  (maximum 8) and loop detection;
- queries both `A` and `AAAA` for addresses, deduplicates answers and keeps the
  minimum answer TTL;
- supports typed record lookups (`ResolveRecords` for A, AAAA, CNAME, NS, SOA,
  MX, TXT, ANY; literal names only);
- keeps a TTL-aware positive-answer cache, maximum 256 live entries per
  resolver instance, evicting the earliest-expiry entry when full; zero-TTL and
  empty answers are not cached;
- opts in to search-domain suffix expansion and `/etc/hosts`-style entries;
  both default to empty.

Limits: no DNSSEC validation (no DO bit, no RRSIG/DNSKEY/DS validation and no
trust anchors); no EDNS0, DoT, DoH or 0x20; it never falls back to a system
resolver and caches positive answers only; timeouts are fixed per attempt or
phase with no overall lookup deadline. `ResolveRecords` does not return
additionals or authorities.

## DNSSEC

The current zone is **not DNSSEC-signed**. `Zone::Record::Fn` builds plain
SOA/NS/A rdata; no RRSIG or DNSKEY is produced, no signing key is generated or
persisted, and the resolver does not validate DNSSEC. `ring` is not a
dependency of Mist. Earlier documentation that described ECDSA P-256 signing
does not match this checkout.

## WebSocket Transport

With the `websocket` feature, [Mist](https://github.com/CodeEditorLand/Mist) carries a local JSON-RPC-over-WebSocket transport for a direct
[Sky](https://github.com/CodeEditorLand/Sky)→[Cocoon](https://github.com/CodeEditorLand/Cocoon) path. The point is to
remove the Tauri-invoke + Mountain-gRPC double hop on extension-API traffic.

| Aspect      | Detail                                                                                                                                                                                 |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Port        | `5051` in the Mountain/Sky integration - `Mist::WebSocket::Serve::Fn(5051, secret, registry)`                                                                                          |
| Wire format | Text frames carrying `{"id","method","params"}` / `{"id","result"}` / `{"id","error"}`; `id: null` marks a notification; JSON array batches are supported                              |
| Auth        | Per-spawn 32-byte shared secret; upgrade accepted via the `X-Land-Secret` header, `?secret=<hex>` query parameter or subprotocol; `Secret:None` accepts loopback connections unchecked |
| Handlers    | A `HandlerRegistry` the host populates before serving                                                                                                                                  |
| Timeout     | 30 s default per-request deadline, overridable with `LAND_MIST_WS_TIMEOUT_MS`                                                                                                          |
| Binary      | Logged and ignored; no binary payload path exists yet                                                                                                                                  |
| Reconnect   | Explicit on the client; no automatic retry/backoff in this module tree                                                                                                                 |

The WebSocket feature is off by default. Mountain compiles it only with its
`MistWebSocket` feature and still requires the `TierWebSocket=Mist` runtime
setting; Grove can opt in through its own `websocket` feature.

<img src="/Mermaid/8f7ee38f7b61f2ef.svg" alt="Mermaid diagram" />

## Integration with Mountain

[Mountain](https://github.com/CodeEditorLand/Mountain) compiles the DNS path
only with its opt-in `MistDNS` feature. `Mist::Function::Start::Fn(5380)`
refuses unless `MistDNS=Enabled` (or `1`, `true`, `On`) is set, binds UDP on
`127.0.0.1:<preferred>` (falling back to an OS-assigned ephemeral port if the
preferred port is unavailable), binds TCP on the same port, spawns the server on
a detached thread and returns the actually bound port only after both sockets
are registered. A second start is refused. `Function::Port::Fn()` returns the
bound port or `0` before start (and always `0` without the `DNS` feature). There
is no shutdown handle: the detached server ends with the process.

- **[Air](https://github.com/CodeEditorLand/Air)** can attach `Mist::Resolver::Loopback`
  to its HTTP clients when built with `MistDNS` and when `MistDNS` is enabled at
  runtime.
- **[Grove](https://github.com/CodeEditorLand/Grove)** can use `MistTransport` for its
  Spine connection when built with `websocket`.
- **[Cocoon](https://github.com/CodeEditorLand/Cocoon)** and **[SideCar](https://github.com/CodeEditorLand/SideCar)** are not wired to a DNS
  override by Mist in this checkout; SideCar no longer declares a Mist
  dependency.

## Startup Sequence

```
1. The consumer enables the DNS feature at build time and sets MistDNS=Enabled
   at runtime. Without either, no DNS server is compiled or started.

2. Mountain's opt-in MistDNS path calls Mist::Function::Start::Fn(5380)
   - Refuses unless MistDNS is enabled
   - Binds UDP on 127.0.0.1:5380; if unavailable the OS assigns an ephemeral port
   - Binds TCP on the same port and checks loopback on both sockets

3. Mist builds the single-zone catalog (editor.land)
   - Zone::Authority::Fn -> Zone::Record::Fn builds SOA/NS/A records
   - No signing keys, no DNSSEC, no forwarder

4. The detached server thread reports the bound port over a channel
   - Function::Start returns that port only after both sockets are registered
   - A second start is refused

5. DNS resolution begins
   - Fixed editor.land names answered authoritatively from loopback records
   - Every other name returns REFUSED

6. The WebSocket transport starts only when the WebSocket feature is compiled
   - Mist::WebSocket::Serve::Fn(5051, secret, registry)
   - Requires the consumer's own opt-in (Mountain: MistWebSocket + TierWebSocket=Mist)
```

## Usage

```rust
// With the DNS feature enabled and MistDNS=Enabled in the runtime environment
let port = Mist::Function::Start::Fn(5380)?;

println!("DNS server running on 127.0.0.1:{}", port);
```

```rust
// Short-circuit *.editor.land to loopback for a reqwest client
let resolver = Mist::Resolver::Loopback::Struct::New(port);
```

## Related Documentation

- [Mist Deep Dive](/Doc/deep-dive-mist)
- [Mountain](/Doc/mountain)
- [Air](/Doc/air)
- [SideCar](/Doc/sidecar)
- [Source Code](https://github.com/CodeEditorLand/Mist)
