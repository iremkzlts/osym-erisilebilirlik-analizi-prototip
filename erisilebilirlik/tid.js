/* Türk İşaret Dili (TİD) köşesi — televizyondaki gibi köşede tercüman penceresi.
   Temsili animasyondur; gerçek TİD işaretleri değildir. Bu dosya ve tid.css
   kaldırılırsa site canlı destekli hâliyle çalışmaya devam eder. */
(function () {
  "use strict";
  var LS_ACIK = "osymTidKose";

  function dil() {
    try { return (localStorage.getItem("osymDil") || "tr").toLowerCase() === "en" ? "en" : "tr"; }
    catch (e) { return "tr"; }
  }
  function L(tr, en) { return dil() === "en" ? en : tr; }

  /* ——— Sayfaya göre senaryo cümleleri ——— */
  var SENARYO = {
    anasayfa: [
      ["Merhaba! Ben işaret dili tercümanınızım.", "Hello! I am your sign language interpreter."],
      ["ÖSYM ana sayfasındasınız.", "You are on the ÖSYM home page."],
      ["Yukarıdaki menüden sınavlara ve duyurulara ulaşabilirsiniz.", "Use the menu above to reach exams and announcements."],
      ["Sınav tarihleri için Sınav Takvimi düğmesini kullanın.", "Use the Exam Calendar button for exam dates."],
      ["Sorunuz varsa benimle görüntülü görüşebilirsiniz.", "If you have a question, you can video call me."]
    ],
    duyurular: [
      ["Merhaba! Bu sayfada ÖSYM duyuruları var.", "Hello! This page lists ÖSYM announcements."],
      ["Yıl seçerek duyuruları süzebilirsiniz.", "Choose a year to filter the announcements."],
      ["Arama kutusuna bir kelime yazabilirsiniz.", "You can type a word in the search box."],
      ["Duyurunun başlığına basınca ayrıntılar açılır.", "Select a title to open the details."]
    ],
    "sinav-takvimi": [
      ["Merhaba! Bu sayfa sınav takvimidir.", "Hello! This is the exam calendar."],
      ["Her sınavın başvuru ve sınav tarihi yazıyor.", "Each exam shows its application and exam dates."],
      ["Sınav türünü seçerek listeyi daraltabilirsiniz.", "Choose an exam type to narrow the list."]
    ],
    iletisim: [
      ["Merhaba! Bu sayfa iletişim bilgileridir.", "Hello! These are the contact details."],
      ["Telefon, adres ve CİMER bağlantısı burada.", "Phone, address and the CİMER link are here."],
      ["İşitme engelliyseniz görüntülü görüşmeyi seçebilirsiniz.", "If you are deaf, you can choose a video call."]
    ],
    ais: [
      ["Merhaba! Burası Aday İşlemleri Sistemi.", "Hello! This is the Candidate Services System."],
      ["Başvuru ve belge işlemlerinizi buradan yaparsınız.", "You manage applications and documents here."],
      ["Takıldığınız yerde görüntülü destek alabilirsiniz.", "If you get stuck, you can get video support."]
    ],
    "yu-no-talep": [
      ["Merhaba! Bu form yabancı uyruklu numarası içindir.", "Hello! This form is for a foreign national number."],
      ["Yıldızlı alanları doldurmanız gerekir.", "Fields marked with an asterisk are required."],
      ["Hata olursa formun üstünde bir özet görünür.", "If there is an error, a summary appears at the top."]
    ],
    genel: [
      ["Merhaba! Ben işaret dili tercümanınızım.", "Hello! I am your sign language interpreter."],
      ["Bu bölüm prototipte incelenmemiştir.", "This section was not covered in the prototype."],
      ["Ana sayfaya dönerek devam edebilirsiniz.", "You can go back to the home page."]
    ]
  };
  var GORUSME = [
    ["Merhaba, ben TİD tercümanınızım.", "Hello, I am your TİD interpreter."],
    ["Size nasıl yardımcı olabilirim?", "How can I help you?"],
    ["Sorunuzu işaretle anlatabilirsiniz, sizi görüyorum.", "Sign your question — I can see you."]
  ];

  function sayfaAnahtar() {
    var p = location.pathname;
    if (/yu-no-talep/.test(p)) return "yu-no-talep";
    var k = ["anasayfa", "duyurular", "sinav-takvimi", "iletisim", "ais"];
    for (var i = 0; i < k.length; i++) if (p.indexOf("/" + k[i] + "/") !== -1) return k[i];
    if (/\/$|index\.html$/.test(p) && !/kapsam-disi/.test(p)) return "anasayfa";
    return "genel";
  }

  /* ——— Tercüman figürü (SVG + SMIL; duraklatılabilir) ——— */
  var sayac = 0;
  function figur(baslik) {
    var id = "tidf" + (++sayac);
    var cilt = "#E3A982", ciltK = "#C98B66", sac = "#3A2418", ust = "#1E2A44", kol = "#33466F", kolK = "#141C33";
    function kolGrubu(ustV, onV, elV, sure, gecikme) {
      return '' +
        '<g>' +
          '<animateTransform attributeName="transform" type="rotate" values="' + ustV + '" dur="' + sure + 's" begin="' + gecikme + 's" repeatCount="indefinite" calcMode="spline" keySplines="' + spline(ustV) + '"/>' +
          '<rect x="-8.5" y="-4" width="17" height="46" rx="8.5" fill="' + kol + '" stroke="' + kolK + '" stroke-width="1.5"/>' +
          '<g transform="translate(0 40)">' +
            '<g>' +
              '<animateTransform attributeName="transform" type="rotate" values="' + onV + '" dur="' + sure + 's" begin="' + gecikme + 's" repeatCount="indefinite" calcMode="spline" keySplines="' + spline(onV) + '"/>' +
              '<rect x="-5.5" y="30" width="11" height="10" rx="3" fill="' + cilt + '"/>' +
              '<rect x="-7.5" y="-4" width="15" height="38" rx="7.5" fill="' + kol + '" stroke="' + kolK + '" stroke-width="1.5"/>' +
              '<g transform="translate(0 40)">' +
                '<g>' +
                  '<animateTransform attributeName="transform" type="rotate" values="' + elV + '" dur="' + sure + 's" begin="' + gecikme + 's" repeatCount="indefinite" calcMode="spline" keySplines="' + spline(elV) + '"/>' +
                  '<rect x="-8" y="-2" width="16" height="15" rx="6" fill="' + cilt + '"/>' +
                  '<rect x="-7.5" y="10" width="3.6" height="11" rx="1.8" fill="' + cilt + '"/>' +
                  '<rect x="-3.6" y="10" width="3.6" height="13" rx="1.8" fill="' + cilt + '"/>' +
                  '<rect x="0.3" y="10" width="3.6" height="12" rx="1.8" fill="' + cilt + '"/>' +
                  '<rect x="4.1" y="9" width="3.4" height="9" rx="1.7" fill="' + cilt + '"/>' +
                  '<rect x="-12" y="1" width="4" height="10" rx="2" fill="' + ciltK + '" transform="rotate(25 -10 6)"/>' +
                '</g>' +
              '</g>' +
            '</g>' +
          '</g>' +
        '</g>';
    }
    function spline(v) {
      var n = v.split(";").length - 1, a = [];
      for (var i = 0; i < n; i++) a.push("0.45 0 0.55 1");
      return a.join(";");
    }
    /* Pozlar: el önde göğüs hizasında, sırayla yüz ve omuz hizasına çıkar */
    var sagUst = "30;20;36;14;26;30", sagOn = "-198;-166;-222;-170;-206;-198", sagEl = "0;-14;10;-22;6;0";
    var solUst = "26;34;16;30;22;26", solOn = "-178;-212;-160;-200;-170;-178", solEl = "0;12;-16;6;-10;0";
    return '' +
      '<svg class="tid-figur" viewBox="0 0 200 190" role="img" aria-labelledby="' + id + '-t" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
        '<title id="' + id + '-t">' + baslik + '</title>' +
        '<defs><linearGradient id="' + id + '-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF2F8"/><stop offset="1" stop-color="#D6DEEB"/></linearGradient></defs>' +
        '<rect width="200" height="190" fill="url(#' + id + '-bg)"/>' +
        /* saç arka */
        '<path d="M68 96 C64 58 82 40 100 40 C118 40 136 58 132 96 L134 128 C120 136 80 136 66 128 Z" fill="' + sac + '"/>' +
        '<circle cx="100" cy="36" r="13" fill="' + sac + '"/>' +
        /* gövde */
        '<path d="M34 190 C36 160 50 146 78 140 L122 140 C150 146 164 160 166 190 Z" fill="' + ust + '"/>' +
        '<rect x="91" y="116" width="18" height="28" rx="6" fill="' + ciltK + '"/>' +
        '<path d="M88 140 L100 152 L112 140" fill="none" stroke="#2E3D5E" stroke-width="3"/>' +
        /* baş */
        '<ellipse cx="100" cy="88" rx="27" ry="32" fill="' + cilt + '"/>' +
        '<path d="M73 84 C74 60 88 52 100 52 C114 52 127 62 127 84 C118 70 104 66 92 68 C84 70 78 76 73 84 Z" fill="' + sac + '"/>' +
        '<ellipse cx="73" cy="92" rx="4" ry="6" fill="' + ciltK + '"/><ellipse cx="127" cy="92" rx="4" ry="6" fill="' + ciltK + '"/>' +
        '<path d="M84 82 Q90 78 96 81" stroke="' + sac + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M104 81 Q110 78 116 82" stroke="' + sac + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="90" cy="90" rx="2.6" ry="3.2" fill="#2B1D14">' +
          '<animate attributeName="ry" values="3.2;3.2;0.4;3.2;3.2" keyTimes="0;0.46;0.5;0.54;1" dur="4.2s" repeatCount="indefinite"/></ellipse>' +
        '<ellipse cx="110" cy="90" rx="2.6" ry="3.2" fill="#2B1D14">' +
          '<animate attributeName="ry" values="3.2;3.2;0.4;3.2;3.2" keyTimes="0;0.46;0.5;0.54;1" dur="4.2s" repeatCount="indefinite"/></ellipse>' +
        '<path d="M98 96 Q100 101 102 96" stroke="' + ciltK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="100" cy="107" rx="6" ry="2.2" fill="#9E4B42">' +
          '<animate attributeName="ry" values="2.2;3.6;1.6;3.2;2;3.8;2.2" dur="2.6s" repeatCount="indefinite"/></ellipse>' +
        /* kollar: izleyicinin solundaki kol (sağ kol) ve aynası */
        '<g transform="translate(70 150)">' + kolGrubu(sagUst, sagOn, sagEl, 3.4, 0) + '</g>' +
        '<g transform="translate(130 150) scale(-1 1)">' + kolGrubu(solUst, solOn, solEl, 3.9, -0.6) + '</g>' +
      '</svg>';
  }

  function hareketAzalt() {
    try { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true; } catch (e) { /* */ }
    var h = document.documentElement;
    return h.dataset.animasyon === "1" || h.getAttribute("data-animasyon-dur") === "1";
  }

  /* ——— Köşe penceresi ——— */
  var kose, ac, svgKap, altyazi, duraklatBtn, kapatBtn, baglanBtn, baslikEl, notEl, acYazi;
  var cumleler = [], idx = 0, zamanlayici = null, oynuyor = true;

  function svgEl() { return kose && kose.querySelector("svg"); }

  function altyaziGoster() {
    var c = cumleler[idx % cumleler.length];
    altyazi.textContent = L(c[0], c[1]);
  }
  function dongu() {
    clearInterval(zamanlayici);
    if (!oynuyor) return;
    zamanlayici = setInterval(function () { idx++; altyaziGoster(); }, 4200);
  }
  function oynat(o) {
    oynuyor = o;
    var s = svgEl();
    if (s && s.pauseAnimations) { if (o) s.unpauseAnimations(); else s.pauseAnimations(); }
    durEtiket();
    dongu();
  }

  function durEtiket() {
    duraklatBtn.innerHTML = oynuyor
      ? '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>'
      : '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
    duraklatBtn.setAttribute("aria-label", oynuyor ? L("Animasyonu duraklat", "Pause animation") : L("Animasyonu oynat", "Play animation"));
    duraklatBtn.setAttribute("title", oynuyor ? L("Duraklat", "Pause") : L("Oynat", "Play"));
  }

  function metinleriYaz() {
    if (!kose) return;
    baslikEl.textContent = L("Türk İşaret Dili", "Turkish Sign Language");
    kapatBtn.setAttribute("aria-label", L("İşaret dili penceresini kapat", "Close sign language window"));
    baglanBtn.textContent = L("Görüntülü görüşmeye bağlan", "Start a video call");
    notEl.textContent = L("Temsili animasyondur; gerçek hizmette TİD tercümanı yer alır.",
      "Illustrative animation; a real TİD interpreter appears in the live service.");
    durEtiket();
    var t = kose.querySelector("svg title");
    if (t) t.textContent = L("İşaret dili tercümanı (temsili animasyon)", "Sign language interpreter (illustrative animation)");
    acYazi.textContent = L("İşaret dili", "Sign language");
    ac.setAttribute("aria-label", acikMi() ? L("İşaret dili penceresini kapat", "Close sign language window")
                                           : L("İşaret dili penceresini aç", "Open sign language window"));
    altyaziGoster();
  }

  function acikMi() { return kose && !kose.hidden; }

  function goster(ac_) {
    kose.hidden = !ac_;
    ac.setAttribute("aria-expanded", ac_ ? "true" : "false");
    try { localStorage.setItem(LS_ACIK, ac_ ? "1" : "0"); } catch (e) { /* */ }
    document.body.classList.toggle("tid-kose-acik", ac_);
    if (ac_) { idx = 0; oynat(!hareketAzalt()); }
    else { clearInterval(zamanlayici); }
    metinleriYaz();
  }

  function kur() {
    cumleler = SENARYO[sayfaAnahtar()] || SENARYO.genel;

    ac = document.createElement("button");
    ac.type = "button";
    ac.id = "tid-kose-ac";
    ac.className = "tid-kose-ac";
    ac.setAttribute("aria-controls", "tid-kose");
    ac.setAttribute("aria-expanded", "false");
    ac.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7.5 11.2V5.6a1.4 1.4 0 0 1 2.8 0v4.6h.6V3.9a1.4 1.4 0 0 1 2.8 0v6.3h.6V4.9a1.4 1.4 0 0 1 2.8 0v6.6h.6V7.6a1.4 1.4 0 0 1 2.8 0v7.2c0 4-2.7 7.2-6.9 7.2-2.6 0-4.3-1.1-5.7-3.2l-3.3-5.1a1.5 1.5 0 0 1 2.4-1.8z"/></svg>' +
      '<span class="tid-kose-ac-yazi"></span>';
    acYazi = ac.querySelector(".tid-kose-ac-yazi");

    kose = document.createElement("aside");
    kose.id = "tid-kose";
    kose.className = "tid-kose";
    kose.hidden = true;
    kose.setAttribute("aria-labelledby", "tid-kose-baslik");
    kose.innerHTML =
      '<div class="tid-kose-ust">' +
        '<h2 id="tid-kose-baslik"></h2>' +
        '<button type="button" class="tid-kose-dur"></button>' +
        '<button type="button" class="tid-kose-kapat"><span aria-hidden="true">×</span></button>' +
      '</div>' +
      '<div class="tid-kose-video">' + figur("İşaret dili tercümanı (temsili animasyon)") +
        '<span class="tid-kose-canli" aria-hidden="true">TİD</span></div>' +
      '<p class="tid-kose-altyazi"></p>' +
      '<p class="tid-kose-not"></p>' +
      '<button type="button" class="tid-kose-baglan"></button>';
    baslikEl = kose.querySelector("h2");
    duraklatBtn = kose.querySelector(".tid-kose-dur");
    kapatBtn = kose.querySelector(".tid-kose-kapat");
    baglanBtn = kose.querySelector(".tid-kose-baglan");
    altyazi = kose.querySelector(".tid-kose-altyazi");
    notEl = kose.querySelector(".tid-kose-not");

    document.body.appendChild(kose);
    document.body.appendChild(ac);

    ac.addEventListener("click", function () { goster(!acikMi()); if (acikMi()) baslikEl.focus(); });
    kapatBtn.addEventListener("click", function () { goster(false); ac.focus(); });
    duraklatBtn.addEventListener("click", function () { oynat(!oynuyor); });
    baglanBtn.addEventListener("click", function () {
      if (typeof window.osymTidAc === "function") window.osymTidAc(baglanBtn);
    });
    baslikEl.tabIndex = -1;

    window.addEventListener("osym-dil", metinleriYaz);
    window.addEventListener("osym-erisim-profil", function (ev) {
      var p = ev.detail && ev.detail.profiller;
      if (p && p.isitme && !acikMi()) goster(true);
      if (acikMi() && hareketAzalt() && oynuyor) oynat(false);
    });

    var kayitli = "0";
    try { kayitli = localStorage.getItem(LS_ACIK) || "0"; } catch (e) { /* */ }
    goster(kayitli === "1");
  }

  /* Görüntülü görüşme penceresine figür koymak için asistan.js kullanır */
  window.osymTid = {
    figur: function () { return figur(L("İşaret dili tercümanı (temsili animasyon)", "Sign language interpreter (illustrative animation)")); },
    gorusmeCumleleri: GORUSME,
    hareketAzalt: hareketAzalt,
    L: L
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur);
  else kur();
})();
