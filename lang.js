// Language switcher: Indonesian (default, written in the HTML) <-> English.
// Translatable elements carry their English HTML in `data-en`; translatable
// attributes use `data-en-alt` / `data-en-aria-label`. The original Indonesian
// content is remembered the first time the page is switched.
(function () {
  var KEY = "lang";
  var ATTRS = ["alt", "aria-label"];
  var buttons = document.querySelectorAll(".lang button[data-lang]");

  function setContent(el, value) {
    if (el.tagName === "TITLE") el.textContent = value;
    else el.innerHTML = value;
  }

  function apply(lang) {
    var en = lang === "en";
    document.documentElement.lang = en ? "en" : "id";

    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.hasAttribute("data-id")) {
        el.setAttribute("data-id", el.tagName === "TITLE" ? el.textContent : el.innerHTML);
      }
      setContent(el, en ? el.getAttribute("data-en") : el.getAttribute("data-id"));
    });

    ATTRS.forEach(function (attr) {
      document.querySelectorAll("[data-en-" + attr + "]").forEach(function (el) {
        var store = "data-id-" + attr;
        if (!el.hasAttribute(store)) el.setAttribute(store, el.getAttribute(attr) || "");
        el.setAttribute(attr, en ? el.getAttribute("data-en-" + attr) : el.getAttribute(store));
      });
    });

    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  var saved = "id";
  try { saved = localStorage.getItem(KEY) || "id"; } catch (e) {}
  if (saved === "en") apply("en");

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      apply(lang);
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    });
  });

  // Set favicon inisial "R" secara otomatis di semua halaman
  var faviconHref =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%237d8eff'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial,sans-serif' font-size='36' font-weight='800' fill='%2314183a'%3ER%3C/text%3E%3C/svg%3E";
  var iconLink = document.querySelector("link[rel~='icon']");
  if (!iconLink) {
    iconLink = document.createElement("link");
    iconLink.rel = "icon";
    document.head.appendChild(iconLink);
  }
  iconLink.type = "image/svg+xml";
  iconLink.href = faviconHref;
})();
