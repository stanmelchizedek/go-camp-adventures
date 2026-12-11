# Languages (English + German)

English lives at `/`, German at `/de/` (for example `/de/about-us`). A language switcher (EN | DE) sits in the
header and keeps you on the same page. Search engines are told about both versions automatically.

## Where the words live

| What | Where | German version |
|---|---|---|
| Buttons, labels, menu words, form text | the page templates, as `tr("English words")` | `src/i18n/ui/de.ts` (English text on the left, German on the right) |
| Page copy (About, Contact, Accommodation, Privacy, Build a trip, homepage, footer) | `src/data/*.ts` | `src/data/de/<same file name>.ts` |
| Destinations, trips, accommodations, blog posts you type into WordPress | WordPress | a separate German entry (see below) |

If a German word or section is missing, the English one is shown, so nothing breaks while you translate.

### Editing a German word
Open `src/i18n/ui/de.ts` and change the text on the right. To translate a new button, add a line:
`"Your English words": "Ihre deutschen Worte",`.

## German content in WordPress

Re-upload the updated plugin (`go-camp-headless.zip`). Every Destination, Itinerary and Accommodation now has two new
fields at the top: **Language** and **Translation of**.

To add a German version:
1. Open **Add new** in the same section (for example Destinations).
2. Set **Language** to *Deutsch* and **Translation of** to the English item.
3. Fill in the **text** fields: title, short line, sentences, highlights, best time, page sections, and so on.

You do not need to repeat the type, days, prices, links or the photo: those come from the English original. Anything you
leave empty is filled from the English version. An item with no German version shows the English text on the German page.

Pages use the English address, so `/de/destinations/serengeti` is the German version of `/destinations/serengeti`.

## Adding another language (for example Dutch)

1. `src/i18n/config.ts`: add the code (`"nl"`) to `locales` and a name to `localeNames`.
2. `astro.config.mjs`: add the code to `i18n.locales`.
3. Copy `src/i18n/ui/de.ts` to `src/i18n/ui/nl.ts` and translate the right-hand side.
4. Copy the files in `src/data/de/` to `src/data/nl/` and translate them.
5. Add `nl: "Nederlands"` as a choice in the plugin's Language field (search for `'de' => 'Deutsch'`).
6. Add `src/pages/nl/index.astro`, a copy of `src/pages/de/index.astro`.

## Things to know

- `public/_redirects` sends the old German addresses (`/de/about-us-deutsch/`) to the new ones. Check it against your old sitemap.
- Form submissions include a hidden `site_language` field, so you can see which language the visitor was using.
- Page addresses are the same in both languages (`/de/contact-us`). Translated addresses (for example `/de/kontakt`) are possible later.
