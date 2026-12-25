// Source/Library/Contact/Refusal.ts
/**
* Refusal - the three sentences a request form prints when it will not file.
*
* ─── WHY THIS FILE EXISTS ───────────────────────────────────────────────────
* The form decides its refusals by hand, in `DynamicContactForm`, and it typed
* each sentence where it decided it. That is one owner for the decision and no
* owner for the words: the lab's proof of the refusal artifact
* (`Content/Specimen/Field.ts`, the `FormSummary` row) had to copy the strings to
* show what the form prints, so the proof could not follow the form - and it
* already read as a second author of the same three sentences rather than as a
* reading of them.
*
* ─── THE THREE CONDITIONS ───────────────────────────────────────────────────
* A request is refused for one of three reasons, and each says which one it is
* rather than "invalid":
*
*   Required      a required control was left empty.
*   Confirmation  a required confirmation was not given. It is deliberately not
*                 the same sentence as `Required`: a consent line is a sentence
*                 the reader agrees to, not a field they fill in.
*   Selection     a required set has no member chosen. `FieldChoice` prints one
*                 row of that set; the sentence belongs to the set, not to a row.
*
* The words are English because the request lane is: `Request.ts` carries the
* route titles, the field labels and the hints in the same voice, and
* `Library/I18n/Locale/` has no contact namespace. When one arrives, this is the
* file it reads - the form and the lab both take their sentences from here.
*/
/** The sentence each refusal prints, by the condition that caused it. */
var Refusal = {
	/** A required control was left empty. */
	Required: "This field is required.",
	/** A required confirmation was not given. */
	Confirmation: "This confirmation is required.",
	/** A required set has no member chosen. */
	Selection: "Select at least one option."
};
export { Refusal as t };
