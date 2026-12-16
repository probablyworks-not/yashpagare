# Yash Pagare

A minimal personal website with an animated sunflower, a scrolling heading, a short biography, and products.

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. No build step or package installation is required. You can also open `index.html` directly.

## Files

- `index.html`: homepage, biography, product list, and contact links.
- `notlinear.html`, `cost-caddy.html`, and `outreach-agents.html`: product descriptions and available external website links.
- `style.css`: responsive styles, grayscale typography, contact accents, and neutral product hover states.
- `script.js`: sunflower drawing and color cycling, scrolling heading, and subtle product interactions. Respects reduced-motion preferences.
- `fonts/` and `fonts.css`: locally hosted Space Grotesk and Space Mono, with their OFL licenses.
- `gsap.min.js` and `ScrollTrigger.min.js`: animation libraries with vendor license notices retained.

Serve this directory with any static hosting provider. All paths are relative and all required assets are included.

The handwritten य logo is an outlined glyph from Kalam. Its OFL license is included in `fonts/Kalam-OFL.txt`. `logo.svg` is the reusable mark; `favicon.svg` adapts to light and dark browser themes.
