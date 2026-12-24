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

The dashboard now includes a **Publish products automatically** control and a secure Cloudflare Worker backend scaffold in `worker/`. Automatic publishing becomes active only after the store owner deploys that Worker and configures its two private secrets. Follow [worker/README.md](worker/README.md) for the one-time setup. The GitHub token stays on the Worker and must never be put in browser files or shared in chat. After setup, enter the Worker URL in the dashboard and use the separate publishing password when publishing. GitHub Actions then deploys the updated customer catalog.

## Important limitations

- Product editing is saved in the owner's browser. The public customer storefront reads the repository's published `products.json`; there is no automatic shared cloud database or one-click sync yet.
- The photo tools are browser-based image adjustments, not generative AI image creation or AI retouching.
- The customer help widget uses prewritten answers. It is not a connected AI model and cannot understand arbitrary customer messages.
- WhatsApp basket sends the customer's selected product list to the store owner. Orders are not recorded in a private admin database and there is no order status dashboard.
- No online checkout, payment processing, customer accounts, delivery integration, or automatic inventory control is connected.
- A genuine AI assistant, AI image generation and private order management still require additional services. Automatic catalog publishing has a secure backend scaffold, but requires the owner to deploy it and configure private credentials before it can be used. Private API keys must never be placed in browser JavaScript.
- Mobile responsiveness is checked by automated viewport/CSS smoke tests. This is not a substitute for testing on a range of real phones and browsers.

## Free deployment

The site is hosted by GitHub Pages from this repository. GitHub Actions validates the HTML pages and deploys changes pushed to `main`.
