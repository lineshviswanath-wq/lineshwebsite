# SEO plan: home page and blog

## Keyword research (December 2026)

Search for a personal site works in three layers. Each page targets one layer so the pages don't compete with each other.

| Layer | Target keywords | Page |
|---|---|---|
| Name (brand) | Linesh Thirumangalath, Linesh linesh.in | Home |
| Role + place | fintech strategy leader Kerala, product strategy leader Kochi, chief strategy officer fintech, digital banking strategy, go-to-market strategy fintech | Home |
| Topics people search | product management lessons, product positioning, perceptual mapping, positioning vs perception, leadership lessons, workplace communication | Blog and posts |

Notes behind the choices:
- Name searches are the easiest win and the most valuable for a personal brand: the Person structured data, sameAs links (LinkedIn, Instagram, Facebook, old blog) and consistent name help Google build a knowledge panel.
- "Role + place" phrases are low volume but high intent (recruiters, founders, conference organisers). Kerala and Kochi are added because local competition for these phrases is thin.
- The industry term is **perceptual mapping**; "perception mapping" (used in the post) is a much rarer phrase. The post's meta description now uses "perceptual mapping". Using the term once in the post body would help further.
- Blog topics are long-tail. Each new post should pick one main phrase and use it in the title, the first paragraph, the meta description and one subheading.

## What is implemented

- Home: keyword title and description, canonical URL, Open Graph and Twitter share card (assets/og-image.png), Person + WebSite + ProfilePage structured data, hero lede and bio in the HTML (readable without JavaScript), latest posts as plain links.
- Blog: keyword title and description, canonical, Blog + breadcrumb structured data, all post cards in the HTML, RSS feed at /blog/feed.xml.
- Posts: keyword meta descriptions, BlogPosting + breadcrumb structured data, breadcrumb trail (Home / Blog), "Read next" link to another post.
- Navigation: Home and Blog are in the top nav on every page (also on mobile), Blog opens the blog page instead of scrolling, footer nav on every page.
- Site: robots.txt and sitemap.xml.

## When adding a post

1. Add the post to `assets/posts.js` and create `blog/<slug>/index.html` (copy an existing post, keep the `<!-- seo:... -->` markers).
2. Run `node scripts/seo-build.js`. It refreshes the static post lists, structured data, Read next, sitemap.xml and feed.xml.

## Do once after merge (needs Lin)

1. Add www.linesh.in to Google Search Console (DNS TXT record in GoDaddy) and submit https://www.linesh.in/sitemap.xml.
2. Do the same in Bing Webmaster Tools (it can import from Search Console).
3. Put https://www.linesh.in in the LinkedIn profile "Website" field and Instagram bio, so the sameAs links point both ways.
