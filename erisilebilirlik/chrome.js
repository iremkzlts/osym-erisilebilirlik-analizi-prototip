/* Ortak üst menü (WAI-ARIA disclosure), arama paneli, uygulamalar, yukarı çık.
   WCAG 2.1.1, 1.4.13, 2.4.11 */
(function () {
  "use strict";

  function kapatDisclosure(btn, panel, odak) {
    if (!btn || !panel) return;
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    if (odak) btn.focus();
  }

  function acDisclosure(btn, panel) {
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
  }

  /* Açılır menüler: KURUMSAL / E-İŞLEMLER / SINAVLAR */
  var disclosurelar = Array.prototype.slice.call(document.querySelectorAll("[data-disclosure]"));
  var hoverZaman = {};

  disclosurelar.forEach(function (wrap, idx) {
    var btn = wrap.querySelector("[data-disclosure-btn]");
    var panel = wrap.querySelector("[data-disclosure-panel]");
    if (!btn || !panel) return;

    function digerleriniKapat() {
      disclosurelar.forEach(function (diger) {
        if (diger === wrap) return;
        var b = diger.querySelector("[data-disclosure-btn]");
        var p = diger.querySelector("[data-disclosure-panel]");
        kapatDisclosure(b, p, false);
      });
    }

    btn.addEventListener("click", function () {
      var acik = panel.hidden;
      digerleriniKapat();
      if (acik) acDisclosure(btn, panel);
      else kapatDisclosure(btn, panel, false);
    });

    btn.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        btn.click();
      } else if (e.key === "Escape") {
        kapatDisclosure(btn, panel, true);
      }
    });

    panel.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        kapatDisclosure(btn, panel, true);
      }
    });

    /* WCAG 1.4.13: fareyle açılır; alt menüye geçerken kapanmaz (gecikme). */
    wrap.addEventListener("mouseenter", function () {
      if (window.matchMedia && window.matchMedia("(max-width: 1024px)").matches) return;
      if (hoverZaman[idx]) window.clearTimeout(hoverZaman[idx]);
      digerleriniKapat();
      acDisclosure(btn, panel);
    });
    wrap.addEventListener("mouseleave", function () {
      if (window.matchMedia && window.matchMedia("(max-width: 1024px)").matches) return;
      hoverZaman[idx] = window.setTimeout(function () {
        kapatDisclosure(btn, panel, false);
      }, 320);
    });
  });

  document.addEventListener("click", function (e) {
    disclosurelar.forEach(function (wrap) {
      if (wrap.contains(e.target)) return;
      var b = wrap.querySelector("[data-disclosure-btn]");
      var p = wrap.querySelector("[data-disclosure-panel]");
      kapatDisclosure(b, p, false);
    });
  });

  document.addEventListener("focusin", function (e) {
    disclosurelar.forEach(function (wrap) {
      if (wrap.contains(e.target)) return;
      var b = wrap.querySelector("[data-disclosure-btn]");
      var p = wrap.querySelector("[data-disclosure-panel]");
      if (p && !p.hidden) kapatDisclosure(b, p, false);
    });
  });

  /* Hamburger ≤1024px */
  var menuBtn = document.getElementById("menu-btn");
  var menu = document.getElementById("ana-menu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var acik = menu.classList.toggle("acik");
      menuBtn.setAttribute("aria-expanded", acik ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !menu.classList.contains("acik")) return;
      var panel = document.getElementById("erisim-panel");
      if (panel && !panel.hidden) return;
      menu.classList.remove("acik");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    });
  }

  /* Dil: TR/EN (i18n.js); العربية prototipte yok */
  var dilBtn = document.getElementById("dil-btn");
  var dilListe = document.getElementById("dil-listesi");
  var dilDurum = document.getElementById("dil-durum");
  function dilKapat(odak) {
    if (!dilListe || dilListe.hidden) return;
    dilListe.hidden = true;
    if (dilBtn) dilBtn.setAttribute("aria-expanded", "false");
    if (odak && dilBtn) dilBtn.focus();
  }
  if (dilBtn && dilListe) {
    dilBtn.addEventListener("click", function () {
      var acik = dilListe.hidden;
      dilListe.hidden = !acik;
      dilBtn.setAttribute("aria-expanded", acik ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!dilBtn.contains(e.target) && !dilListe.contains(e.target)) dilKapat(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") dilKapat(true);
    });
  }

  /* Arama paneli */
  var araBtn = document.getElementById("ara-btn");
  var araPanel = document.getElementById("ara-panel");
  if (araBtn && araPanel) {
    araBtn.addEventListener("click", function () {
      var acik = araPanel.hidden;
      araPanel.hidden = !acik;
      araBtn.setAttribute("aria-expanded", acik ? "true" : "false");
      if (acik) {
        var input = document.getElementById("arama");
        if (input) input.focus();
      }
    });
  }
  var aramaForm = document.getElementById("arama-form");
  if (aramaForm) {
    aramaForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var kutu = document.getElementById("arama-durum");
      if (!kutu) return;
      kutu.hidden = false;
      var en = document.documentElement.lang === "en";
      kutu.textContent = en
        ? "Search does not return results in this prototype. Use Announcements and Exam Calendar."
        : "Arama bu prototipte sonuç üretmez. Duyurular ve sınav takvimi sayfalarını kullanın.";
      kutu.focus();
    });
  }

  /* Uygulamalar ızgara */
  var appBtn = document.getElementById("uygulama-btn");
  var appPanel = document.getElementById("uygulama-panel");
  if (appBtn && appPanel) {
    appBtn.addEventListener("click", function () {
      var acik = appPanel.hidden;
      appPanel.hidden = !acik;
      appBtn.setAttribute("aria-expanded", acik ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!appBtn.contains(e.target) && !appPanel.contains(e.target)) {
        appPanel.hidden = true;
        appBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* WCAG 2.4.11: Sayfanın başına dön — dar ekranda erişim düğmesini örtmesin */
  var yukari = document.createElement("a");
  yukari.href = "#sayfa";
  yukari.className = "yukari-btn";
  yukari.id = "yukari-btn";
  yukari.textContent = "↑";
  yukari.setAttribute("aria-label", "Sayfanın başına dön");
  yukari.hidden = true;
  document.body.appendChild(yukari);
  function yukariGoster() {
    /* hidden kullan: opacity:0 WAVE “Very low contrast” üretiyordu */
    yukari.hidden = window.scrollY <= 400;
  }
  window.addEventListener("scroll", yukariGoster, { passive: true });
  yukariGoster();

  /* ceviri-en → i18n → asistan → tid — her sayfada */
  (function ekYukle() {
    var me = document.querySelector('script[src*="chrome.js"]');
    if (!me || !me.src) return;
    function yukle(ad, sonra) {
      var el = document.createElement("script");
      el.src = me.src.replace(/chrome\.js(\?.*)?$/, ad);
      el.defer = true;
      if (sonra) el.onload = sonra;
      document.body.appendChild(el);
      return el;
    }
    function tidYukle() {
      var cssHref = me.src.replace(/chrome\.js(\?.*)?$/, "tid.css");
      if (!document.querySelector('link[href*="tid.css"]')) {
        var link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = cssHref;
        document.head.appendChild(link);
      }
      if (!document.querySelector('script[src*="tid.js"]')) {
        yukle("tid.js");
      }
    }
    /* CSS’i erken bağla (200); JS asistan sonrası */
    (function tidCssErken() {
      var cssHref = me.src.replace(/chrome\.js(\?.*)?$/, "tid.css");
      if (document.querySelector('link[href*="tid.css"]')) return;
      var link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = cssHref;
      document.head.appendChild(link);
    })();
    yukle("ceviri-en.js", function () {
      yukle("i18n.js", function () {
        yukle("asistan.js", tidYukle);
      });
    });
  })();
})();
