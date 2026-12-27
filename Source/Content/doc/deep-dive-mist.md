---
title: "Mist - Deep Dive"
navTitle: "Mist"
section: "Deep Dive"
order: 14
description:
    "Mist DNS isolation layer - local authoritative DNS server for the editor.land
    zone, Hickory DNS architecture, loopback resolver and positive-answer cache,
    opt-in WebSocket transport, and resolver construction for consumer integration."
---

<a id="mist---deep-dive"></a>

Mist provides the technical foundation for private DNS and local-first
networking within the [Land](https://github.com/CodeEditorLand/Land) project. **[Mist](https://github.com/CodeEditorLand/Mist)** can operate a local authoritative DNS server
for the `editor.land` zone, ensuring private network communication stays on
loopback and preventing sidecars from resolving unauthorized external hosts.
Both the DNS server and the WebSocket transport are opt-in Cargo features.

The current `Element/Mist` checkout is `ba0c2454` (2026-12-27), pinned by
`Element` `a0dcb144`; Land root HEAD `d8c80b5f` still records `Element` at
`cc2ebac2` (Mist `edd16b36`). The wave-10 notes record that default
`cargo check -p Mist --offline` passed, default lib tests have 0 tests, and the
DNS-feature integration test could not run offline because a cached crate
(`array-const-fn-init v0.1.1`) was missing; that test run is not verified here.

---

## Architecture

Mist is a Rust library built on Hickory DNS. Its crate root declares `Function`
unconditionally; the `DNS` feature adds `Server`, `Zone`, `Resolver` and
`ForwardSecurity`, and the `WebSocket` feature adds the WebSocket transport.
The default feature set is empty, so a production build that does not opt in
compiles no DNS server, zone handler or hickory dependency.

The DNS catalog contains exactly one handler: the authoritative `editor.land.`
zone. There is no forward allowlist and no upstream forwarder; any name with no
matching zone handler is `REFUSED`.

<img src="/Mermaid/954dd992597143be.svg" alt="Mermaid diagram" />

---

## Key Modules

| Path                                                                           | Description                                                                                                |
| :----------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| `Configuration/Source/Library.rs`                                              | Public library API and feature-gated module declarations                                                   |
| `Configuration/Source/Function.rs`                                             | `Function::Start::Fn(port)`, `Function::Port::Fn()`, `Function::Enabled::Fn()`, `Function::DNSPort::Const` |
| `Configuration/Source/Server.rs`, `Server/Build.rs`, `Server/Serve.rs`         | Hickory catalog, loopback UDP/TCP binding, async accept loop                                               |
| `Configuration/Source/Zone.rs`, `Zone/Authority.rs`, `Zone/Record.rs`          | `editor.land` zone handler: SOA, NS, loopback A records, AXFR denied                                       |
| `Configuration/Source/Resolver.rs`, `Resolver/Loopback.rs`, `Resolver/Land.rs` | `reqwest::dns::Resolve` clients: loopback short-circuit and Tokio resolver                                 |
| `Configuration/Source/Resolver/Tokio/`                                         | Exchange, wire, reply, CNAME, A/AAAA, typed records, cache, opt-in search/hosts                            |
| `Configuration/Source/ForwardSecurity.rs`                                      | Documentation-only boundary: no forwarding, loopback-only bind, no allowlist                               |
| `Configuration/Source/WebSocket.rs` and `Dispatch/`, `Runtime/` children       | JSON-RPC over WebSocket for the Sky↔Cocoon direct path (port 5051 in Mountain)                             |
| `Test/Integration.rs` and the leaf test modules                                | Integration and unit tests (DNS-feature tests require the DNS feature)                                     |

---

## Data Flow

<img src="/Mermaid/64fac31bdb95d126.svg" alt="Mermaid diagram" />

### Startup Sequence

1. The consumer builds Mist with the `DNS` feature and sets `MistDNS=Enabled` at runtime.
2. `Mist::Function::Start::Fn(5380)` refuses unless `MistDNS` is enabled.
3. It binds UDP on `127.0.0.1:5380`; if that port is unavailable the OS assigns an ephemeral port.
4. It binds TCP on the same port, checks that the requested address and both sockets are loopback, builds the catalog, spawns the server on a detached thread and reports the bound port over a channel.
5. `Function::Start` returns only after both sockets are registered; a second start is refused. `Function::Port::Fn()` returns the bound port (or `0` before start and always without the `DNS` feature).

---

## Resolver, cache and limits

`Resolver::Loopback::Struct` implements `reqwest::dns::Resolve`: it answers `editor.land` and `*.editor.land` with `127.0.0.1:0` and yields no address for any other name, so `reqwest` falls through to system resolution. It never contacts a server.

`Resolver::Land::Fn` builds the `Resolver::Tokio` resolver, which queries Mist's own server on `127.0.0.1:<Port>` over UDP using `hickory-proto`:

- UDP is attempted at most twice with a fixed 2 s timeout per attempt and a transaction-id check; a reply carrying the TC bit retries over DNS-over-TCP on the same loopback port, with 2-byte framing, bounded connect/write/read and header checks.
- CNAME chains are followed in-reply and across replies with a maximum of 8 hops and loop detection.
- `A` and `AAAA` answers are merged and deduplicated; the minimum answer TTL is used.
- The positive-answer cache holds at most 256 live entries per resolver instance, evicts the earliest-expiry entry when full, and does not cache zero-TTL or empty answers.
- `ResolveRecords` supports typed A, AAAA, CNAME, NS, SOA, MX, TXT and ANY lookups for literal names.
- Search-domain suffix expansion and `/etc/hosts`-style entries are opt-in (`WithSearchDomains`, `WithHosts`) and empty by default.

Limits: no DNSSEC validation (no DO bit, no RRSIG/DNSKEY/DS validation, no trust anchors); no EDNS0, DoT, DoH or 0x20; no upstream or system resolver fallback; positive answers only; fixed timeouts with no overall lookup deadline; `ResolveRecords` does not return additionals or authorities; the UDP receive buffer is 4096 bytes.

---

## Integration Points

| Connecting Element                                         | Direction     | Mechanism                        | Description                                                                                                                                                                                                    |
| :--------------------------------------------------------- | :------------ | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Mountain](https://github.com/CodeEditorLand/Mountain)** | Consumer      | `Mist::Function::Start` Rust API | Mountain's opt-in `MistDNS` feature compiles the DNS server; the runtime `MistDNS=Enabled` setting is still required to start it. Mountain also has the opt-in `MistWebSocket` feature for the WebSocket path. |
| **[Air](https://github.com/CodeEditorLand/Air)**           | Consumer      | `Mist::Resolver::Loopback`       | With Air's `MistDNS` feature and runtime `MistDNS` enabled, Air's secured HTTP clients attach the loopback resolver; otherwise they use the default resolver.                                                  |
| **[Grove](https://github.com/CodeEditorLand/Grove)**       | Consumer      | WebSocket transport              | Grove's opt-in `websocket` feature enables `MistTransport` for its Spine connection.                                                                                                                           |
| **[SideCar](https://github.com/CodeEditorLand/SideCar)**   | Not connected | -                                | SideCar no longer declares a Mist dependency and ships no `dns-override.js` preload.                                                                                                                           |

---

## Configuration

| Parameter          | Value                | Description                                                                                                   |
| :----------------- | :------------------- | :------------------------------------------------------------------------------------------------------------ |
| Cargo features     | `DNS`, `WebSocket`   | Both off by default; enable explicitly with `--features`                                                      |
| Runtime enable     | `MistDNS=Enabled`    | Required for `Function::Start`; accepts `Enabled`, `1`, `true` or `On`                                        |
| Preferred port     | `5380`               | Request, not a guarantee; falls back to an OS-assigned ephemeral port                                         |
| Bind address       | `127.0.0.1`          | Loopback only - requested address and both bound sockets are checked                                          |
| Authoritative zone | `editor.land`        | Fixed SOA/NS/A records for `ns1`, `editor`, `www`, `localhost`, `sidecar`, `cocoon` and the apex; AXFR denied |
| Forwarding         | none                 | No allowlist or upstream forwarder; out-of-zone names are `REFUSED`                                           |
| DNSSEC             | not implemented      | Plain rdata; no signing keys, RRSIG or DNSKEY                                                                 |
| Transport          | UDP + TCP            | Hickory serves both on the same loopback port                                                                 |
| Resolver cache     | 256 positive entries | Per resolver instance; TTL-aware; no negative or zero-TTL caching                                             |

DNSSEC is not implemented in the current checkout: the zone is not signed and
the resolver does not request or validate DNSSEC records.
