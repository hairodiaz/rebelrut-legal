// Shows one language at a time. Without JavaScript both are shown, one after the other.
(function () {
  var links = document.querySelectorAll(".languages a");
  function show() {
    var hash = location.hash.slice(1);
    var chosen = /^en(-|$)/.test(hash) ? "en" : /^es(-|$)/.test(hash) ? "es" : null;
    if (chosen === null) {
      // "#contenido" (skip link, back to top) keeps the language already shown.
      if (document.body.dataset.lang) return;
      chosen = (navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en";
    }
    document.body.dataset.lang = chosen;
    document.documentElement.lang = chosen;
    ["es", "en"].forEach(function (code) { document.getElementById(code).hidden = code !== chosen; });
    links.forEach(function (link) { link.setAttribute("aria-current", String(link.dataset.lang === chosen)); });
  }
  window.addEventListener("hashchange", show);
  show();
})();
