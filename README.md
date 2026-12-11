# tenzing.team (Astro)

The Tenzing marketing site, rebuilt in [Astro](https://astro.build) from the WordPress/Divi version. It builds to plain static HTML, CSS, and a little JavaScript. No WordPress, no jQuery, no plugins.

## First run

```bash
npm install
npm run fetch-assets   # downloads the 22 original images from tenzing.team into public/images
npm run dev            # http://localhost:4321
```

`npm run fetch-assets` must run while the WordPress site is still live. Commit the images it downloads, so the repo no longer depends on WordPress.

To build for hosting:

```bash
npm run build          # output goes to dist/
npm run preview        # check the built site locally
```

Upload the `dist/` folder to any static host.

## Where things are

| What | File |
| --- | --- |
| All page text, prices, links, analytics IDs | `src/data/site.ts` |
| Page order (which sections show, top to bottom) | `src/pages/index.astro` |
| Colors, fonts, spacing, buttons | `src/styles/global.css` |
| One file per section | `src/components/` |
| Images | `public/images/` |

To change copy or prices, edit `src/data/site.ts` only.

## Phone layout changes from the old site

The old Divi site kept two copies of several sections (one for desktop, one for phones). This build has one copy of each section that adapts to the screen.

- **Header:** one short row (logo and button). The old phone header stacked them and used about 190px of the screen.
- **Hero:** on phones the headline sits in a sky-colored panel above the photo, so it no longer covers the people on the cliffs.
- **"Click Image to Enlarge":** the arrow wording shows only when the image sits beside the text. Phones say "Tap the image to enlarge."
- **Lightbox:** on phones, screenshots open wider than the screen so the small text can be read. People drag to look around and pinch to zoom.
- **Comparison chart:** phones get an "Open full-size chart" button, because the chart is too small to read inline.
- **Pricing:** one plan per row on phones, two by two on tablets, four across on desktop.
- **Schedule a Demo:** a full-screen sheet on phones with the Calendly calendar at a usable height, and a link to open Calendly in a new tab if the embed fails. Calendly's script loads only when someone opens it.
- Tap targets are at least 40 to 44px tall, and safe areas on notched phones are respected.

Old links to `tenzing.team/#requestmeeting` still open the demo scheduler.

## What changed or was left out

- **Analytics:** Google Tag Manager (`GTM-MFQ5CT2`) and GA4 (`G-BT34N9DSE6`) load only after a visitor clicks Accept on the cookie banner. The old Universal Analytics ID was dropped because Google shut UA down.
- **Newsletter fly-in:** the Bloom/Mailchimp "Get the Tenzing Newsletter" pop-up is not included. Adding it back needs the Mailchimp embed form URL for list `b6799e87c5`.
- **reCAPTCHA:** removed. The site has no forms of its own.
- **Tablet-only intro copy:** the old site showed slightly different intro text on tablets ("integrates with your existing project management software"). This build uses the desktop wording everywhere.
- **Privacy policy link:** the old cookie banner's "Privacy policy" button had no link, so it was left out.
