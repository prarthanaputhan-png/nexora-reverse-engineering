# Nexora — UI Reverse Engineering Challenge

Static vanilla HTML, CSS, and JavaScript implementation of the **Nexora** PC Builder and Storefront web application.

## Files

- `index.html`, `styles.css`, `app.js` — **Nexora — Build your PC** interactive 3-column PC configurator (8 component categories, INR pricing, wattage estimation, search filtering with `/`, zoom & `Open up` schematic preview).
- `home.html`, `home.css`, `home.js` — **Nexora Curated Tech Store** storefront (6-slide hero carousel, trust strip, dark bento category grid, filterable catalog, flagship showcase, countdown offer banner, customer quotes, and newsletter footer).

## Running Locally

Serve the directory with any static HTTP server:

```sh
python -m http.server 8085 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8085/index.html` (PC Builder) or `http://127.0.0.1:8085/home.html` (Storefront).
