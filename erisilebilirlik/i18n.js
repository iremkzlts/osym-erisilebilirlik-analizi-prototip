/* TR/EN dil anahtarı — sayfa chrome + data-i18n; asistan/erişim CustomEvent dinler */
(function () {
  "use strict";
  var LS = "osymDil";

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

  var sozluk = {
    tr: {
      "skip": "Ana içeriğe geç",
      "menu": "Menü",
      "nav.kurumsal": "KURUMSAL",
      "nav.eislem": "E-İŞLEMLER",
      "nav.sinavlar": "SINAVLAR",
      "nav.duyurular": "DUYURULAR",
      "nav.iletisim": "İLETİŞİM",
      "nav.takvim": "Sınav Takvimi",
      "nav.ais": "Aday İşlemleri (AİS)",
      "arama": "Arama",
      "arama.label": "Sitede ara",
      "arama.btn": "Ara",
      "arama.durum": "Arama bu prototipte sonuç üretmez. Duyurular ve sınav takvimi sayfalarını kullanın.",
      "yukari": "Sayfanın başına dön",
      "dil": "Dil: ",
      "proto.etiket": "Prototip",
      "footer.proto": "Bu sayfa ders projesi için hazırlanmış bir prototiptir, resmî ÖSYM sitesi değildir."
    },
    en: {
      "skip": "Skip to main content",
      "menu": "Menu",
      "nav.kurumsal": "ABOUT",
      "nav.eislem": "E-SERVICES",
      "nav.sinavlar": "EXAMS",
      "nav.duyurular": "ANNOUNCEMENTS",
      "nav.iletisim": "CONTACT",
      "nav.takvim": "Exam Calendar",
      "nav.ais": "Candidate Services (AIS)",
      "arama": "Search",
      "arama.label": "Search the site",
      "arama.btn": "Search",
      "arama.durum": "Search does not return results in this prototype. Use Announcements and Exam Calendar.",
      "yukari": "Back to top",
      "dil": "Language: ",
      "proto.etiket": "Prototype",
      "footer.proto": "This page is a course prototype, not the official ÖSYM website."
    }
  };

  /* Nav link metinleri (href → EN) */
  var linkEn = {
    "duyurular/": "ANNOUNCEMENTS",
    "iletisim/": "CONTACT",
    "sinav-takvimi/": "Exam Calendar",
    "ais/": "Candidate Services (AIS)",
    "anasayfa/": "Home",
    "kapsam-disi/?sayfa=Hakkımızda": "About us",
    "kapsam-disi/?sayfa=Mevzuat": "Legislation",
    "kapsam-disi/?sayfa=Görevli İşlemleri": "Staff Services (GIS)",
    "kapsam-disi/?sayfa=Ödeme İşlemleri": "Payments",
    "kapsam-disi/?sayfa=Sonuç Açıklama": "Results",
    "kapsam-disi/?sayfa=Eşdeğerlikler": "Equivalences",
    "kapsam-disi/?sayfa=Dilekçe Hakkında": "About petitions",
    "kapsam-disi/?sayfa=Şifremi Unuttum": "Forgot password",
    "kapsam-disi/?sayfa=Sonuç Belgesi Doğrulama": "Verify result document",
    "kapsam-disi/?sayfa=Yasaklı ve İzinli Belgeler": "Allowed / prohibited items"
  };
  var linkTr = {
    "duyurular/": "DUYURULAR",
    "iletisim/": "İLETİŞİM",
    "sinav-takvimi/": "Sınav Takvimi",
    "ais/": "Aday İşlemleri (AİS)",
    "anasayfa/": "Ana sayfa",
    "kapsam-disi/?sayfa=Hakkımızda": "Hakkımızda",
    "kapsam-disi/?sayfa=Mevzuat": "Mevzuat",
    "kapsam-disi/?sayfa=Görevli İşlemleri": "Görevli İşlemleri (GİS)",
    "kapsam-disi/?sayfa=Ödeme İşlemleri": "Ödeme İşlemleri",
    "kapsam-disi/?sayfa=Sonuç Açıklama": "Sonuç Açıklama",
    "kapsam-disi/?sayfa=Eşdeğerlikler": "Eşdeğerlikler",
    "kapsam-disi/?sayfa=Dilekçe Hakkında": "Dilekçe Hakkında",
    "kapsam-disi/?sayfa=Şifremi Unuttum": "Şifremi Unuttum",
    "kapsam-disi/?sayfa=Sonuç Belgesi Doğrulama": "Sonuç Belgesi Doğrulama",
    "kapsam-disi/?sayfa=Yasaklı ve İzinli Belgeler": "Yasaklı ve İzinli Belgeler"
  };

  function hrefAnahtar(href) {
    if (!href) return "";
    try {
      var u = href.replace(/^\.\.\//, "").replace(/^\.\//, "");
      return u;
    } catch (e) {
      return href;
    }
  }

  function uygulaDil(dil) {
    dil = dil === "en" ? "en" : "tr";
    yaz(dil);
    document.documentElement.lang = dil;
    document.documentElement.setAttribute("data-dil", dil);
    var S = sozluk[dil];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (S[k] != null) el.textContent = S[k];
    });

    var skip = document.querySelector("a.skip");
    if (skip) skip.textContent = S.skip;
    var menuBtn = document.getElementById("menu-btn");
    if (menuBtn) menuBtn.textContent = S.menu;
    var dilBtn = document.getElementById("dil-btn");
    if (dilBtn) {
      dilBtn.innerHTML = '<span class="sr-only">' + S.dil + "</span>" + (dil === "en" ? "English" : "Türkçe");
    }
    document.querySelectorAll(".dil-sec").forEach(function (b) {
      var d = b.getAttribute("data-dil");
      if (d === dil) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
    var araBtn = document.getElementById("ara-btn");
    if (araBtn) araBtn.setAttribute("aria-label", S.arama);
    var araLab = document.querySelector('label[for="arama"]');
    if (araLab) araLab.textContent = S["arama.label"];
    var araSubmit = document.querySelector("#arama-form button[type='submit']");
    if (araSubmit) araSubmit.textContent = S["arama.btn"];
    var yukari = document.getElementById("yukari-btn");
    if (yukari) yukari.setAttribute("aria-label", S.yukari);
    document.querySelectorAll(".prototip-etiket").forEach(function (el) {
      el.textContent = S["proto.etiket"];
    });
    document.querySelectorAll(".footer-uyari").forEach(function (el) {
      el.textContent = S["footer.proto"];
    });

    /* Disclosure düğme etiketleri */
    var btnK = document.getElementById("btn-kurumsal");
    var btnE = document.getElementById("btn-eislem");
    var btnS = document.getElementById("btn-sinav");
    if (btnK) btnK.innerHTML = S["nav.kurumsal"] + ' <span aria-hidden="true">▾</span>';
    if (btnE) btnE.innerHTML = S["nav.eislem"] + ' <span aria-hidden="true">▾</span>';
    if (btnS) btnS.innerHTML = S["nav.sinavlar"] + ' <span aria-hidden="true">▾</span>';

    var map = dil === "en" ? linkEn : linkTr;
    document.querySelectorAll(".ana-nav a, .ust-serit a, .logo").forEach(function (a) {
      var key = hrefAnahtar(a.getAttribute("href") || "");
      Object.keys(map).forEach(function (k) {
        if (key === k || key.indexOf(k) !== -1) {
          /* logo img koru */
          if (a.classList.contains("logo")) return;
          if (a.querySelector("img")) return;
          a.textContent = map[k];
        }
      });
    });
    /* Ana menü düz linkler */
    document.querySelectorAll(".ana-nav > ul > li > a").forEach(function (a) {
      var h = hrefAnahtar(a.getAttribute("href") || "");
      if (h.indexOf("duyurular") !== -1) a.textContent = S["nav.duyurular"];
      if (h.indexOf("iletisim") !== -1) a.textContent = S["nav.iletisim"];
    });

    /* Prototip şeritleri */
    document.querySelectorAll(".prototip p, .prototip .wrap").forEach(function (p) {
      if (!p.dataset.i18nTr) p.dataset.i18nTr = p.textContent;
      if (dil === "en") {
        p.textContent = "This is a Digital Accessibility course prototype page (not official ÖSYM). Navigation and the live assistant support English.";
      } else {
        p.textContent = p.dataset.i18nTr;
      }
    });

    try {
      window.dispatchEvent(new CustomEvent("osym-dil", { detail: { dil: dil } }));
    } catch (e) { /* */ }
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
        var durum = document.getElementById("dil-durum");
        if (durum) durum.textContent = d === "en" ? "Language: English" : "Dil: Türkçe";
      });
    });
    uygulaDil(oku());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bagla);
  } else {
    bagla();
  }
})();
