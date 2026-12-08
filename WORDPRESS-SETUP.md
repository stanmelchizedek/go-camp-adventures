# Destinations and itineraries from WordPress (headless)

Destination and itinerary pages are built from **blocks** that editors choose in WordPress.
With `WP_URL` empty the site uses the local lists in `src/data/destinations.ts` and
`src/data/itineraries.ts`, so nothing breaks while you set this up.

## 0. About Elementor and the fields plugin

Elementor stores pages as visual layouts, not as structured data, so a separate site can't
read them cleanly. Destinations and itineraries are edited with **forms** (custom fields)
instead. Elementor can stay for anything else on the WordPress side.

You need a custom-fields plugin that has **Repeater** and **Flexible Content** fields:

- **Secure Custom Fields** (free, from WordPress.org, a continuation of ACF). Its release notes
  mention Repeater and Flexible Content, so it should not need a paid license. After installing,
  check that those field types appear in the field type list.
- **ACF Pro** (paid, from about $49 a year for one site) is the other safe choice.
- ACF *Free* does not include Repeater or Flexible Content, so it is not enough on its own.

Both should add the same `acf` section to the REST API. Check this in step 4.

## 1. Connect

Copy `.env.example` to `.env` and set your WordPress address:

```
WP_URL=https://https://www.gocampadventures.com/
```

## 2. WordPress: post types

