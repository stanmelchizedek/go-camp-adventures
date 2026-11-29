# Destinations from WordPress (headless)

The destination pages are built from **blocks** that editors choose in WordPress.
With `WP_URL` empty the site uses the local list in `src/data/destinations.ts`,
so nothing breaks while you set this up.

## 1. Connect

Copy `.env.example` to `.env` and set your WordPress address:

```
WP_URL=https://cms.example.com
```

Restart `pnpm dev`. Pages are generated at build time, so see "Rebuild on publish" below.

## 2. WordPress: the post type

Add this to a small plugin (or your theme's `functions.php`):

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
});
```

- **Title** = destination name. **Featured image** = hero photo.
- **Page attributes > Order** controls the order destinations appear in on the site.
- **Editor content** is used as the "About" text when no blocks are added.

## 3. WordPress: the fields (ACF Pro)

Create one field group, location "Post type is equal to Destination", and turn on
**Show in REST API**. Use these **field names** exactly (they are what the site reads).

| Field name | Type | Notes |
|---|---|---|
| `category` | Select | values: `safari`, `beach`, `trekking` |
| `tagline` | Text | short line on cards, e.g. "Northern circuit" |
| `blurb` | Text | one sentence under the page title (falls back to the Excerpt) |
| `summary` | Textarea | short paragraph, used when there is no editor content |
| `highlights` | Repeater | sub field `text` |
| `best_time` | Text | |
| `quick_facts` | Repeater | sub fields `label`, `value` (shown under the hero) |
| `related` | Relationship | post type Destination, return format **Post ID** |
| `hero_style` | Select | values: `standard`, `immersive` |
| `seo_title`, `seo_description` | Text | optional overrides |
| `blocks` | Flexible Content | see below |

### The `blocks` layouts

Every layout also has `heading` (Text) and `background` (Select: `plain`, `tinted`),
except Quote which has no heading. **Layout names** must match:

| Layout name | Sub fields |
|---|---|
| `text` | `text` (WYSIWYG) |
| `highlights` | `items` (Repeater with `text`) |
| `facts` | `items` (Repeater with `label`, `value`) |
| `gallery` | `images` (Gallery, return **Image Array**) |
| `itinerary` | `intro` (Textarea), `days` (Repeater: `title`, `text` WYSIWYG, `image` Image Array) |
| `faq` | `items` (Repeater: `question`, `answer`) |
| `quote` | `quote` (Textarea), `author`, `role` |
| `callout` | `text` (Textarea), `button_label`, `button_url` |
| `related` | `destinations` (Relationship to Destination, return **Post ID**) |

Editors add, reorder and remove blocks freely; the page renders them in that order.
If no blocks are added the page shows a default layout (About, Highlights, Keep exploring).

Check it works by opening `https://YOUR-SITE/wp-json/wp/v2/destinations?_embed` in a browser:
you should see your destinations with an `acf` section.

## 4. Rebuild on publish

The site is static, so WordPress should trigger a new build when a destination is saved.
Create a **build hook** in your host (Netlify, Vercel, Cloudflare Pages...) and add:

```php
add_action('save_post_destination', function ($id, $post) {
  if (wp_is_post_revision($id) || $post->post_status !== 'publish') return;
  wp_remote_post('YOUR_BUILD_HOOK_URL', ['blocking' => false]);
}, 10, 2);
```

## 5. Adding a new block type

1. Add its interface and union entry in `src/lib/types.ts`
2. Add a component in `src/components/destinations/blocks/`
3. Add a `case` in `toBlocks()` in `src/lib/destinations.ts`
4. Add one line in `blocks/BlockRenderer.astro`
5. Add the matching layout in ACF

## Notes

- The destination **types** (Safari, Beach, Trekking) and their headings still live in
  `src/data/destinations.ts` (`categories`). Moving them to WordPress is possible later.
- Photos from WordPress are plain `<img>` tags pointing at your media library.
- Editor HTML is rendered as written (it's your own content); `RichText.astro` styles it.
- Not using ACF? Meta Box or Carbon Fields work too: only `toBlocks()` and `normalize()`
  in `src/lib/destinations.ts` need to read the new JSON shape.
