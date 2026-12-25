// Source/Library/I18n/Locale/En/Verify.json
var auth = {
	"pendingStatus": "STATUS: PREPARING",
	"verifyingStatus": "STATUS: LOADING",
	"verifiedStatus": "STATUS: VERIFIED",
	"failedStatus": "STATUS: INTERRUPTED",
	"expiredStatus": "STATUS: UNAVAILABLE"
};
var error = {
	"title": "Verification Interrupted",
	"description": "The link carried no token the provider recognises, or the token's window has closed. A new link is the only way forward.",
	"instruction": "Request a new link; the old one cannot be revived.",
	"resendButton": "Send A New Link",
	"contactSupport": "Contact Support",
	"backToSignInButton": "SIGN IN"
};
var pending = {
	"description": "A link was sent to the address on the account. It opens for 24 hours and works once.\n\nIf nothing arrives in a few minutes, the spam folder is the next place to look.\n\nThe link is a credential: anyone who opens it verifies the address.",
	"resendButton": "Send A New Link",
	"title": "Check The Inbox"
};
var success = {
	"title": "Email Verified",
	"description": "The address on the account is verified. Signing in is the last step before the workspace opens.",
	"instruction": "You can now sign in to the account and start using Code Editor Land.",
	"continue": "Continue to Sign In",
	"continueButton": "OPEN THE DASHBOARD"
};
var title = "Verify your email";
var description = "A verification link was sent to";
var instruction = "Open the link in the email to verify the account and start using Code Editor Land.";
var didntReceive = "Didn't receive the email?";
var checkSpam = "Check the spam folder or";
var resendLink = "resend verification email";
var resendButton = "Resend Verification Email";
var backToSignIn = "Back to Sign In";
var backToEditor = "Back to the editor";
var resending = "Sending the link.";
var resent = "Verification email sent.";
var verifying = {
	"title": "Verifying your email",
	"description": "Checking the email address with the provider."
};
var errorGeneric = "The check did not complete: the provider returned no answer for this token. Requesting a new link is the next step.";
var resendFailed = "The resend did not go out: the provider rejected the request. The existing link still works until it expires.";
var resendUnavailable = "The resend did not complete: no answer came back, so nothing is known about a new link. The link already in the inbox still works until it expires.";
var resendUnwired = "A resend is not available on this page: no resend handler is wired, so no request is made.";
var retryButton = "TRY THE CHECK AGAIN";
var emailLabel = "Email";
var emailPlaceholder = "Enter your email address";
var resendSuccess = "A new link was requested for the address on the signed-in account. The field above is the address you are waiting on; the request itself carries no address.";
var resendCooldown = "Resend in {{seconds}}s";
var resend = { "success": "Verification email sent successfully." };
var token = {
	"invalid": "This verification link is invalid.",
	"expired": "This verification link has expired. Request a new one."
};
var Verify_default = {
	auth,
	error,
	pending,
	success,
	title,
	description,
	instruction,
	didntReceive,
	checkSpam,
	resendLink,
	resendButton,
	backToSignIn,
	backToEditor,
	resending,
	resent,
	verifying,
	errorGeneric,
	resendFailed,
	resendUnavailable,
	resendUnwired,
	retryButton,
	emailLabel,
	emailPlaceholder,
	resendSuccess,
	resendCooldown,
	resend,
	token
};
export { resent as C, token as D, title as E, verifying as O, resending as S, success as T, resendFailed as _, checkSpam as a, resendUnavailable as b, emailLabel as c, errorGeneric as d, instruction as f, resendCooldown as g, resendButton as h, backToSignIn as i, emailPlaceholder as l, resend as m, auth as n, description as o, pending as p, backToEditor as r, didntReceive as s, Verify_default as t, error as u, resendLink as v, retryButton as w, resendUnwired as x, resendSuccess as y };
