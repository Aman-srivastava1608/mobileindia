# Sri Mobile India

A static React and Vite showroom website for Sri Mobile India in Muzaffarpur, Bihar.

## Run locally

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production output is in `dist/`. The preview command serves that output locally.

## Deploy to Netlify

Connect the repository in Netlify and deploy from its root. The included `netlify.toml` uses Node 22, runs `npm run build`, and publishes `dist`. You can also upload the built `dist` directory as a manual deploy.

## Configure showroom content

- Update the business name, website, address, phone and map coordinates in `src/business.js`. The phone powers the Call and WhatsApp actions. Add verified email and social URLs in `src/data.js` when available.
- Keep the map embed in `src/data.js` and the map listing in `src/business.js` pointed to the same showroom branch.
- Replace the gallery concept images with approved photos. Place local WebP files in `src/media`, set each entry’s `image` to the file stem, and remove its `placeholder` flag when verified.
- Confirm current models and availability before treating the demo products as inventory. Add current launches or offers only after the showroom verifies the details.
- Product and interior imagery are generated illustrations. Brand marks are sourced from [Simple Icons](https://simpleicons.org/) and Wikimedia Commons ([Nothing](https://commons.wikimedia.org/wiki/File:Nothing_R_wordmark.svg), [realme](https://commons.wikimedia.org/wiki/File:Realme_logo.svg), [iQOO](https://commons.wikimedia.org/wiki/File:IQOO_logo.svg)).

## Search Console

The production build prerenders the homepage and generates the canonical, social metadata, local business schema, `robots.txt` and `sitemap.xml` for `https://mobileindia.netlify.app/`.

1. Add the production site as a URL-prefix property in Google Search Console.
2. Select HTML tag verification and set `GOOGLE_SITE_VERIFICATION` in Netlify’s build environment to the tag’s `content` value.
3. Deploy, verify ownership, and submit `https://mobileindia.netlify.app/sitemap.xml`.
4. Use URL Inspection to test the live homepage and check indexing status. Search Console reports Core Web Vitals once sufficient field data is available.
