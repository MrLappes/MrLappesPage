# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

## Showcase preview and going public

The recipes showcase ships switched on but hidden. `src/config/showcase.js` has
`showcasePreview: true`. While it is on:

- The backend runs with `PLATEPAL_TRACKER_SHOWCASE_PREVIEW=admin` and answers the public
  showcase reads with the feature-off answer unless the request carries an admin bearer.
- The site attaches the admin session token to public showcase reads (API base only, in
  memory, no cookies). Without a session the Recipes links are hidden and /recipes,
  /recipes/p/:id and /recipes/u/:id show a noindex "Recipes open soon" page with a small
  Admin link to /recipes/admin/login. After login the admin queue has a "View feed" link.
- `robots.txt` is unchanged; the sitemap answers 404 for anonymous visitors.

To go public:

1. Set `showcasePreview: false` in `src/config/showcase.js` and deploy the site.
2. Unset `PLATEPAL_TRACKER_SHOWCASE_PREVIEW` on the backend and restart it.

Do both; with only the backend flipped the site still hides the Recipes links.
