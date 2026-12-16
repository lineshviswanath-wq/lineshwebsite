/* Blog pages: listing cards, reading progress, share buttons. */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const S = window.SITE || {};
  const P = window.POSTS || [];
  const root = document.body.dataset.root || "";

  const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Older posts live on the original blog
  document.querySelectorAll("[data-old-blog]").forEach((a) => { if (S.blog) a.href = S.blog; });
  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();

  /* ---------- Listing ---------- */
  const list = $("#cards");
  if (list) {
    list.innerHTML = P.map((p, i) => `
      <li class="card${i === 0 ? " featured" : ""}">
        <a href="${root}blog/${esc(p.slug)}/">
          <div class="thumb"><img src="${esc(/^https?:/.test(p.image) ? p.image : root + p.image)}" alt="${esc(p.imageAlt)}" loading="${i === 0 ? "eager" : "lazy"}" /></div>
          <div class="body">
            <div class="meta"><time datetime="${esc(p.date)}">${fmt(p.date)}</time><span class="sep"></span><span>${esc(p.readTime)}</span></div>
            <h2>${esc(p.title)}</h2>
            <p>${esc(p.subtitle)}</p>
            <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            <span class="read">Read the story →</span>
          </div>
        </a>
      </li>`).join("");
  }

  /* ---------- Article ---------- */
  const bar = $("#progress");
  const article = $("#prose");
  if (bar && article) {
    const update = () => {
      const r = article.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)));
      bar.style.transform = `scaleX(${done})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  const toast = $("#toast");
  const say = (msg) => { if (!toast) return; toast.textContent = msg; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 1800); };
  const url = location.href.split("#")[0];
  const li = $("#shareLinkedIn");
  if (li) li.href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url);
  const copy = $("#copyLink");
  if (copy) copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(url); say("Link copied"); }
    catch { say(url); }
  });
  const nativeShare = $("#shareNative");
  if (nativeShare && navigator.share) {
    nativeShare.hidden = false;
    nativeShare.addEventListener("click", () => navigator.share({ title: document.title, url }).catch(() => {}));
  }
})();
