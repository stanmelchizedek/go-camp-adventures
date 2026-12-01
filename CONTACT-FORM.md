# Enquiry forms

Three places collect enquiries, and all share the same code (`src/scripts/enquiry-form.ts`):

| Where | What it is | Required fields |
|---|---|---|
| Trip page (`/itineraries/...`) | A modal opened from "Enquire about this trip". Without JavaScript the button is a link to the contact page. | name, email |
| `/build-a-trip` | One page: pick places, length, style, then send. A live "Your trip so far" panel. | name, email |
| `/contact-us` | A general form for anything else. | name, email, message |

Everything else is optional, so nobody is blocked by a long form.

## Sending enquiries somewhere

The site is static, so the forms need somewhere to post. Set `PUBLIC_FORM_ENDPOINT` in `.env`:

| Service | Endpoint |
|---|---|
| Formspree | `https://formspree.io/f/YOUR_ID` |
| Getform | `https://getform.io/f/YOUR_ID` |
| Web3Forms | `https://api.web3forms.com/submit` (also add a hidden `access_key` field in `forms/HiddenFields.astro`) |
| Your own / WordPress | any URL that accepts a form POST |

With an endpoint the form sends in the background and shows a thank-you message (and still works
with JavaScript off). With no endpoint it opens the visitor's email app with the enquiry filled in,
so it works from day one. Remember to rebuild after changing the variable.

## Field names sent

Every form: `name`, `email`, `message`, `_subject`, `trip` (trip slug, when known), `_gotcha` (spam trap, should be empty).
Trip modal and contact page: `dates`, `travellers`. Contact page also: `style`, `interests` (can repeat), `phone`, `language`.
Build a trip: `from` (ready-made trip title), `destinations` (can repeat), `length`, `style`, `dates`, `travellers`, `phone`, `language`.

## Links into the forms

- `/contact-us?trip=the-trip-slug` shows "Enquiring about [trip]" above the form.
- `/build-a-trip?from=the-trip-slug` preselects that trip's places and length.
- `/build-a-trip?destination=serengeti&destination=zanzibar` preselects places.

## Editing copy

`src/data/contact.ts` (contact page), `src/data/buildtrip.ts` (build a trip: intro, lengths, button).
