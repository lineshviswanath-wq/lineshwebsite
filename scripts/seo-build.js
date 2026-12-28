#!/usr/bin/env node
/*
 * SEO build step. Run after adding or editing a post in assets/posts.js:
 *
 *   node scripts/seo-build.js
 *
 * It rewrites, from assets/posts.js:
 *   - the static post links on the home page and blog page (crawlable without JS)
 *   - the Blog structured data on blog/index.html
 *   - BlogPosting + breadcrumb structured data and "Read next" on every post page
 *   - sitemap.xml and blog/feed.xml (RSS)
 * Generated parts sit between <!-- seo:NAME --> and <!-- /seo:NAME --> markers.
 * Nothing else in the pages is touched, and running it twice changes nothing.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE_URL = "https://www.linesh.in";
const AUTHOR = "Linesh Thirumangalath";

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/posts.js"), "utf8"), sandbox);
const POSTS = sandbox.window.POSTS || [];

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtLong = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const fmtShort = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const postUrl = (p) => `${SITE_URL}/blog/${p.slug}/`;
const ld = (obj, indent) => {
  const pad = " ".repeat(indent);
  return `${pad}<script type="application/ld+json">\n${JSON.stringify(obj, null, 2).replace(/</g, "\\u003c").split("\n").map((l) => pad + l).join("\n")}\n${pad}</script>`;
};

function fill(file, name, content) {
  const full = path.join(ROOT, file);
  const src = fs.readFileSync(full, "utf8");
  const re = new RegExp(`(<!-- seo:${name} -->)[\\s\\S]*?([ \\t]*<!-- /seo:${name} -->)`);
  if (!re.test(src)) throw new Error(`Marker seo:${name} missing in ${file}`);
  const out = src.replace(re, (_, a, b) => `${a}\n${content}\n${b}`);
  if (out !== src) fs.writeFileSync(full, out);
}

/* Home page: latest three posts (main.js replaces these with the same markup) */
fill("index.html", "home-posts", POSTS.slice(0, 3).map((p) => `          <li class="post"><a href="blog/${esc(p.slug)}/">
            <span class="post-thumb"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy" /></span>
            <span class="post-body">
              <span class="post-meta"><time datetime="${esc(p.date)}">${fmtShort(p.date)}</time><span> · ${esc(p.readTime)}</span></span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.subtitle)}</p>
              <span class="more">Read the story →</span>
            </span>
          </a></li>`).join("\n"));

/* Blog page: every post card (blog.js replaces these with the same markup) */
fill("blog/index.html", "blog-cards", POSTS.map((p, i) => `      <li class="card${i === 0 ? " featured" : ""}">
        <a href="../blog/${esc(p.slug)}/">
          <div class="thumb"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="${i === 0 ? "eager" : "lazy"}" /></div>
          <div class="body">
            <div class="meta"><time datetime="${esc(p.date)}">${fmtLong(p.date)}</time><span class="sep"></span><span>${esc(p.readTime)}</span></div>
            <h2>${esc(p.title)}</h2>
            <p>${esc(p.subtitle)}</p>
            <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            <span class="read">Read the story →</span>
          </div>
        </a>
      </li>`).join("\n"));

const person = { "@type": "Person", "@id": `${SITE_URL}/#person`, name: AUTHOR, url: `${SITE_URL}/` };
const crumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item }))
});

fill("blog/index.html", "blog-ld", ld({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog/#blog`,
      url: `${SITE_URL}/blog/`,
      name: `${AUTHOR} · Blog`,
      description: "Product management, positioning, strategy and leadership lessons from twenty years of corporate life.",
      inLanguage: "en",
      author: person,
      blogPost: POSTS.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: postUrl(p),
        datePublished: p.date,
        image: p.image,
        keywords: p.tags.join(", ")
      }))
    },
    crumbs([["Home", `${SITE_URL}/`], ["Blog", `${SITE_URL}/blog/`]])
  ]
}, 2));

/* Post pages */
POSTS.forEach((p, i) => {
  const file = `blog/${p.slug}/index.html`;
  if (!fs.existsSync(path.join(ROOT, file))) return;
  fill(file, "post-ld", ld({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl(p)}#article`,
        mainEntityOfPage: postUrl(p),
        headline: p.title,
        description: p.subtitle,
        image: p.image.replace(/w=\d+/, "w=1200"),
        datePublished: p.date,
        dateModified: p.updated || p.date,
        inLanguage: "en",
        keywords: p.tags.join(", "),
        articleSection: p.tags[0],
        author: person,
        publisher: person,
        isPartOf: { "@id": `${SITE_URL}/blog/#blog` }
      },
      crumbs([["Home", `${SITE_URL}/`], ["Blog", `${SITE_URL}/blog/`], [p.title, postUrl(p)]])
    ]
  }, 2));

  // Read next: the next older post, else the newest other post
  const next = POSTS[i + 1] || POSTS.find((q) => q.slug !== p.slug);
  fill(file, "read-next", next ? `      <a class="read-next" href="../${esc(next.slug)}/">
        <span class="rn-thumb"><img src="${esc(next.image)}" alt="${esc(next.imageAlt)}" loading="lazy" /></span>
        <span class="rn-body">
          <span class="rn-label">Read next</span>
          <strong>${esc(next.title)}</strong>
          <span class="rn-meta">${fmtLong(next.date)} · ${esc(next.readTime)}</span>
        </span>
      </a>` : "");
});

/* sitemap.xml */
const latest = POSTS.map((p) => p.updated || p.date).sort().pop() || new Date().toISOString().slice(0, 10);
const urls = [
  [`${SITE_URL}/`, latest, "1.0"],
  [`${SITE_URL}/blog/`, latest, "0.9"],
  [`${SITE_URL}/product-pop/`, "2026-12-28", "0.9"],
  ...POSTS.map((p) => [postUrl(p), p.updated || p.date, "0.8"])
];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([loc, mod, pr]) => `  <url><loc>${loc}</loc><lastmod>${mod}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`);

/* RSS feed */
const rfc822 = (d) => new Date(d + "T09:00:00+05:30").toUTCString();
fs.writeFileSync(path.join(ROOT, "blog/feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${AUTHOR} · Blog</title>
    <link>${SITE_URL}/blog/</link>
    <atom:link href="${SITE_URL}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <description>Product management, positioning, strategy and leadership lessons from twenty years of corporate life.</description>
    <language>en-in</language>
${POSTS.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${postUrl(p)}</link>
      <guid>${postUrl(p)}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${esc(p.subtitle)}</description>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join("\n")}
    </item>`).join("\n")}
  </channel>
</rss>
`);

console.log(`SEO build done: ${POSTS.length} posts.`);
