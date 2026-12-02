/**
 * APIResponse - the one shape every worker call answers in.
 *
 * `success` says whether the worker said yes. The two optional fields carry
 * the rest: `data` is the payload of a yes, `error`/`message` are the words of
 * a no.
 *
 * `unreachable` is the transport's own fact, not the worker's: it is set only
 * by the client's retry-exhausted arm, where the `fetch` itself rejected and
 * no response was ever read. It exists because `{ success: false, error }` is
 * otherwise the same shape whether the worker refused or the request never
 * arrived, and a surface that cannot tell those apart will print the
 * provider's name against a failure the provider never saw.
 */
export default interface APIResponse<T = unknown> {
	success: boolean;

	data?: T;

	error?: string;

	message?: string;

	/** Set only when no response was read: the request never reached the worker. */
	unreachable?: boolean;
}
