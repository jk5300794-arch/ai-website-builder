# Dubai Fashion — Online Store

A free, beginner-friendly storefront prototype published with GitHub Pages.

## Public pages

- Dashboard: https://jk5300794-arch.github.io/ai-website-builder/
- Customer storefront: https://jk5300794-arch.github.io/ai-website-builder/store.html

## Current features

- Installable web-app manifest, branded icon, online/offline status and offline shell caching for the dashboard/storefront
- Customer order basket is saved in the same browser and restored after a page refresh

- Dubai Fashion branded dashboard and responsive customer storefront
- Product name, price, description, photo upload, resize and browser-side adjustments
- Photo brightness, contrast, saturation and preset visual filters; edited photo download
- Product catalog JSON export for publishing the latest products
- Customer order basket with quantity increase/decrease, item removal and clear-basket controls
- WhatsApp order summary with selected product names, quantities and prices
- Quick-help FAQ for common order, delivery, payment and exchange questions
- Keyboard focus styles, live basket status and mobile-friendly basket layout
- GitHub Actions smoke tests, JavaScript syntax checks and GitHub Pages deployment

## Publish product updates

1. Open the dashboard and add products with their photos.
2. Enter the store's WhatsApp number in international format (digits only).
3. Choose **Export public products JSON** to download `products.json`.
4. Replace the repository's existing `products.json` file with the exported file on GitHub.
5. Wait for GitHub Pages deployment, then open the customer storefront.

The exported JSON embeds product images as image data, so it can become large. Browser storage limits may restrict the number or size of products.

The offline shell pre-caches the dashboard, storefront, app icon, manifest and current `products.json`. When online, the service worker refreshes the catalog; when offline, it serves the last cached catalog. Product photos are embedded in that catalog, so previously published products can remain visible offline. Dashboard edits and uploaded product photos remain in the same browser storage. Publishing and WhatsApp orders still require internet access.

## Automatic product publishing

Automatic publishing is not enabled yet. GitHub Pages is a static host and cannot safely accept a product catalog upload from the public browser without an authenticated server. Do not put a GitHub token or private API key in `index.html`, `store.html`, or other browser files. A secure publishing service must authenticate the store owner and write the exported catalog to the repository. This requires the owner to authorize a backend account and configure private credentials outside the website.

## Important limitations

- Product editing is saved in the owner's browser. The public customer storefront reads the repository's published `products.json`; there is no automatic shared cloud database or one-click sync yet.
- The photo tools are browser-based image adjustments, not generative AI image creation or AI retouching.
- The customer help widget uses prewritten answers. It is not a connected AI model and cannot understand arbitrary customer messages.
- WhatsApp basket sends the customer's selected product list to the store owner. Orders are not recorded in a private admin database and there is no order status dashboard.
- No online checkout, payment processing, customer accounts, delivery integration, or automatic inventory control is connected.
- A genuine AI assistant, AI image generation, automatic catalog publishing and private order management require a secure backend and service credentials. Private API keys must never be placed in browser JavaScript.
- Mobile responsiveness is checked by automated viewport/CSS smoke tests. This is not a substitute for testing on a range of real phones and browsers.

## Free deployment

The site is hosted by GitHub Pages from this repository. GitHub Actions validates the HTML pages and deploys changes pushed to `main`.
