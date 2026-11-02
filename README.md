# Krishna Singoju Photography

A responsive, static photography portfolio based on the supplied Google Stitch editorial design.

## Run locally

No build tools or package installation required.

1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser, or use the VS Code **Live Server** extension.
4. Edit the files and refresh the browser.

## Customise before publishing

### 1. Contact details
Open `script.js` and update:

- `email`
- `whatsapp` (country code + phone number, digits only)
- `instagram`

### 2. Your photographs
Replace the sample image URLs in `index.html` with your own image paths or hosted image URLs. For local images:

1. Create an `images` folder.
2. Copy your photographs into it.
3. Change an image source to a path such as `images/wedding-01.jpg`.

Use compressed WebP/JPG images for faster loading. Keep original high-resolution files backed up separately.

### 3. Portfolio categories and captions
Each gallery card has a `data-category` value. Supported filters are:

- `weddings`
- `portraits`
- `events`
- `travel`

To add a photograph, duplicate a `<article class="gallery-card ...">` block in `index.html`, set its category, image, title, and caption.

### 4. Brand text and colours
Edit the text directly in `index.html`. Change the CSS variables at the top of `styles.css` to adjust the palette.

## Deploy

### Netlify
1. Sign in to Netlify.
2. Choose **Add new site → Deploy manually**.
3. Drag the extracted project folder into the deploy area.

### Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Set Framework Preset to **Other**.
4. Leave the build command empty and set the output directory to `.`.
5. Deploy.

### GitHub Pages
1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Select the `main` branch and `/ (root)` folder.
4. Save.

## Project files

- `index.html` — page structure and portfolio content
- `styles.css` — responsive layout, typography, colours, and styling
- `script.js` — contact links, mobile menu, category filters, and image lightbox

## Before launch checklist

- [ ] Replace every sample photograph with images you have permission to publish.
- [ ] Update email, WhatsApp, and Instagram in `script.js`.
- [ ] Update the page description and page title if needed.
- [ ] Test on a phone and desktop.
- [ ] Check all links and image loading.
