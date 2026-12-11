/* TR/EN — ceviri-en.js sözlüğü + MutationObserver; TR’ye dönüşte reload */
(function () {
  "use strict";
  var LS = "osymDil";
  var gozlemci = null;
  var ceviriyor = false;

  function oku() {
    try {
      var v = (localStorage.getItem(LS) || "tr").toLowerCase();
      return v === "en" ? "en" : "tr";
    } catch (e) {
      return "tr";
    }
  }
  function yaz(d) {
    try { localStorage.setItem(LS, d); } catch (e) { /* */ }
  }

  function dilBtnGuncelle(dil) {
    var dilBtn = document.getElementById("dil-btn");
    if (dilBtn) {
      dilBtn.innerHTML = '<span class="sr-only">' + (dil === "en" ? "Language: " : "Dil: ") + "</span>" +
        (dil === "en" ? "English" : "Türkçe");
    }
    document.querySelectorAll(".dil-sec").forEach(function (b) {
      var d = b.getAttribute("data-dil");
      if (d === dil) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
      /* «Türkçe» metni asla çevrilmesin */
      if (d === "tr") {
        b.textContent = "Türkçe";
        b.setAttribute("data-no-i18n", "1");
      }
    });
  }

  function gozlemDurdur() {
    if (gozlemci) {
      try { gozlemci.disconnect(); } catch (e) { /* */ }
      gozlemci = null;
    }
  }

  function gozlemBaslat() {
    gozlemDurdur();
    if (!window.MutationObserver || !window.osymCeviriEn) return;
    gozlemci = new MutationObserver(function (list) {
      if (ceviriyor || oku() !== "en") return;
      ceviriyor = true;
      try {
        list.forEach(function (m) {
          if (m.type === "childList") {
            m.addedNodes.forEach(function (n) {
              if (n.nodeType === 1) window.osymCeviriEn.cevirAgac(n);
              else if (n.nodeType === 3 && n.parentElement) {
                var s = window.osymCeviriEn.cevirMetin(n.nodeValue);
                if (s !== n.nodeValue) n.nodeValue = s;
              }
            });
          } else if (m.type === "characterData" && m.target && m.target.nodeType === 3) {
            var t = window.osymCeviriEn.cevirMetin(m.target.nodeValue);
            if (t !== m.target.nodeValue) m.target.nodeValue = t;
          } else if (m.type === "attributes" && m.target && m.target.nodeType === 1) {
            window.osymCeviriEn.cevirAgac(m.target);
          }
        });
      } finally {
        ceviriyor = false;
      }
    });
    gozlemci.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["aria-label", "placeholder", "title", "alt"]
    });
  }

  function uygulaDil(dil, opts) {
    dil = dil === "en" ? "en" : "tr";
    var onceki = oku();
    yaz(dil);
    opts = opts || {};

    /* TR’ye dönüş: sayfayı yeniden yükle (orijinal TR metinler) */
    if (dil === "tr" && onceki === "en" && !opts.ilkYukleme) {
      location.reload();
      return;
    }

    document.documentElement.lang = dil;
    document.documentElement.setAttribute("data-dil", dil);
    dilBtnGuncelle(dil);

    try {
      window.dispatchEvent(new CustomEvent("osym-dil", { detail: { dil: dil } }));
    } catch (e) { /* */ }

    if (dil === "en" && window.osymCeviriEn) {
      ceviriyor = true;
      try {
        window.osymCeviriEn.cevirAgac(document.body);
        document.title = window.osymCeviriEn.cevirMetin(document.title);
        dilBtnGuncelle("en");
      } finally {
        ceviriyor = false;
      }
      gozlemBaslat();
    } else {
      gozlemDurdur();
    }

    var durum = document.getElementById("dil-durum");
    if (durum && !opts.sessiz) {
      durum.textContent = dil === "en" ? "Language: English" : "Dil: Türkçe";
    }
  }

  window.osymDil = { oku: oku, uygula: uygulaDil };

  function bagla() {
    document.querySelectorAll(".dil-sec").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var d = btn.getAttribute("data-dil") || "tr";
        uygulaDil(d);
        var liste = document.getElementById("dil-listesi");
        var dilBtn = document.getElementById("dil-btn");
        if (liste) liste.hidden = true;
        if (dilBtn) {
          dilBtn.setAttribute("aria-expanded", "false");
          dilBtn.focus();
        }
      });
    });
    /* İlk yükleme: kayıtlı dil */
    uygulaDil(oku(), { ilkYukleme: true, sessiz: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bagla);
  } else {
    bagla();
  }
})();
