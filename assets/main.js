(() => {
  "use strict";
  document.documentElement.classList.remove("no-js");
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, attrs = {}, children = []) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "style") n.style.cssText = v;
      else n.setAttribute(k, v);
    }
    [].concat(children).forEach((c) => c && n.append(c));
    return n;
  };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Static content ---------- */
  const pills = (id, items) => $(id).append(...items.map((t) => el("li", { text: t })));
  pills("#roleChips", [...S.roles, ...S.passions]);
  pills("#aboutRoles", S.roles);
  pills("#aboutIndustries", S.industries);
  pills("#aboutPassions", S.passions);
  $("#quote").textContent = S.quote;
  $("#year").textContent = new Date().getFullYear();
  $("#aiMvpLink").href = S.aiMvp;
  $("#emailValue").textContent = S.email;
  $("#emailValue").href = "mailto:" + S.email;
  $("#phoneValue").textContent = S.phone;
  $("#phoneValue").href = "tel:" + S.phoneRaw;
  $("#socialList").append(
    ...S.social.map((s) => el("li", {}, el("a", { href: s.url, target: "_blank", rel: "noopener", text: s.label + " ↗" })))
  );

  /* ---------- Projects ---------- */
  const all = S.categories.flatMap((c) => c.projects.map((p) => ({ ...p, cat: c })));
  // "All" shows each project once (some appear under more than one area).
  const seen = new Set();
  const allUnique = all.filter((p) => { const k = p.title.toLowerCase(); return seen.has(k) ? false : seen.add(k); });
  $("#statProjects").textContent = allUnique.length + "+";
  $("#statDomains").textContent = S.categories.length;

  const filters = $("#filters");
  const grid = $("#projectGrid");
  let current = [];

  const makeChip = (id, label, count) =>
    el("button", { class: "chip", role: "tab", type: "button", "data-filter": id, "aria-selected": "false" }, [
      document.createTextNode(label),
      el("span", { class: "count", text: String(count) })
    ]);
  filters.append(makeChip("all", "All", allUnique.length), ...S.categories.map((c) => makeChip(c.id, c.title, c.projects.length)));

  const thumb = (p) => {
    const wrap = el("div", { class: "thumb" });
    if (p.img) {
      const img = el("img", { src: p.img, alt: p.title, loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
      img.addEventListener("error", () => { wrap.classList.add("fallback"); wrap.textContent = p.cat.icon; });
      wrap.append(img);
    } else {
      wrap.classList.add("fallback");
      wrap.textContent = p.cat.icon;
    }
    return wrap;
  };

  function render(filter) {
    current = filter === "all" ? allUnique : all.filter((p) => p.cat.id === filter);
    grid.replaceChildren(
      ...current.map((p, i) => {
        const card = el("button", { class: "card glass", type: "button", style: `--i:${Math.min(i, 12) * 0.04}s`, "aria-label": `${p.title}, ${p.cat.title}. Open preview` }, [
          thumb(p),
          el("div", { class: "card-body" }, [
            el("span", { class: "card-tag", text: p.cat.title }),
            el("h3", { text: p.title }),
            p.role ? el("span", { class: "role", text: "Role: " + p.role }) : null
          ]),
          el("span", { class: "arrow", "aria-hidden": "true", text: "↗" })
        ]);
        card.addEventListener("click", () => openLightbox(current.map(toSlide), i));
        return card;
      })
    );
    filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-selected", String(c.dataset.filter === filter)));
  }
  const toSlide = (p) => ({ src: p.img, caption: p.title + (p.role ? ` · ${p.role}` : ""), icon: p.cat.icon });

  filters.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    render(chip.dataset.filter);
    history.replaceState(null, "", chip.dataset.filter === "all" ? "#work" : "#" + chip.dataset.filter);
  });

  // Support old-site style deep links, e.g. /#mobile-apps or #wallet-payment
  const initial = location.hash.slice(1);
  if (S.categories.some((c) => c.id === initial)) {
    render(initial);
    requestAnimationFrame(() => $("#work").scrollIntoView());
  } else render("all");

  // Cursor-follow highlight on cards
  grid.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  /* ---------- Gallery ---------- */
  const gallerySlides = S.gallery.map((src, i) => ({ src, caption: `Gallery · ${i + 1} of ${S.gallery.length}`, icon: "🖼️" }));
  $("#galleryGrid").append(
    ...S.gallery.map((src, i) => {
      const b = el("button", { class: "g-item glass", type: "button", "aria-label": `Open gallery image ${i + 1}` },
        el("img", { src, alt: `Gallery image ${i + 1}`, loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" }));
      b.addEventListener("click", () => openLightbox(gallerySlides, i));
      return b;
    })
  );

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  let slides = [], idx = 0, lastFocus = null;
  function show() {
    const s = slides[idx];
    lbCap.textContent = s.caption;
    if (s.src) { lbImg.hidden = false; lbImg.src = s.src; lbImg.alt = s.caption; }
    else { lbImg.hidden = true; lbCap.textContent = `${s.icon}  ${s.caption}`; }
    $("#lbPrev").hidden = $("#lbNext").hidden = slides.length < 2;
  }
  function openLightbox(list, i) {
    slides = list; idx = i; lastFocus = document.activeElement;
    show(); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus();
  }
  function closeLightbox() { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
  const step = (d) => { idx = (idx + d + slides.length) % slides.length; show(); };
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => step(-1));
  $("#lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ---------- Rotating role ---------- */
  const rot = $("#rotWord");
  let r = 0;
  if (!reduceMotion) {
    setInterval(() => {
      rot.classList.add("out");
      setTimeout(() => { r = (r + 1) % S.roles.length; rot.textContent = S.roles[r]; rot.classList.remove("out"); }, 350);
    }, 2600);
  }

  /* ---------- Nav: scroll state, mobile menu, active link ---------- */
  const nav = $(".nav"), menuBtn = $("#menuBtn"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a") && links.classList.contains("open")) menuBtn.click();
  });

  const navMap = new Map([...links.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navMap.forEach((a) => a.classList.remove("active"));
      const a = navMap.get(en.target.id);
      if (a && !a.classList.contains("nav-cta")) a.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  /* ---------- Copy to clipboard ---------- */
  const toast = $("#toast");
  let tTimer;
  const notify = (msg) => { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tTimer); tTimer = setTimeout(() => toast.classList.remove("show"), 1800); };
  document.querySelectorAll("[data-copy]").forEach((b) =>
    b.addEventListener("click", async () => {
      const value = b.dataset.copy === "email" ? S.email : S.phone;
      try { await navigator.clipboard.writeText(value); notify("Copied " + value); }
      catch { notify(value); }
    })
  );
})();
