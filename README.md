# PinkBuild — AI Website Builder

A beginner-friendly, pink-and-white website builder prototype.

## Available now

- Responsive dashboard for desktop and mobile
- Website idea prompt and style selector
- Interactive local preview (demo mode; no AI model is connected)
- Starter design templates
- Save projects in the current browser using local storage
- Download a standalone HTML website file
- No paid API key or subscription required for these local prototype features

## Try it

Open `index.html` in a modern browser. Use **Generate preview** to shape the demo, **Save project** to keep it in this browser, and **Download website HTML** to export a basic standalone website.

Saved projects are stored only in the same browser/device. Clearing browser data may remove them.

## Publishing with GitHub Pages

The repository includes a GitHub Actions deployment workflow. The first-time Pages setup must be authorized in repository settings by an owner:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** if prompted.
3. Save the setting. New pushes to `main` will trigger deployment.

The workflow cannot enable Pages automatically when the connected GitHub token lacks permission to create the Pages site.

## Important limitations

This is a front-end prototype, not yet a fully AI-powered website builder. The preview is generated locally from the text entered; it does not call an AI model. Export currently creates a simple static HTML landing page. Cloud project sync, full visual editing, real AI code generation, authentication, and production deployment are future milestones.

## Repository

`jk5300794-arch/ai-website-builder`

## Premium editor features (local prototype)

- Live editing for the brand name, page heading, description, and button label
- Five accent-color choices (pink, purple, blue, green, and amber)
- Saved-project library with open and delete actions
- Exported HTML uses the current preview text, button label, and accent color

These editor and project-library features run in the browser. Projects remain on the same browser/device and are not synced to an account or cloud database. The app is still a prototype: the prompt preview is deterministic demo behavior, not real AI generation, and the visual editor is not yet a full drag-and-drop page editor.

## Dubai Fashion storefront prototype

The dashboard is rebranded as Dubai Fashion and includes a local product manager:
- Add product name, price, description, and a JPG/PNG/WebP photo
- Browser-side image resizing and simple visual filters (not AI photo editing)
- Product cards shown in the dashboard's customer-view preview
- WhatsApp order links can be enabled by entering a full international phone number

Important limitations:
- Product photos and product data are stored in the current browser only. They are not automatically uploaded to GitHub or a cloud database, and other customers cannot see this local preview from their own devices.
- The WhatsApp field must be configured by the store owner before order links work.
- Real AI customer support, autonomous website control, and AI-generated product photography are not connected. Those require a secure AI service/backend and appropriate API access.
- This is a prototype dashboard, not yet a fully deployed public e-commerce store with shared inventory, checkout, or payment processing.
