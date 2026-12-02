import type Session from "../Interface/Session.js";

import type User from "../Interface/User.js";

import { GetWorkersClient } from "../WorkerClient";

import { OutcomeFrom } from "./Outcome.js";

import type { Outcome } from "./Outcome.js";

/**
 * Authentication API adapter - one method per account and session operation.
 *
 * Most methods return the unwrapped payload or throw the worker's error
 * message. The two verification methods return an `Outcome` instead: their
 * adverse arms are different facts (the worker refused, or no answer came
 * back), and a thrown string cannot carry that difference.
 */
export class AuthAPI {
	private Workers = GetWorkersClient();

	async Login(
		Email: string,

		Password: string,
	): Promise<{ user: User; session: Session }> {
		const Response = await this.Workers.Authentication.Login(
			Email,

			Password,
		);

		if (!Response.success || !Response.data) {
			throw new Error(Response.error || "Login failed");
		}

		return Response.data;
	}

	async Register(
		Email: string,

		Password: string,

		Username: string,

		DisplayName?: string,
	): Promise<{ user: User; session: Session }> {
		const Response = await this.Workers.Authentication.Register(
			Email,

			Password,

			Username,

			DisplayName,
		);

		if (!Response.success || !Response.data) {
			throw new Error(Response.error || "Registration failed");
		}

		return Response.data;
	}

	async Logout(): Promise<void> {
		const Response = await this.Workers.Authentication.Logout();

		if (!Response.success) {
			throw new Error(Response.error || "Logout failed");
		}
	}

	async Refresh(
		Token: string,
	): Promise<{ token: string; expiresIn: number }> {
		const Response = await this.Workers.Authentication.Refresh(Token);

		if (!Response.success || !Response.data) {
			throw new Error(Response.error || "Token refresh failed");
		}

		return Response.data;
	}

	/**
	 * Exchange a verification token.
	 *
	 * Returns the ARM rather than throwing, because the two adverse arms are
	 * different facts and every surface above has to print them differently: a
	 * worker that answered `success: false` refused the token, while a request
	 * that never completed establishes nothing about it. `OutcomeFrom` is the
	 * one place the transport's `unreachable` fact is read.
	 */
	async VerifyEmail(Token: string): Promise<Outcome> {
		const Response = await this.Workers.Authentication.VerifyEmail(Token);

		return OutcomeFrom(Response);
	}

	/**
	 * Request a new verification link.
	 *
	 * The endpoint is SESSION-SCOPED: it posts no body, so the worker resends
	 * to the address on the signed-in account. The card's email field is not
	 * the recipient and must never be reported as one.
	 */
	async ResendVerification(): Promise<Outcome> {
		const Response = await this.Workers.Authentication.ResendVerification();

		return OutcomeFrom(Response);
	}

	async ForgotPassword(Email: string): Promise<{ message: string }> {
		const Response =
			await this.Workers.Authentication.ForgotPassword(Email);

		if (!Response.success || !Response.data) {
			throw new Error(Response.error || "Password reset request failed");
		}

		return Response.data;
	}

	async ResetPassword(Token: string, Password: string): Promise<void> {
		const Response = await this.Workers.Authentication.ResetPassword(
			Token,

			Password,
		);

		if (!Response.success) {
			throw new Error(Response.error || "Password reset failed");
		}
	}

	async GetSession(): Promise<{ user: User; expiresIn: number }> {
		const Response = await this.Workers.Authentication.GetSession();

		if (!Response.success || !Response.data) {
			throw new Error(Response.error || "Failed to get session");
		}

		return Response.data;
	}

	async OAuth(
		Provider: "github" | "google" | "gitlab",
	): Promise<{ success: boolean }> {
		return await this.Workers.Authentication.OAuth(Provider);
	}
}

export default new AuthAPI();
