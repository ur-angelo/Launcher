(function () {
  "use strict";
  var cfg = (window.SITE_CONFIG || {}).donate || {};
  var modal = document.getElementById("donate-modal");
  var list = document.getElementById("donate-wallets");
  if (!modal || !list) return;

  var lastFocus = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var t = document.createElement("textarea");
      t.value = text;
      t.setAttribute("readonly", "");
      t.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      t.remove();
    });
  }

  function buildCard(w) {
    var card = el("div", "wallet");
    if (w.accent) card.style.setProperty("--accent", w.accent);

    var head = el("div", "wallet-head");
    var icon = el("img"); icon.src = w.icon; icon.alt = "";
    var titles = el("div");
    titles.appendChild(el("div", "wallet-name", w.name));
    if (w.note) titles.appendChild(el("div", "wallet-note", w.note));
    head.appendChild(icon); head.appendChild(titles);

    var qr = el("div", "wallet-qr");
    var qimg = el("img"); qimg.src = w.qr; qimg.alt = "QR code for " + w.name; qr.appendChild(qimg);
    var hint = el("div", "wallet-hint", w.hint || "");

    var label = el("div", "wallet-label", "Address");
    var addr = el("div", "wallet-address", w.address);

    var btn = el("button", "button-text copy-btn", "Copy");
    btn.type = "button";
    btn.addEventListener("click", function () {
      copyText(w.address).then(function () {
        btn.textContent = "Copied!"; btn.classList.add("done");
        setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1600);
      }, function () {
        var r = document.createRange(); r.selectNodeContents(addr);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        btn.textContent = "Press Ctrl+C";
        setTimeout(function () { btn.textContent = "Copy"; }, 1800);
      });
    });

    [head, qr, hint, label, addr, btn].forEach(function (n) { card.appendChild(n); });
    return card;
  }

  (cfg.wallets || []).forEach(function (w) { list.appendChild(buildCard(w)); });

  function openModal() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var close = modal.querySelector("[data-close]");
    if (close) close.focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('[data-modal="donate"]').forEach(function (b) {
    b.addEventListener("click", openModal);
  });
  modal.querySelectorAll("[data-close]").forEach(function (b) {
    b.addEventListener("click", closeModal);
  });
  modal.addEventListener("mousedown", function (e) { if (e.target === modal) closeModal(); });

  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key === "Tab") {
      var f = modal.querySelectorAll("button");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
