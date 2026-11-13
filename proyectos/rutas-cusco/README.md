# Rutas Cusco — Multi-page Front-End Website

A responsive, multi-page travel agency **portfolio project**, built with semantic HTML5, CSS3 and vanilla JavaScript (ES6+). No framework, build step or backend is needed.

## Pages

- `index.html`: original home design, hero, featured tours with category filters, about preview and contact demo.
- `tours.html`: full tour catalog with interactive filters and quick-view dialogs.
- `tours/machu-picchu.html`: Machu Picchu Full Day information.
- `tours/humantay.html`: Humantay Lake information.
- `tours/rainbow-mountain.html`: Rainbow Mountain information.
- `tours/sacred-valley.html`: Sacred Valley information.
- `about.html`: agency concept and design approach.
- `travel-info.html`: visitor tips and preparation information.
- `contact.html`: front-end contact form.

## Features

- Responsive navigation on desktop, tablet and mobile.
- Tour filters using JavaScript event listeners, arrays and DOM updates.
- Accessible `<dialog>` quick views with links to dedicated tour pages.
- Dedicated tour pages with overview, example itinerary, sample inclusions, preparation notes and related tours.
- Contact form with custom JavaScript validation and helpful inline error messages.
- Tour selection is pre-filled from the detail-page CTA (`contact.html?tour=...`).
- Semantic page regions, accessible navigation labels and keyboard focus styles.
- Photos from Wikimedia Commons, with local SVG fallback illustrations in `assets/images`.

## Running locally

Open `index.html` in a browser. Alternatively, run a simple local server from the project directory:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## GitHub Pages

1. Create a public repository and push the entire project folder contents (keep `index.html` in the repository root).
2. In repository Settings > Pages, select **Deploy from a branch**.
3. Choose your main branch and root `/` as the publishing directory.
4. Open the Pages URL shown by GitHub.

Relative links work in GitHub Pages project repositories and when opening local files.

## Project structure

```text
rutas-cusco/
├── index.html
├── tours.html
├── about.html
├── travel-info.html
├── contact.html
├── tours/
│   ├── machu-picchu.html
│   ├── humantay.html
│   ├── rainbow-mountain.html
│   └── sacred-valley.html
├── css/styles.css
├── js/tours-data.js
├── js/main.js
├── assets/images/*-placeholder.svg
└── PHOTO-CREDITS.md
```

## Important notes

**This is a demonstration website, not an operational travel agency.** All prices are illustrative amounts in USD. Tour itineraries and inclusions are examples, not verified product offers or confirmed schedules. The contact form checks entered information but does **not** send, store or transmit messages. No reservations or payments are processed. The photos depend on an internet connection; when a photo cannot be loaded, a local fallback image is displayed. Photograph authors and licensing information are in `PHOTO-CREDITS.md`.
