# linesh.in

Personal portfolio of Linesh Viswanathan, redesigned with a glassmorphism look.

Plain static site: no build step, no dependencies.

```
index.html          page structure
assets/styles.css   glassmorphism theme, layout, animations
assets/main.js      renders projects, filters, lightbox, nav, reveal effects
assets/data.js      ALL content (roles, projects, images, contact). Edit this to update the site.
```

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Publish with GitHub Pages

Settings → Pages → Deploy from branch → `main` / root. To keep the linesh.in domain,
add it under Pages → Custom domain and point the DNS records at GitHub Pages.

## Images

Project and gallery images currently load from the existing Google Sites image URLs.
If those ever break, cards fall back to an icon. For a permanent fix, save the images
into `assets/img/` and update the `img` paths in `assets/data.js`.
