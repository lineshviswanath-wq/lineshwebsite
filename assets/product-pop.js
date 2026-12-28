/* Product POP page: Instagram links (from data.js) and the mobile menu. */
(() => {
  "use strict";
  const url = (window.SITE && window.SITE.productPop && window.SITE.productPop.instagram) || "";
  document.querySelectorAll("[data-pop-instagram]").forEach((a) => {
    if (!url) return;
    a.href = url; a.target = "_blank"; a.rel = "noopener"; a.hidden = false;
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const btn = document.getElementById("menuBtn"), links = document.getElementById("navLinks");
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
})();
