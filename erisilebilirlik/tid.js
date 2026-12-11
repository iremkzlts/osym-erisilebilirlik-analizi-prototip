/* TİD köşesi — kaldırılabilir; window.osymTid API (asistan entegrasyonu) */
(function () {
  "use strict";
  if (document.getElementById("tid-kose-ac")) return;

  function dil() {
    try {
      return (localStorage.getItem("osymDil") || "tr").toLowerCase() === "en" ? "en" : "tr";
    } catch (e) {
      return "tr";
    }
  }
  function L(tr, en) {
    return dil() === "en" ? en : tr;
  }
  function hareketAzalt() {
    try {
      return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {
      return false;
    }
  }

  /* Basit işaret dili figürü (SVG animasyon; reduced-motion’da dondurulur) */
  var figurHtml =
    '<svg class="tid-figur" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
    "TİD interpreter illustration" +
    '">' +
    '<rect width="320" height="200" fill="#e8eaf4"/>' +
    '<circle cx="160" cy="58" r="28" fill="#1A1A4E"/>' +
    '<path d="M110 180c10-40 30-58 50-58s40 18 50 58" fill="#1A1A4E"/>' +
    '<g id="tid-kol-sol">' +
    '<animateTransform attributeName="transform" type="rotate" values="-18 130 110;12 130 110;-18 130 110" dur="1.6s" repeatCount="indefinite"/>' +
    '<path d="M130 110c-35 5-48 28-42 48" fill="none" stroke="#F7A600" stroke-width="14" stroke-linecap="round"/>' +
    "</g>" +
    '<g id="tid-kol-sag">' +
    '<animateTransform attributeName="transform" type="rotate" values="16 190 110;-10 190 110;16 190 110" dur="1.6s" repeatCount="indefinite"/>' +
    '<path d="M190 110c35 8 46 30 38 50" fill="none" stroke="#F7A600" stroke-width="14" stroke-linecap="round"/>' +
    "</g>" +
    '<text x="160" y="28" text-anchor="middle" fill="#1A1A4E" font-size="14" font-family="Segoe UI, Arial" font-weight="700">TİD</text>' +
    "</svg>";

  var gorusmeCumleleri = [
    ["Merhaba, size nasıl yardımcı olabilirim?", "Hello, how can I help you?"],
    ["YKS başvurusu için AİS sayfasını kullanabilirsiniz.", "You can use the AIS page for YKS applications."],
    ["Sınav tarihleri Sınav Takvimi sayfasındadır.", "Exam dates are on the Exam Calendar page."],
    ["Bu bir prototiptir; gerçek görüşme yapılmaz.", "This is a prototype; no real call takes place."]
  ];

  var koseAc = document.createElement("button");
  koseAc.type = "button";
  koseAc.id = "tid-kose-ac";
  koseAc.className = "tid-kose-ac";
  koseAc.setAttribute("aria-expanded", "false");
  koseAc.setAttribute("aria-controls", "tid-kose");
  koseAc.innerHTML =
    '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path fill="currentColor" d="M7.5 3.5a1.5 1.5 0 0 1 1.5 1.5v6h1V4a1.5 1.5 0 0 1 3 0v7h1V5.5a1.5 1.5 0 0 1 3 0V14h1V8.5a1.5 1.5 0 0 1 3 0V16a5 5 0 0 1-5 5H11a6 6 0 0 1-6-6V5a1.5 1.5 0 0 1 2.5-1.5z"/>' +
    "</svg>" +
    '<span class="tid-kose-ac-yazi">İşaret dili</span>';

  var kose = document.createElement("div");
  kose.id = "tid-kose";
  kose.className = "tid-kose";
  kose.hidden = true;
  kose.setAttribute("role", "dialog");
  kose.setAttribute("aria-modal", "false");
  kose.setAttribute("aria-labelledby", "tid-kose-baslik");
  kose.innerHTML =
    '<div class="tid-kose-ust">' +
    '<h2 id="tid-kose-baslik" tabindex="-1">İşaret dili</h2>' +
    '<button type="button" class="tid-kose-kapat" id="tid-kose-kapat" aria-label="Kapat">×</button>' +
    "</div>" +
    '<div class="tid-kose-video">' +
    figurHtml +
    '<span class="tid-kose-canli" id="tid-kose-canli">CANLI</span>' +
    "</div>" +
    '<p class="tid-kose-altyazi" id="tid-kose-altyazi" role="status"></p>' +
    '<p class="tid-kose-not" id="tid-kose-not">Prototip: kamera açılmaz.</p>' +
    '<button type="button" class="tid-kose-baglan" id="tid-kose-baglan">Bağlan</button>';

  var wrap = document.createElement("div");
  wrap.className = "tid-kose-kok";
  wrap.appendChild(koseAc);
  wrap.appendChild(kose);
  document.body.appendChild(wrap);

  var altyazi = document.getElementById("tid-kose-altyazi");
  var canli = document.getElementById("tid-kose-canli");
  var notEl = document.getElementById("tid-kose-not");
  var baglanBtn = document.getElementById("tid-kose-baglan");
  var kapatBtn = document.getElementById("tid-kose-kapat");
  var baslik = document.getElementById("tid-kose-baslik");
  var koseTimer = null;
  var koseIdx = 0;

  function figurDondur(svgKok) {
    if (!svgKok || !hareketAzalt()) return;
    try {
      if (typeof svgKok.pauseAnimations === "function") svgKok.pauseAnimations();
    } catch (e) { /* */ }
    svgKok.querySelectorAll("animateTransform, animate").forEach(function (a) {
      try { a.setAttribute("repeatCount", "0"); } catch (e2) { /* */ }
    });
  }

  function koseAltyaziDurdur() {
    if (koseTimer) {
      clearInterval(koseTimer);
      koseTimer = null;
    }
  }

  function koseAltyaziBaslat() {
    koseAltyaziDurdur();
    function yaz() {
      var c = gorusmeCumleleri[koseIdx % gorusmeCumleleri.length];
      altyazi.textContent = dil() === "en" ? c[1] : c[0];
      koseIdx += 1;
    }
    yaz();
    if (hareketAzalt()) {
      figurDondur(kose.querySelector("svg.tid-figur"));
      return;
    }
    koseTimer = setInterval(yaz, 3800);
  }

  function uiDil() {
    var en = dil() === "en";
    koseAc.querySelector(".tid-kose-ac-yazi").textContent = en ? "Sign language" : "İşaret dili";
    koseAc.setAttribute("aria-label", en ? "Open sign language support" : "İşaret dili desteğini aç");
    baslik.textContent = en ? "Sign language" : "İşaret dili";
    kapatBtn.setAttribute("aria-label", en ? "Close" : "Kapat");
    canli.textContent = en ? "LIVE" : "CANLI";
    notEl.textContent = en ? "Prototype: camera is not opened." : "Prototip: kamera açılmaz.";
    baglanBtn.textContent = en ? "Connect" : "Bağlan";
    if (!kose.hidden) koseAltyaziBaslat();
  }

  function koseAcFn() {
    kose.hidden = false;
    koseAc.setAttribute("aria-expanded", "true");
    uiDil();
    koseAltyaziBaslat();
    figurDondur(kose.querySelector("svg.tid-figur"));
    baslik.focus();
  }
  function koseKapatFn() {
    koseAltyaziDurdur();
    kose.hidden = true;
    koseAc.setAttribute("aria-expanded", "false");
    koseAc.focus();
  }

  koseAc.addEventListener("click", function () {
    if (kose.hidden) koseAcFn();
    else koseKapatFn();
  });
  kapatBtn.addEventListener("click", koseKapatFn);
  baglanBtn.addEventListener("click", function () {
    /* Asistan TİD diyaloğunu aç */
    if (typeof window.osymTidAc === "function") {
      koseKapatFn();
      window.osymTidAc();
    } else {
      altyazi.textContent = L(
        "Canlı destek asistanındaki TİD düğmesini kullanın.",
        "Use the TİD button in the live support assistant."
      );
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !kose.hidden) {
      e.preventDefault();
      koseKapatFn();
    }
  });

  window.addEventListener("osym-dil", uiDil);
  window.addEventListener("osym-erisim-profil", function (ev) {
    var p = ev.detail && ev.detail.profiller;
    if (p && p.isitme) koseAcFn();
  });
  try {
    var er = JSON.parse(localStorage.getItem("osym-erisim") || "{}");
    if (er && er.profiller && er.profiller.isitme) {
      /* Açılışta otomatik açma — kullanıcıyı şaşırtmasın; yalnızca vurgulu köşe */
      koseAc.classList.add("asistan-tid--vurgulu");
    }
  } catch (e) { /* */ }

  uiDil();
  figurDondur(kose.querySelector("svg.tid-figur"));

  window.osymTid = {
    figurHtml: figurHtml,
    gorusmeCumleleri: gorusmeCumleleri,
    hareketAzalt: hareketAzalt,
    acKose: koseAcFn,
    kapatKose: koseKapatFn,
    uiDil: uiDil
  };
})();
