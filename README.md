# Horizons Luxe Travels — Revised Website Source

## Dedicated editable pages
- `index.html` — Homepage, inline TikTok video, featured journeys, gallery preview
- `about.html` — Company introduction, vision, mission, and values
- `services.html` — Detailed service descriptions and Signature Journeys
- `packages.html` — Sample Cebu, Bohol, El Nido, and bespoke Signature itinerary concepts
- `gallery.html` — Destination-specific Philippine attraction gallery with credits
- `contact.html` — Contact information and service inquiry form
- `booking.html` — Booking inquiry form and confirmation popup
- `styles.css` — Shared, multi-line CSS
- `script.js` — Shared, multi-line JavaScript
- `assets/horizons-logo.webp` — Logo supplied by the client


## Photo labels and image quality
- Each destination photograph has a visible attraction/location label and photographer credit; background photos also have a visible label.
- The Travel Gallery now includes nine Philippine destinations/attractions, including Big Lagoon (El Nido), Chocolate Hills (Bohol), Sugba Lagoon and Cloud 9 (Siargao), Banaue Rice Terraces, Fort San Pedro (Cebu), Coron, Intramuros (Manila), and Vigan.
- The destination photographs are by Jennifer Chan and are referenced to her 2025 Philippines travel story. Image filenames and captions were matched against the photographer's published location captions where available.
- No Wikipedia or Wikimedia image URLs are used. The logo is the supplied brand asset, not a destination photograph.
- Before publishing, secure permission or confirm the photographer's reuse license. Keep the visible photo credits and source links.

## Open in Visual Studio Code
1. Extract the ZIP.
2. Open Visual Studio Code and choose **File → Open Folder**.
3. Select `horizons-luxe-site-revised`.
4. Open `index.html` and preview with Live Server.

## Functionality and publishing notes
- The homepage includes the original TikTok embed and the added YouTube video (YRiiJ92UKus), both playable in-page with responsive video frames.
- The TikTok is embedded using TikTok's player with controls. Visitors tap play; autoplay with sound is generally blocked by browsers.
- Inquiry forms validate the fields and display a confirmation dialog. The email draft opens through `mailto:` and the visitor must press Send. There is no backend email service, database, payment, or automatic reservation confirmation.
- Sample packages are concepts reflecting the business plan's customized service approach; they are not fixed-price live inventory. A final quotation requires agency confirmation.
- Photo source: Jennifer Chan's 2025 travel article: https://jenniferchanphotography.ca/island-hopping-in-the-philippines/. Photos are linked to the source article. Please obtain permission or verify reuse licensing before public/commercial deployment; attribution alone does not grant permission.
- Business details were taken from the supplied business plan. Confirm phone, email, address, Facebook page, and domain before launch.

## Deploying to Vercel

This is a **static multi-page website** (HTML, CSS, and vanilla JavaScript). It does not need a Node.js build step, framework preset, or server function.

### Recommended deployment

1. Extract this ZIP.
2. Create a GitHub repository and upload the **contents of this folder** so `index.html`, `vercel.json`, `styles.css`, and the other pages are at the repository root.
3. In Vercel, choose **Add New → Project** and import that GitHub repository.
4. Set **Framework Preset** to `Other`.
5. Leave **Build Command** and **Output Directory** blank/default (the site files are served directly from the project root).
6. Click **Deploy**.

If you upload the whole `horizons-luxe-site-revised` folder as a nested directory instead, set Vercel's **Root Directory** to `horizons-luxe-site-revised`.

`vercel.json` enables clean URLs, adds basic security headers, and applies long-lived caching to files in `assets/`. It does not use an SPA rewrite, so each dedicated HTML page remains its own page.

### Before going live

- Replace sample contact information and check the business email/phone.
- Verify that the TikTok embed and external image sources are available and permitted for website use.
- The inquiry form opens a visitor's email application; it does not send email from Vercel or confirm bookings automatically. For automatic form delivery, connect a form backend or email service and configure it separately.



## Latest fix: photo credits and YouTube playback
- Background photo credits now sit at the bottom-right of each page hero, away from the title.
- Homepage package-photo credits are displayed in a separate band immediately below each photo.
- The YouTube embed uses the standard YouTube player and explicitly sends the site origin as its referrer.
- Vercel sends `Referrer-Policy: origin` to support YouTube's embedded player identification.
- For local testing, open the project through VS Code Live Server or another localhost server, not by double-clicking an HTML file (`file://`). YouTube Error 153 can occur when the embedded player receives no HTTP Referer. Deploying to Vercel also provides the required site origin. The direct YouTube link remains available as a fallback.


## Scroll animations, navigation, and photo album update
- Scroll reveals animate sections, service rows, package cards, and gallery images as they enter the viewport.
- The mobile navigation now opens with a smooth pop/drop motion, staggered link entrance, and animated hamburger-to-close icon.
- The Travel Gallery uses an asymmetrical editorial stack: alternating card widths, slight rotations, offset spacing, framed corners, and responsive layouts on tablet and phone.
- Motion respects the visitor's `prefers-reduced-motion` accessibility setting.
