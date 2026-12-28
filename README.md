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

## Blog

New posts are written on this site; older ones stay on blog.linesh.in.

To add a post:
1. Copy `blog/when-my-concern-becomes-everyones-concern/` to `blog/<new-slug>/` and replace the text, title, meta tags and images.
2. Add an entry at the top of `window.POSTS` in `assets/posts.js` (slug, title, subtitle, date, read time, tags, thumbnail image). The home page and `blog/` list pick it up automatically.

## SEO

After adding or editing a blog post in `assets/posts.js`, run `node scripts/seo-build.js` to refresh the static post links, structured data, sitemap.xml and blog/feed.xml. See docs/SEO.md for the keyword plan.

## Product POP page

`product-pop/index.html` uses the Product POP brand (`assets/product-pop.css`). Set its Instagram address once in `assets/data.js` under `productPop.instagram`; both buttons pick it up. The badge-style menu item, shared by every page, is in `assets/pop-nav.css`.
