# Dubai Fashion secure catalog publisher

This Cloudflare Worker is a small private bridge between the static GitHub Pages dashboard and the GitHub repository. The GitHub token stays in a Worker secret and is never sent to the browser.

## One-time setup by the store owner

1. Create a Cloudflare account and open **Workers & Pages**.
2. Create a Worker named `dubai-fashion-publisher`.
3. Paste the contents of `src/index.js` into the Worker editor and deploy it.
4. In Worker **Settings → Variables and Secrets**, add these secrets:
   - `GITHUB_TOKEN`: a fine-grained GitHub personal access token restricted to this repository only, with **Contents: Read and write** permission. Do not paste this token into the website or chat.
   - `PUBLISH_PASSWORD`: a long, unique password used only for the Publish button. Do not reuse your GitHub password.
5. Add these plain-text variables:
   - `ALLOWED_ORIGIN` = `https://jk5300794-arch.github.io`
   - `GITHUB_OWNER` = `jk5300794-arch`
   - `GITHUB_REPO` = `ai-website-builder`
6. Redeploy the Worker after adding variables and secrets.
7. Copy the Worker URL (for example, `https://dubai-fashion-publisher.<your-subdomain>.workers.dev`). Open the Dubai Fashion dashboard, paste this URL into **Secure publishing service URL**, and click **Publish products automatically**. Enter the Worker publishing password when asked.

## Safety and limits

- Never place `GITHUB_TOKEN` in `index.html`, `store.html`, GitHub Pages settings, or a public repository file.
- The browser sends only the separate `PUBLISH_PASSWORD` to the Worker over HTTPS. The Worker checks the exact GitHub Pages origin and writes only `products.json` in the configured repository.
- The Worker accepts up to 40 products and limits the request body to 850 KB. Large embedded photos may need to be reduced before publishing.
- Publishing commits the catalog to GitHub; GitHub Actions then deploys the customer storefront. Orders still arrive through WhatsApp; this does not create a private order database.
- If the password is exposed, rotate the `PUBLISH_PASSWORD` secret in Cloudflare. If the GitHub token is exposed, revoke it in GitHub immediately.
