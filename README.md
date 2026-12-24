# Dubai Fashion — Online Store

A free, beginner-friendly storefront prototype published with GitHub Pages.

## Public pages

- Dashboard: https://jk5300794-arch.github.io/ai-website-builder/
- Customer storefront: https://jk5300794-arch.github.io/ai-website-builder/store.html

## Current features

- Dubai Fashion branded dashboard with responsive layout
- Product name, price, description, and photo upload
- Browser-side image resizing and basic visual filters
- WhatsApp order links after the store owner enters a full international number
- Downloadable standalone HTML storefront
- Export public catalog as `products.json`
- Separate public customer storefront reads `products.json`
- GitHub Actions validates inline JavaScript and deploys the site to GitHub Pages

## Publish product updates

1. Open the dashboard and add products with their photos.
2. Enter the store's WhatsApp number in international format (digits only).
3. Choose **Export public products JSON** to download `products.json`.
4. Replace the repository's existing `products.json` file with the exported file on GitHub.
5. Wait for GitHub Pages deployment, then open the customer storefront link above.

The exported JSON embeds product images as image data, so it can become large. Browser storage limits may restrict the number or size of products.

## Important limitations

- Product editing currently saves in the owner's browser. It does not automatically sync to GitHub or a shared cloud database.
- The public storefront displays only the catalog version published in the repository's `products.json`. Exporting the file does not publish it automatically.
- WhatsApp ordering opens a pre-filled WhatsApp message. It is not a payment gateway or automatic order-management system.
- Image controls provide resizing and simple CSS filters; they are not AI photo generation or professional AI retouching.
- No real AI assistant is connected. The dashboard's idea preview is local demo behavior, not an AI model.
- There is no customer account system, online checkout, payment processing, or private order database yet.
- A secure AI assistant, automated image generation, shared product database, and order dashboard require a backend and service credentials. Never put private API keys in browser JavaScript.

## Free deployment

The site is hosted by GitHub Pages from the public repository. The deployment workflow runs after commits to `main`.
