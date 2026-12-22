/* Behaviour for the portfolio. Settings live in config.js. */
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }

  /* Fill in links and the footer year */
  $("year").textContent = new Date().getFullYear();
  $("email-link").href = "mailto:" + CONFIG.email;
  $("email-link").textContent = CONFIG.email;
  var whatsappLink = CONFIG.whatsapp + "?text=" + encodeURIComponent(CONFIG.whatsappMessage);
  $("wa-link").href = whatsappLink;
  $("hero-cta").href = whatsappLink;

  /* Email button: opens the mail app and also copies the address, in case no mail app is set up */
  $("email-link").addEventListener("click", function () {
    var btn = this;
    try {
      navigator.clipboard.writeText(CONFIG.email).then(function () {
        btn.textContent = "Email copied";
        setTimeout(function () { btn.textContent = CONFIG.email; }, 2000);
      }, function () {});
    } catch (e) {}
  });
  $("kofi").href = CONFIG.kofi;

  /* Analytics (Umami), only when an ID is set */
  if (CONFIG.umamiId) {
    var tag = document.createElement("script");
    tag.defer = true;
    tag.src = "https://cloud.umami.is/script.js";
    tag.setAttribute("data-website-id", CONFIG.umamiId);
    document.head.appendChild(tag);
  }

  /* Light and dark switch */
  var root = document.documentElement;
  var switchBtn = $("theme");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.getAttribute("data-theme") || (darkQuery.matches ? "dark" : "light");
  }
  function syncSwitch() {
    switchBtn.setAttribute("aria-checked", String(currentTheme() === "dark"));
  }

  switchBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncSwitch();
  });
  if (darkQuery.addEventListener) darkQuery.addEventListener("change", syncSwitch);
  syncSwitch();
})();