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
  pills("#roleChips", S.roles);
  pills("#aboutRoles", S.roles);
  pills("#aboutIndustries", S.industries);
  pills("#aboutPassions", S.passions);
  $("#headline").textContent = S.headline;
  $("#quote").textContent = S.quote;
  $("#year").textContent = new Date().getFullYear();
  $("#aiMvpLink").href = S.aiMvp;
  $("#blogLink").href = S.blog;
  // An http:// blog can't be embedded in an https:// page (browsers block mixed content),
  // so show the "Read the blog" panel instead of a broken frame.
  const frame = $("#blogFrame");
  if (location.protocol === "https:" && S.blog.startsWith("http:")) frame.remove();
  else frame.src = S.blog;
  $("#emailValue").textContent = S.email;
  $("#emailValue").href = "mailto:" + S.email;
  $("#phoneValue").textContent = S.phone;
  $("#phoneValue").href = "tel:" + S.phoneRaw;
  $("#socialList").append(
    ...S.social.map((s) => el("li", {}, el("a", { href: s.url, target: "_blank", rel: "noopener", text: s.label + " ↗" })))
  );

  /* ---------- Career arc ---------- */
  $("#arc").append(
    ...S.arc.map((p, i) =>
      el("li", { class: "arc-step" + (i === S.arc.length - 1 ? " now" : ""), "data-phase": p }, [
        el("span", { class: "arc-dot", "aria-hidden": "true" }),
        el("span", { class: "arc-label", text: p })
      ])
    )
  );

  /* ---------- Timeline ---------- */
  $("#timeline").append(
    ...S.journey.map((j, i) =>
      el("li", { class: "tl-item reveal" + (j.current ? " current" : ""), style: `--d:${Math.min(i, 3) * 0.06}s`, "data-phase": j.phase }, [
        el("div", { class: "tl-marker", "aria-hidden": "true" }),
        el("article", { class: "tl-card glass" }, [
          el("header", { class: "tl-head" }, [
            el("div", {}, [
              el("p", { class: "tl-years", text: j.years }),
              el("h3", { class: "tl-company", text: j.company }),
              el("p", { class: "tl-place", text: j.place })
            ]),
            j.current ? el("span", { class: "badge", text: "Current" }) : el("span", { class: "phase", text: j.phase })
          ]),
          el("ul", { class: "tl-roles" },
            j.roles.map((r) => el("li", {}, [el("strong", { text: r.title }), el("span", { text: r.dates })]))
          ),
          el("p", { class: "tl-summary", text: j.summary }),
          el("ul", { class: "tl-tags" }, j.tags.map((t) => el("li", { text: t })))
        ])
      ])
    )
  );

  // Highlight the arc step for the timeline item in view
  const arcSteps = [...document.querySelectorAll(".arc-step")];
  const arcSpy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      arcSteps.forEach((s) => s.classList.toggle("active", s.dataset.phase === en.target.dataset.phase));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll(".tl-item").forEach((n) => arcSpy.observe(n));

  /* ---------- Rotating skill ---------- */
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
