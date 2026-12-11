// Text the form script shows (sending state, email fallback). Passed to the script as data attributes.
import type { Translate } from "../i18n/t";

export const formMessages = (tr: Translate) => ({
  "data-msg-sending": tr("Sending..."),
  "data-msg-email-note": tr("Your email app should open with your enquiry ready to send. If it doesn't, email us at {email}."),
});
