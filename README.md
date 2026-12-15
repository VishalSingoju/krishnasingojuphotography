# Krishna Singoju Photography — Sreeram Portrait Studio

Static editorial photography portfolio built with HTML5, CSS3, and Vanilla JavaScript, following the supplied **Krishna Singoju Photography Brand Guide** (`Golden Hour Heirlooms`).

## Project Structure

- `index.html` — Home page (hero, all selected work, about, studio, bespoke sessions statement, contact & booking)
- `family-portraits.html`, `weddings-engagements.html`, `maternity-newborn.html`, `events-celebrations.html` — Dedicated portfolio pages per genre
- `sitemap.xml` & `robots.txt` — XML sitemap and crawler instructions (update base URL if using a custom domain)
- `css/style.css` — Brand Guide palette variables, local `Cormorant Garamond` & `Jost` typography, responsive masonry, arch framing, and accessible lightbox styles
- `js/main.js` — Verified `SITE_CONFIG`, shared `PORTFOLIO_ITEMS` gallery catalogue, mobile navigation, keyboard-accessible lightbox, and WhatsApp/email booking form
- `assets/images/logo.png` — Supplied brand wordmark (used unmodified)
- `assets/images/placeholders/` — Clearly labelled archival placeholder plates (replace with real photographs before publishing)
- `assets/icons/` — Custom SVG favicon, corner motif, and social icons
- `assets/fonts/` — Local `.woff2` files for `Cormorant Garamond` and `Jost`

## Before Publishing Checklist

1. **Contact & Social Details (`js/main.js`)**: Configured for Krishna Singoju (`+91 94403 21842`, `krishnasingoju@gmail.com`, `@krishnasingoju_photography`, WhatsApp `919440321842`). Update `SITE_CONFIG` in `js/main.js` if any details change.
2. **Studio Street Address (`index.html`)**: Replace `[Editable placeholder: Add street address & landmark]` in `#studio` if you want your exact street address listed.
3. **Replace Placeholder Photographs**:
   - Export compressed `.avif` and `.webp` sizes (plus `.jpg` fallback if needed) into `assets/images/`.
   - Update `PORTFOLIO_ITEMS` in `js/main.js` (this updates both All Work on `index.html` and the dedicated genre pages) as well as the Hero, About, and Studio `<picture>` blocks in `index.html`, keeping explicit `width` and `height` attributes matching your real photo aspect ratios.
4. **Deploy to GitHub Pages**:
   - Push the repository to GitHub.
   - In **Settings → Pages**, deploy from the `main` branch and `/ (root)` directory.