Add to a small plugin (or your theme's `functions.php`):

```php
add_action('init', function () {
  register_post_type('destination', [
    'labels'       => ['name' => 'Destinations', 'singular_name' => 'Destination'],
    'public'       => true,
    'has_archive'  => false,
    'show_in_rest' => true,
    'rest_base'    => 'destinations',
    'menu_icon'    => 'dashicons-location-alt',
    'supports'     => ['title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'revisions'],
  ]);
  register_post_type('accommodation', [
    'labels'       => ['name' => 'Accommodations', 'singular_name' => 'Accommodation'],
    'public'       => true,
    'has_archive'  => false,
    'show_in_rest' => true,
    'rest_base'    => 'accommodations',
    'menu_icon'    => 'dashicons-admin-home',
    'supports'     => ['title', 'editor', 'excerpt', 'thumbnail', 'page-attributes'],
  ]);
  register_post_type('itinerary', [
    'labels'       => ['name' => 'Itineraries', 'singular_name' => 'Itinerary'],
    'public'       => true,
    'has_archive'  => false,
    'show_in_rest' => true,
    'rest_base'    => 'itineraries',
    'menu_icon'    => 'dashicons-palmtree',
    'supports'     => ['title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'revisions'],
  ]);
});
```

For destinations and itineraries: **Title** = name, **Featured image** = hero photo, **Order** (page attributes) controls
the order on the site, and the **editor content** is used as the "About" text when no blocks are added.

## 3. WordPress: field groups

For each field group set the location to the post type and turn on **Show in REST API**.
Use these **field names** exactly.

### Destination fields

| Field name | Type | Notes |
|---|---|---|
| `category` | Select | `safari`, `beach`, `trekking` |
| `tagline` | Text | short line on cards |
| `blurb` | Text | one sentence under the title (falls back to the Excerpt) |
| `summary` | Textarea | short paragraph |
| `highlights` | Repeater | sub field `text` |
| `best_time` | Text | |
| `quick_facts` | Repeater | `label`, `value` |
| `related` | Relationship | to Destination, return **Post ID** |
| `hero_style` | Select | `standard`, `immersive` |
| `seo_title`, `seo_description` | Text | optional |
| `blocks` | Flexible Content | see below |

### Itinerary fields

| Field name | Type | Notes |
|---|---|---|
| `category` | Select | `safari`, `trekking`, `beach`, `culture` |
| `days` | Number | |
| `price_from` | Text | e.g. `US$2,950` |
| `price_note` | Text | e.g. `per person` |
| `group_size` | Text | |
| `activity_level` | Select | `Easy`, `Moderate`, `Challenging` |
| `best_season` | Text | optional |
| `blurb`, `summary` | Text, Textarea | |
| `highlights` | Repeater | sub field `text` |
| `destinations` | Relationship | to Destination, return **Post ID**: the places on this trip |
| `accommodations` | Relationship | to Accommodation, return **Post ID**: the stays offered on this trip |
| `featured` | True / False | shown large at the top of the Itineraries page |
| `quick_facts` | Repeater | `label`, `value` |
| `hero_style` | Select | `standard`, `immersive` |
| `seo_title`, `seo_description` | Text | optional |
| `blocks` | Flexible Content | same layouts as below |

### Accommodation fields

Each camp, lodge or hotel is entered once and reused across trips.

| Field name | Type | Notes |
|---|---|---|
| `tier` | Select | `budget`, `mid`, `luxury` |
| `type` | Text | e.g. `Tented camp`, `Beach hotel` |
| `location` | Text | e.g. `Serengeti` |
| `summary` | Textarea | |
| `amenities` | Repeater | sub field `text` |
| `images` | Gallery | return **Image Array**; the first photo is the large one |
| `quick_facts` | Repeater | `label`, `value` (shown under the hero) |
| `hero_style` | Select | `standard`, `immersive` |
| `blocks` | Flexible Content | same layouts as destinations and itineraries (optional) |
| `seo_title`, `seo_description` | Text | optional |

If `images` is empty the **Featured image** is used. The editor content is used as the "About" text when no blocks are added.
Each accommodation gets its own page at `/accommodation/its-slug`, and the Accommodation page groups them by `tier`.

### The `blocks` layouts (both post types)

Every layout also has `heading` (Text) and `background` (Select: `plain`, `tinted`), except Quote.
**Layout names** must match:

| Layout name | Sub fields |
|---|---|
| `text` | `text` (WYSIWYG) |
| `highlights` | `items` (Repeater with `text`) |
| `facts` | `items` (Repeater with `label`, `value`) |
| `gallery` | `images` (Gallery, return **Image Array**) |
| `itinerary` | `intro` (Textarea), `days` (Repeater): the day-by-day plan. Each day has `title`, `text` (WYSIWYG), `images` (Gallery, optional), `activities` (Repeater, optional: `name`, `description`, `image`, `duration`, `optional` as True/False) and `stays` (Relationship to Accommodation, Post ID, optional: where you sleep that night) |
| `activities` | `intro` (Textarea), `items` (Repeater: `name`, `description` Textarea, `image` Image Array, `duration` Text, `optional` True/False): activities that happen throughout the trip |
| `pricing` | `intro`, `note` (Textarea), `budget_summary`, `mid_range_summary`, `luxury_summary` (Text), `rows` (Repeater: `label`, `budget`, `mid_range`, `luxury`, all Text). One row per group size, e.g. "2 people". A travel style with no prices in any row is hidden. |
| `accommodation` | `intro` (Textarea), `stays` (Relationship to Accommodation, Post ID). Leave `stays` empty to show the trip's own `accommodations` |
| `inclusions` | `included` (Repeater with `text`), `excluded` (Repeater with `text`) |
| `faq` | `items` (Repeater: `question`, `answer`) |
| `quote` | `quote` (Textarea), `author`, `role` |
| `callout` | `text` (Textarea), `button_label`, `button_url` |
| `related` | `destinations` (Relationship to Destination, return **Post ID**) |

Editors add, reorder and remove blocks freely. With no blocks, a default layout is shown.

## 4. Check it works

Open these in a browser. You should see your entries with an `acf` section:

- `https://YOUR-SITE/wp-json/wp/v2/destinations?_embed`
- `https://YOUR-SITE/wp-json/wp/v2/itineraries?_embed`
- `https://YOUR-SITE/wp-json/wp/v2/accommodations?_embed`

If the field names or shapes differ, only `normalize()` in `src/lib/destinations.ts` and
`src/lib/itineraries.ts`, and `toBlocks()` in `src/lib/acf.ts`, need adjusting.

## 5. Rebuild on publish

The site is static, so WordPress should trigger a build when something is saved.
Create a **build hook** in your host (Netlify, Vercel, Cloudflare Pages...) and add:

```php
add_action('save_post', function ($id, $post) {
  if (!in_array($post->post_type, ['destination', 'itinerary', 'accommodation'], true)) return;
  if (wp_is_post_revision($id) || $post->post_status !== 'publish') return;
  wp_remote_post('YOUR_BUILD_HOOK_URL', ['blocking' => false]);
}, 10, 2);
```

## 6. Adding a new block type

1. Interface and union entry in `src/lib/types.ts`
2. Component in `src/components/destinations/blocks/`
3. A `case` in `toBlocks()` in `src/lib/acf.ts`
4. One line in `blocks/BlockRenderer.astro`
5. The matching layout in the fields plugin

## Notes

- Destination types (Safari, Beach, Trekking) and itinerary types (Safari, Trekking, Beach,
  Culture) and their headings live in `src/data/*.ts`.
- Enquiry buttons link to `/contact-us?trip=the-trip-slug` so the contact page can prefill the trip.
- Editor HTML is rendered as written (it's your own content); `RichText.astro` styles it.
