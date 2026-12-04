# Nexora — PC Builder & Curated Tech Store

## 1. Project Title
**Nexora — UI Reverse Engineering Challenge (PC Builder & Curated Tech Store)**

## 2. Project Overview
Nexora is a static, zero-framework frontend web application built with vanilla HTML5, CSS3, and ES6+ JavaScript. It consists of two interconnected pages sharing a unified design system:

- **PC Builder (`index.html`)**: An interactive 3-column custom PC configurator featuring 8 hardware categories, live INR (`₹`) pricing, wattage calculation, keyword search with `/` shortcut, and an interactive schematic SVG PC preview with zoom and `Open up` layer controls.
- **Curated Tech Store (`home.html`)**: A multi-section storefront featuring a 6-slide hero carousel, trust strip, dark bento category grid, filterable product catalog, flagship showcase strip, live offer countdown banner, testimonial switcher, and newsletter signup footer.

## 3. Project Objectives
- Reproduce the Nexora light/dark UI aesthetic using exact color tokens, spacing, and typography (`Inter` and `JetBrains Mono`) without external UI frameworks.
- Provide fast, client-side interactive component selection, filtering, and build summary calculation.
- Maintain clean separation between markup, stylesheets, and vanilla JavaScript modules for effortless static hosting.

## 4. Features and Functionality

### PC Builder (`index.html`, `styles.css`, `app.js`)
- **Announcement Bar**: Top `30px` dark banner with a working `×` dismiss button.
- **Header & Navigation**: Brand mark (`nexora`), links connecting to `home.html` (`Shop`, `New in`, `Offers`) and `index.html` (`PC Builder`), search bar with `/` keyboard focus shortcut, wishlist toggle, bag badge counter, and `Sign in` button.
- **8-Slot Category Sidebar**: Interactive selection for `Processor`, `Motherboard`, `Memory`, `Graphics card`, `Cooler`, `Power supply`, `Case`, and `Storage`, showing `Not chosen` initially and updating to the selected component name.
- **Component Grid**: 4 components per category (32 total parts) displaying brand, model name, specification pills, `en-IN` INR price, and stock count. Clicking a card toggles selection.
- **Interactive Preview Stage**: Blank canvas when 0 parts are selected; renders a layered schematic SVG PC build once at least 1 part is selected. Supports zoom controls (`+`, `−`, clamped `0.7`–`1.4`), `↺` view reset, and an `Open up` (`0`–`100`) slider that shifts the tempered glass, cooler, and GPU layers.
- **Live Summary Panel**: Dynamically calculates total wattage (`W`) and price (`₹`), replacing `Choose a part for every slot` with `Add build to bag — ₹<total>` once all 8 slots are filled.

### Storefront (`home.html`, `home.css`, `home.js`)
- **Shop Dropdown & Navigation**: Quick-jump category menu linking to the catalog and `PC Builder`.
- **6-Slide Hero Carousel**: Auto-advancing (5s) and manually controllable carousel for *Smartphones*, *Laptops*, *Audio*, *Smartwatches*, *Tablets*, and *Accessories*.
- **Trust Guarantees & Manifesto**: 4-item trust bar, editorial statement, and 4 key storefront metrics.
- **Bento Category Grid (`Six aisles. Nothing filler.`)**: Clickable category tiles that filter and scroll to the product catalog.
- **Filterable Catalog (`#new-in`)**: Category filter pills (`All` + 6 categories), live search filtering, INR pricing, and `Add to bag` counter updates.
- **Flagship Showcase & Offers (`#offers`)**: Horizontal scrollable showcase cards, `10% off Your first build` banner with a live ticking countdown timer (`DAYS:HRS:MIN:SEC`), and a 4-step process row.
- **Testimonials & Newsletter Footer**: Interactive 3-quote carousel and newsletter subscription form (`Subscribed ✓` feedback).

