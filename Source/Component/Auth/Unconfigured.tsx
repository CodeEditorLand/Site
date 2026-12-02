"use client";

import type { ReactNode } from "react";

import { DynamicStateReport, StateLabel } from "../Dynamic/DynamicStateReport";

/**
 * Unconfigured - the state a credential surface prints when the build carries
 * no identity provider.
 *
 * ─── WHY THIS FILE EXISTS ────────────────────────────────────────────────────
 * `Provider/Auth0Provider` renders its children unwrapped when it has no
 * domain or no client identifier - its own header states that as the
 * unconfigured arm - and `TenantConfigured` is the predicate it exports. A
 * child that reads `useAuth0()` throws when it is unwrapped, so every surface
 * that wrapped one unconditionally lost its whole island: the sign-in page, the
 * account page, the dashboard panel, the callback plate and the header all
 * failed hardest in exactly the environment that has no tenant - a fork, a
 * preview, a CI run.
 *
 * The absence is a state, and the site already has one word for a thing that is
 * not available here. This block is that state, once, so five surfaces do not
 * each invent their own sentence for it. It says what is true of the build and
 * what follows for the reader; it does not claim the provider is broken, and it
 * does not offer an action that cannot work.
 *
 * A caller may pass its own sentence and its own action when it knows more -
 * the dashboard can say the rest of the workspace still prints, the callback
 * can point back at the index - but the default is the whole truth for a
 * surface whose only subject was the session.
 */

/** What is true of the build, and what follows for the reader. */
const DefaultSentence =
	"This build carries no identity provider, so there is no session to read here. Nothing can be signed in or out until one is configured.";

export default ({
	Sentence,
	Action,
}: {
	/** What this surface can say beyond the default, when it knows more. */
	Sentence?: ReactNode;
	/** The one action this surface can still offer, when it has one. */
	Action?: ReactNode;
}) => (
	<DynamicStateReport
		Role="alert"
		Label={StateLabel.Unavailable}
		Sentence={Sentence ?? DefaultSentence}
		{...(Action ? { Action } : {})}
	/>
);
