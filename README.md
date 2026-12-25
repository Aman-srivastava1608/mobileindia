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

- Edit `src/data.js` to add the verified phone, email, WhatsApp number and social URLs. Use an international WhatsApp number with the country code. Contact actions appear when populated.
- The directions button, location card and footer use the showroom’s supplied Google Maps link from `store.maps`.
- Replace the gallery concept images with approved photos. Place local WebP files in `src/media`, set each entry’s `image` to the file stem, and remove its `placeholder` flag when verified.
- Confirm current models and availability before treating the demo products as inventory. Add current launches or offers only after the showroom verifies the details.
- Product and interior imagery are generated illustrations. Brand marks are sourced from [Simple Icons](https://simpleicons.org/) and Wikimedia Commons ([Nothing](https://commons.wikimedia.org/wiki/File:Nothing_R_wordmark.svg), [realme](https://commons.wikimedia.org/wiki/File:Realme_logo.svg), [iQOO](https://commons.wikimedia.org/wiki/File:IQOO_logo.svg)).
