(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};

  function startDownload(file) {
    if (!file) return;
    var a = document.createElement("a");
    a.href = file;
    a.download = "";
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function openLink(url) {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  document.querySelectorAll("[data-download]").forEach(function (btn) {
    btn.addEventListener("click", function () { startDownload(cfg.downloadFile); });
  });

  document.querySelectorAll("[data-link]").forEach(function (btn) {
    var url = (cfg.links || {})[btn.getAttribute("data-link")];
    if (!url) btn.setAttribute("aria-disabled", "true");
    btn.addEventListener("click", function () { openLink(url); });
  });
})();
