# hotlap.albertowd.dev

Nuxt 4 + Vuetify 4 single page app showing the HotLap Velopark standings.

## Build Setup

```bash
# install dependencies
$ npm install

# serve with hot reload at localhost:3000
$ npm run dev

# generate the static site
$ npm run generate

# preview the production build
$ npm run start

# lint, typecheck and unit tests
$ npm run lint
$ npm run typecheck
$ npm test
```

`npm run generate` writes the static site to `.output/public`. On Vercel, Nitro
switches to its Vercel preset and writes `.vercel/output/static` instead.

## Directories

The app lives under `app/`, which Nuxt 4 uses as its source directory.

| Path | Contents |
| --- | --- |
| `app/pages` | Routes; the file name becomes the URL. |
| `app/layouts` | Page chrome — app bar, navigation drawer, footer. |
| `app/components` | Components, one folder each holding `.vue`, `.ts` and `.css`. |
| `app/composables` | Auto-imported composables, e.g. `useHotlapSeo`. |
| `app/plugins` | Vuetify setup and the analytics loader. |
| `app/utils` | Auto-imported helpers, e.g. lap time formatting. |
| `app/types` | Shared types for the results and editions JSON. |
| `public` | Served as-is: images, the results PDFs and the JSON data. |
| `test` | Vitest unit and component tests. |

## Analytics

Both the Google tag and Vercel Web Analytics are loaded by
`app/plugins/analytics.client.ts`, which skips them entirely on localhost.
Vercel Web Analytics is additionally limited to builds that Vercel runs, since
its script is only served from `/_vercel/insights` there.
