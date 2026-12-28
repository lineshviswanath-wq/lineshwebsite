/* Product POP page: LinkedIn links (from data.js) and the mobile menu. */
(() => {
  "use strict";
  const url = (window.SITE && window.SITE.productPop && window.SITE.productPop.linkedin) || "";
  document.querySelectorAll("[data-pop-linkedin]").forEach((a) => {
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    else a.querySelector("span").textContent = "LinkedIn page coming soon";
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const btn = document.getElementById("menuBtn"), links = document.getElementById("navLinks");
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
})();