## 5. Technology Stack
- **Markup**: HTML5
- **Styling**: Vanilla CSS3 (CSS Custom Properties, Grid, Flexbox)
- **Scripting**: Vanilla JavaScript (`'use strict'`, ES6+)
- **Typography**: Google Fonts (`Inter` 400/500/600/700, `JetBrains Mono` 400/500) with system font fallbacks
- **Build Tools / Frameworks**: None (zero external JS/CSS frameworks or npm dependencies)

## 6. Project Folder Structure
```text
nexora-pc-builder/
├── index.html      # PC Builder entry page
├── styles.css      # Core design tokens, header, and PC Builder styles
├── app.js          # PC Builder catalog data, state, SVG preview, and DOM logic
├── home.html       # Storefront page
├── home.css        # Storefront-specific layout and section styles
├── home.js         # Storefront carousel, filtering, countdown, and quote logic
└── README.md       # Project documentation
```

## 7. Installation Instructions
No package installation or build step is required.

```sh
git clone https://github.com/prarthanaputhan-png/nexora-reverse-engineering.git
cd nexora-reverse-engineering
```

## 8. Dependencies
- **Runtime dependencies**: None (zero npm packages or third-party JS libraries).
- **External font CDN**: Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) for `Inter` and `JetBrains Mono`.
- **Local preview server (optional)**: Python 3 (`http.server`) or any static file server.

## 9. How to Run Locally
Start a static HTTP server from the repository root:

```sh
python -m http.server 8085 --bind 127.0.0.1
```

Then open:
- **PC Builder**: `http://127.0.0.1:8085/index.html`
- **Storefront**: `http://127.0.0.1:8085/home.html`

## 10. How to Build for Production
This project is a pure static web application with no compilation, bundling, or transpilation step. All source files (`index.html`, `styles.css`, `app.js`, `home.html`, `home.css`, `home.js`) are directly production-ready as-is.

## 11. Deployment Details
- **Source Repository**: `https://github.com/prarthanaputhan-png/nexora-reverse-engineering` (branch `main`)
- **Recommended Platform**: **GitHub Pages** (static hosting directly from the `main` branch root `/`), or any static host such as Vercel / Netlify.
- **Manual Activation Required for GitHub Pages**:
  1. Open `https://github.com/prarthanaputhan-png/nexora-reverse-engineering/settings/pages` while signed into GitHub.
  2. Under **Build and deployment → Source**, select **Deploy from a branch**.
  3. Choose **Branch: `main`** and **Folder: `/ (root)`**, then click **Save**.
  4. Wait 1–2 minutes for GitHub Pages to publish the site.

## 12. Public Deployment URL
- **Expected GitHub Pages URL** *(pending manual activation in Repository Settings → Pages; currently returns HTTP 404 until enabled)*:
  `https://prarthanaputhan-png.github.io/nexora-reverse-engineering/`

## 13. Screenshots
*No static screenshot images are bundled in the repository.*

## 14. Known Limitations
- **Client-Side State Only**: Cart/bag counts, wishlist toggles, and PC builds are stored in browser memory (`state` objects) and do not persist across page reloads or between `index.html` and `home.html`.
- **UI-Only Controls**: The `Sign in` button, shopping bag header icon, and PC Builder `Wishlist` icon toggle visual state or are static UI elements without backend authentication or checkout APIs.
- **No Automated Cross-Page Compatibility Check**: PC Builder parts can be combined freely across sockets/form factors without blocking selection.
- **Browser Visual Check**: Automated Chrome DevTools browser inspection was unavailable in the build environment because the `chrome_devtools` MCP server was not connected; script syntax and DOM state transitions were verified via Node.js.

## 15. Future Scope
- Persist shopping bag and saved PC builds in `localStorage` across `index.html` and `home.html`.
- Add socket, memory-type, and PSU wattage compatibility warnings in `app.js`.
- Add slide-over bag drawer and sign-in modal views.

## 16. Credits and Acknowledgements
- Built for the **NEXORA — UI Reverse Engineering Challenge**.
- Typography provided by Google Fonts (`Inter` by Rasmus Andersson and `JetBrains Mono` by JetBrains).
