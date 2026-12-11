/* Erişilebilirlik menüsü sayfanın kendisinin yerine geçmez. Menü kapalıyken de sayfa kullanılır. */
(function () {
  "use strict";

  var ANAHTAR = "osym-erisim";
  var kok = document.documentElement;
  var sayfa = document.getElementById("sayfa");
  var VARSAYILAN = {
    metin: 1, satir: 1, harf: 1, font: 1,
    doygunluk: 2, parlaklik: 2,
    imlec: false, resim: false, animasyon: false, sola: false,
    kilavuz: false, maske: false, baglanti: false, odak: false,
    monokrom: false, kontrast: false, koyu: false
  };
  var base = {};
  var state = {};
  var profiller = {};
  var dokunuldu = false;

  function kopya(o) {
    var n = {};
    Object.keys(VARSAYILAN).forEach(function (k) { n[k] = o[k]; });
    return n;
  }

  /* WCAG 1.4.1: durum metni aria-checked / aria-pressed ile aynı anda güncellenir. */
  function durumParcasi(acik) {
    return '<span class="anahtar-durum">' +
      '<span class="toggle" aria-hidden="true"><span class="toggle-top"></span></span>' +
      '<svg class="durum-ikon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + (acik ? "" : " hidden") + '>' +
      '<path d="M5 12 l5 5 l9-10" fill="none" stroke="currentColor" stroke-width="2.4"></path></svg>' +
      '<span class="durum-yazi">' + (acik ? "Açık" : "Kapalı") + "</span></span>";
  }
  function yazDurum(btn, acik) {
    var yazi = btn.querySelector(".durum-yazi");
    var ikon = btn.querySelector(".durum-ikon");
    if (yazi) yazi.textContent = acik ? "Açık" : "Kapalı";
    if (ikon) {
      if (acik) ikon.removeAttribute("hidden");
      else ikon.setAttribute("hidden", "");
    }
  }

  /* WCAG 4.1.2: kayıt yoksa veya kapalıysa sayfa sessizce varsayılanla sürer. */
  function kaydet() {
    if (!dokunuldu) return;
    try { localStorage.setItem(ANAHTAR, JSON.stringify({ base: base, profiller: profiller })); }
    catch (e) { /* depolama kapalı olabilir */ }
  }
  function yukle() {
    try {
      var ham = localStorage.getItem(ANAHTAR);
      if (!ham) return false;
      var veri = JSON.parse(ham);
      if (!veri || !veri.base) return false;
      base = Object.assign({}, VARSAYILAN, veri.base);
      profiller = veri.profiller || {};
      return true;
    } catch (e) { return false; }
  }

  /* WCAG 2.3.3 ve 1.4.11: ilk ziyarette sistem tercihine uy. */
  function sistemBase() {
    base = kopya(VARSAYILAN);
    if (!window.matchMedia) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) base.animasyon = true;
    if (window.matchMedia("(prefers-contrast: more)").matches) base.kontrast = true;
  }

  function hesapla() {
    state = kopya(base);
    if (profiller.nobet) { state.animasyon = true; state.doygunluk = 1; }
    if (profiller.kisitli) {
      state.metin = Math.min(3, base.metin + 1);
      state.kontrast = true;
      state.koyu = false;
      state.odak = true;
      state.imlec = true;
    }
    /* Görme engelli profili sesli okuma başlatmaz; kullanıcı kendi ekran okuyucusunu kullanır. */
    if (profiller.gorme) { state.animasyon = true; state.baglanti = true; state.odak = true; }
    if (profiller.disleksi) {
      state.font = 3;
      state.harf = Math.max(base.harf, 2);
      state.satir = Math.max(base.satir, 2);
      state.sola = true;
      state.kilavuz = true;
    }
    if (profiller.yasli) {
      state.metin = Math.min(3, Math.max(state.metin, base.metin + 1));
      state.satir = Math.max(state.satir, 2);
      state.imlec = true;
      state.baglanti = true;
    }
    if (profiller.dehb) { state.animasyon = true; state.maske = true; }
    /* İşitme engelli: sesli okuma/yanıt kapalı; TİD vurgusu asistan tarafında */
    if (profiller.isitme) { state.animasyon = true; }
  }

  function svg(ic) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' + ic + "</svg>";
  }

  var kokEl = document.createElement("div");
  kokEl.className = "erisim-kok";
  var acici = document.createElement("button");
  acici.type = "button";
  acici.className = "erisim-ac";
  /* WCAG 4.1.2 Ad, Rol, Değer ve 2.5.3 Etiketteki Ad. */
  acici.setAttribute("aria-label", "Erişilebilirlik menüsünü aç");
  acici.setAttribute("aria-expanded", "false");
  acici.setAttribute("aria-controls", "erisim-panel");
  acici.innerHTML = svg('<circle cx="12" cy="8" r="3.2" fill="currentColor"/><path d="M5 19c1.2-3.2 3.6-4.8 7-4.8s5.8 1.6 7 4.8" fill="none" stroke="currentColor" stroke-width="2"/>');

  var panel = document.createElement("div");
  panel.id = "erisim-panel";
  panel.className = "erisim-panel";
  panel.hidden = true;
  /* WCAG 2.4.3 Odak Sırası: WAI-ARIA APG dialog. */
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", "erisim-baslik");
  panel.innerHTML =
    '<div class="erisim-ust"><h2 id="erisim-baslik" tabindex="-1">Erişilebilirlik menüsü</h2>' +
    '<button type="button" class="erisim-kapat" id="erisim-kapat" aria-label="Kapat">' +
    svg('<path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" stroke-width="2.4"/>') +
    "</button></div>" +
    '<div class="erisim-icerik"><p class="erisim-kisayol">Kısayol: Alt + Shift + E</p>' +
    '<p id="erisim-durum" class="erisim-durum" role="status"></p>' +
    '<section><h3>Özel Mod</h3><div id="profiller" class="grup"></div></section>' +
    '<section><h3>İçerik Ayarları</h3><div id="icerik-ayar" class="grup"></div></section>' +
    '<section><h3>Navigasyon</h3><div id="nav-ayar" class="grup"></div></section>' +
    '<section><h3>Renk</h3><div id="renk-ayar" class="izgara"></div></section>' +
    '<section aria-labelledby="panel-ses-baslik"><h3 id="panel-ses-baslik">Sesli okuma</h3>' +
    '<p class="erisim-not">NVDA ve VoiceOver işletim sistemindedir, sayfaya gömülmez. Bu düğmeler tarayıcının Türkçe sesini yalnızca siz isteyince başlatır.</p>' +
    '<div class="grup">' +
    '<button type="button" class="erisim-ses" data-ses="sayfa">Sayfayı sesli oku</button>' +
    '<button type="button" class="erisim-ses" data-ses="secim">Seçili metni oku</button>' +
    '<button type="button" class="erisim-ses" data-ses="duraklat" aria-pressed="false">Okumayı duraklat</button>' +
    '<button type="button" class="erisim-ses" data-ses="durdur">Okumayı durdur</button>' +
    '<p class="erisim-durum" data-ses-durum role="status"></p></div></section></div>' +
    '<div class="erisim-alt"><button type="button" class="erisim-temizle" id="erisim-temizle">Seçimleri Temizle</button></div>';

  var kilavuz = document.createElement("div");
  kilavuz.className = "kilavuz";
  kilavuz.hidden = true;
  kilavuz.setAttribute("aria-hidden", "true");
  var maskeUst = document.createElement("div");
  maskeUst.className = "maske-ust";
  maskeUst.hidden = true;
  maskeUst.setAttribute("aria-hidden", "true");
  var maskeAlt = document.createElement("div");
  maskeAlt.className = "maske-alt";
  maskeAlt.hidden = true;
  maskeAlt.setAttribute("aria-hidden", "true");
  kokEl.append(acici, panel, kilavuz, maskeUst, maskeAlt);
  document.body.appendChild(kokEl);

  var baslik = document.getElementById("erisim-baslik");
  var durum = document.getElementById("erisim-durum");
  var duyuruZaman;

  /* WCAG 4.1.3: kademe, her tıklamada değil kısa gecikmeyle duyurulur. */
  function duyur(metin) {
    window.clearTimeout(duyuruZaman);
    duyuruZaman = window.setTimeout(function () { durum.textContent = metin; }, 350);
  }

  function dugme(yer, ad, anahtar, kademeli) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "erisim-btn";
    btn.dataset.anahtar = anahtar;
    if (kademeli) {
      btn.dataset.kademe = "1";
      btn.innerHTML = '<span class="ad">' + ad + '</span><span class="durum-metin">1/3</span><span class="kademe" aria-hidden="true"><i></i><i></i><i></i></span>';
    } else {
      /* WCAG 1.4.1: aria-pressed düğmesinde de Açık/Kapalı metni görünür. */
      btn.innerHTML = '<span class="ad">' + ad + '</span>' + durumParcasi(false);
      btn.setAttribute("aria-pressed", "false");
    }
    btn.addEventListener("click", function () { tikla(anahtar, !!kademeli, ad); });
    yer.appendChild(btn);
  }

  var profilTanim = [
    ["nobet", "Nöbet Güvenli Profil", "Animasyonu durdurur, otomatik slaytı keser ve doygunluğu azaltır."],
    ["kisitli", "Kısıtlı Görme Profili", "Metin boyutunu bir kademe büyütür, kontrastı ve odak çizgisini güçlendirir."],
    ["gorme", "Görme Engelli Profili", "Ekran okuyucunun yerini tutmaz. NVDA, VoiceOver veya bu menüdeki Sesli okuma bölümünü kullanın."],
    ["isitme", "İşitme Engelli Profili", "Asistan sesli yanıtını kapatır ve Türk İşaret Dili (TİD) görüntülü destek düğmesini vurgular. Gerçek kamera açılmaz."],
    ["disleksi", "Disleksi Profili", "Harf ve satır aralığını açar, metni sola hizalar, okuma kılavuzunu açar."],
    ["yasli", "Yaşlılık Profili", "Metni ve satır aralığını büyütür, imleci büyütür, bağlantıları vurgular."],
    ["dehb", "DEHB/Odak Profili", "Animasyonu durdurur ve okuma maskesini açar."]
  ];
  var profilKutu = document.getElementById("profiller");
  profilTanim.forEach(function (p) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "anahtar";
    btn.id = "profil-" + p[0];
    /* WCAG 4.1.2: profil anahtarı switch rolündedir. */
    btn.setAttribute("role", "switch");
    btn.setAttribute("aria-checked", "false");
    btn.setAttribute("aria-describedby", "profil-not-" + p[0]);
    /* WCAG 1.4.1: anahtarın durumu metin ve onay işaretiyle de görünür. */
    btn.innerHTML = '<span class="ad">' + p[1] + "</span>" + durumParcasi(false);
    var not = document.createElement("p");
    not.id = "profil-not-" + p[0];
    not.className = "erisim-not";
    not.textContent = p[2];
    btn.addEventListener("click", function () { profilToggle(p[0], p[1]); });
    profilKutu.append(btn, not);
  });

  var icerik = document.getElementById("icerik-ayar");
  dugme(icerik, "Satır aralığı", "satir", true);
  dugme(icerik, "Metin boyutu", "metin", true);
  dugme(icerik, "Büyük imleç", "imlec", false);
  dugme(icerik, "Resimleri gizle", "resim", false);
  dugme(icerik, "Animasyonları durdur", "animasyon", false);
  dugme(icerik, "Fontlar", "font", true);
  dugme(icerik, "Harf aralığı", "harf", true);
  dugme(icerik, "Metni sola hizala", "sola", false);
  var nav = document.getElementById("nav-ayar");
  dugme(nav, "Okuma kılavuzu", "kilavuz", false);
  dugme(nav, "Okuma maskesi", "maske", false);
  dugme(nav, "Bağlantıları vurgula", "baglanti", false);
  dugme(nav, "Odak vurgusu", "odak", false);
  var renk = document.getElementById("renk-ayar");
  dugme(renk, "Monokrom", "monokrom", false);
  dugme(renk, "Doygunluk", "doygunluk", true);
  dugme(renk, "Kontrast +", "kontrast", false);
  dugme(renk, "Parlaklık", "parlaklik", true);
  dugme(renk, "Koyu mod", "koyu", false);

  function arayuz() {
    panel.querySelectorAll(".erisim-btn").forEach(function (btn) {
      var k = btn.dataset.anahtar;
      if (btn.dataset.kademe === "1") {
        btn.querySelector(".durum-metin").textContent = state[k] + "/3";
        btn.querySelectorAll(".kademe i").forEach(function (cizgi, idx) {
          cizgi.classList.toggle("dolu", idx < state[k]);
        });
      } else {
        var acikAyar = !!state[k];
        btn.setAttribute("aria-pressed", acikAyar ? "true" : "false");
        yazDurum(btn, acikAyar);
      }
    });
    profilTanim.forEach(function (p) {
      var anahtar = document.getElementById("profil-" + p[0]);
      var acikProfil = !!profiller[p[0]];
      anahtar.setAttribute("aria-checked", acikProfil ? "true" : "false");
      yazDurum(anahtar, acikProfil);
    });
    kilavuz.hidden = !state.kilavuz;
    maskeUst.hidden = !state.maske;
    maskeAlt.hidden = !state.maske;
  }

  function uygula() {
    kok.dataset.metinBoyutu = String(state.metin);
    kok.dataset.satir = String(state.satir);
    kok.dataset.harf = String(state.harf);
    kok.dataset.font = String(state.font);
    kok.dataset.doygunluk = String(state.doygunluk);
    kok.dataset.parlaklik = String(state.parlaklik);
    kok.dataset.imlec = state.imlec ? "1" : "0";
    kok.dataset.resimGizle = state.resim ? "1" : "0";
    kok.dataset.animasyon = state.animasyon ? "1" : "0";
    kok.dataset.sola = state.sola ? "1" : "0";
    kok.dataset.baglanti = state.baglanti ? "1" : "0";
    kok.dataset.odak = state.odak ? "1" : "0";
    kok.dataset.monokrom = state.monokrom ? "1" : "0";
    kok.dataset.kontrast = state.kontrast ? "1" : "0";
    kok.dataset.koyu = state.koyu ? "1" : "0";
    arayuz();
    kaydet();
  }

  function tikla(anahtar, kademeli, ad) {
    dokunuldu = true;
    var onceki = state[anahtar];
    if (kademeli) base[anahtar] = base[anahtar] >= 3 ? 1 : base[anahtar] + 1;
    else {
      base[anahtar] = !base[anahtar];
      if (anahtar === "kontrast" && base.kontrast) base.koyu = false;
      if (anahtar === "koyu" && base.koyu) base.kontrast = false;
    }
    hesapla();
    uygula();
    if (state[anahtar] === onceki) duyur(ad + " açık bir profil tarafından tutuluyor. " + ad + ": " + (kademeli ? state[anahtar] + "/3" : (state[anahtar] ? "açık" : "kapalı")));
    else if (kademeli) duyur(ad + ": " + state[anahtar] + "/3");
    else duyur(ad + (state[anahtar] ? " açıldı" : " kapatıldı"));
  }

  function profilOlay() {
    try {
      window.dispatchEvent(new CustomEvent("osym-erisim-profil", {
        detail: { profiller: Object.assign({}, profiller) }
      }));
    } catch (e) { /* */ }
  }

  function profilToggle(id, ad) {
    dokunuldu = true;
    profiller[id] = !profiller[id];
    hesapla();
    uygula();
    profilOlay();
    duyur(ad + (profiller[id] ? " açıldı" : " kapatıldı"));
  }

  function sifirla() {
    window.clearTimeout(duyuruZaman);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    sesNesli += 1;
    duraklatSifir();
    dokunuldu = false;
    profiller = {};
    sistemBase();
    hesapla();
    try { localStorage.removeItem(ANAHTAR); } catch (e) {}
    uygula();
    profilOlay();
    /* WCAG 4.1.3 Durum Mesajları */
    durum.textContent = "Ayarlar sıfırlandı";
  }

  function ac() {
    panel.hidden = false;
    acici.setAttribute("aria-expanded", "true");
    if (sayfa) {
      sayfa.inert = true;
      sayfa.setAttribute("aria-hidden", "true");
    }
    baslik.focus();
  }
  function kapat() {
    panel.hidden = true;
    acici.setAttribute("aria-expanded", "false");
    if (sayfa) {
      sayfa.inert = false;
      sayfa.removeAttribute("aria-hidden");
    }
    acici.focus();
  }

  acici.addEventListener("click", function () { if (panel.hidden) ac(); else kapat(); });
  document.getElementById("erisim-kapat").addEventListener("click", kapat);
  document.getElementById("erisim-temizle").addEventListener("click", sifirla);

  /* WCAG 2.1.2 Klavye Tuzağı yok: Esc kapatır, Tab panelin içinde döner. */
  panel.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); kapat(); return; }
    if (e.key !== "Tab") return;
    var liste = [];
    panel.querySelectorAll("button, a[href], input, select, textarea").forEach(function (el) {
      if (!el.disabled && el.getClientRects().length) liste.push(el);
    });
    if (!liste.length) return;
    var ilk = liste[0];
    var son = liste[liste.length - 1];
    if (e.shiftKey && (document.activeElement === ilk || document.activeElement === baslik)) {
      e.preventDefault();
      son.focus();
    } else if (!e.shiftKey && document.activeElement === son) {
      e.preventDefault();
      ilk.focus();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === "KeyE") {
      e.preventDefault();
      if (panel.hidden) ac(); else kapat();
    }
  });

  function iz(y) {
    if (state.kilavuz) kilavuz.style.top = Math.max(0, y) + "px";
    if (state.maske) {
      var bosluk = 56;
      maskeUst.style.height = Math.max(0, y - bosluk) + "px";
      maskeAlt.style.top = (y + bosluk) + "px";
      maskeAlt.style.bottom = "0px";
    }
  }
  document.addEventListener("mousemove", function (e) { iz(e.clientY); });
  document.addEventListener("focusin", function (e) {
    if (!e.target.getBoundingClientRect) return;
    var r = e.target.getBoundingClientRect();
    iz(r.top + r.height / 2);
  });

  if (!yukle()) sistemBase();
  else dokunuldu = true;
  hesapla();
  uygula();
  profilOlay();

  /* TR/EN: profil adları */
  var profilAdEn = {
    nobet: ["Seizure Safe Profile", "Stops animation, cuts auto-slide, lowers saturation."],
    kisitli: ["Low Vision Profile", "Increases text size, contrast and focus outline."],
    gorme: ["Blind Profile", "Does not replace a screen reader. Use NVDA, VoiceOver or Spoken reading."],
    isitme: ["Deaf / Hard of Hearing Profile", "Turns off assistant spoken reply and highlights the TİD video support button. Camera is not opened."],
    disleksi: ["Dyslexia Profile", "Increases letter/line spacing, left-aligns text, opens reading guide."],
    yasli: ["Senior Profile", "Larger text and line spacing, bigger cursor, highlighted links."],
    dehb: ["ADHD / Focus Profile", "Stops animation and opens reading mask."]
  };
  window.addEventListener("osym-dil", function () {
    var en = document.documentElement.lang === "en";
    profilTanim.forEach(function (p) {
      var btn = document.getElementById("profil-" + p[0]);
      var not = document.getElementById("profil-not-" + p[0]);
      if (!btn || !not) return;
      var ad = btn.querySelector(".ad");
      if (en && profilAdEn[p[0]]) {
        if (ad) ad.textContent = profilAdEn[p[0]][0];
        not.textContent = profilAdEn[p[0]][1];
      } else {
        if (ad) ad.textContent = p[1];
        not.textContent = p[2];
      }
    });
    var h = document.getElementById("erisim-baslik");
    if (h) h.textContent = en ? "Accessibility menu" : "Erişilebilirlik menüsü";
  });

/* Menü, dil, arama: erisilebilirlik/chrome.js */

  /* WCAG 2.2.2: ses kendiliğinden başlamaz; duraklat ve durdur her zaman vardır. */
  var sesNesli = 0;
  function sesYaz(metin) {
    document.querySelectorAll("[data-ses-durum]").forEach(function (el) { el.textContent = metin; });
  }
  function turkceSes() {
    if (!window.speechSynthesis) return null;
    var sesler = window.speechSynthesis.getVoices() || [];
    var bulunan = null;
    sesler.forEach(function (v) {
      if (!bulunan && v.lang && v.lang.toLowerCase().indexOf("tr") === 0) bulunan = v;
    });
    return bulunan;
  }
  function parcala(metin) {
    var kumeler = [];
    var kalan = metin;
    while (kalan.length > 180) {
      var kes = kalan.lastIndexOf(" ", 180);
      if (kes < 40) kes = 180;
      kumeler.push(kalan.slice(0, kes));
      kalan = kalan.slice(kes).trim();
    }
    if (kalan) kumeler.push(kalan);
    return kumeler;
  }
  function sayfaMetni() {
    var kokIcerik = document.getElementById("icerik");
    if (!kokIcerik) return "";
    var parca = [];
    kokIcerik.querySelectorAll("h1, h2, h3, p, li, figcaption, caption, th, td").forEach(function (el) {
      if (el.closest("[hidden]") || el.closest(".ses-kutu") || el.closest(".hata")) return;
      var yazi = (el.innerText || "").replace(/\s+/g, " ").trim();
      if (yazi) parca.push(yazi);
    });
    return parca.join(". ");
  }
  function duraklatSifir() {
    document.querySelectorAll("[data-ses='duraklat']").forEach(function (b) {
      b.setAttribute("aria-pressed", "false");
      b.textContent = "Okumayı duraklat";
    });
  }
  function sesSayfaDinleSifir() {
    document.querySelectorAll("[data-ses='sayfa-dinle']").forEach(function (b) {
      b.replaceChildren();
      var ikon = document.createElement("span");
      ikon.setAttribute("aria-hidden", "true");
      ikon.textContent = "🔊 ";
      b.append(ikon, document.createTextNode("Sayfayı dinle"));
    });
  }
  function sesSayfaDinleAktif() {
    document.querySelectorAll("[data-ses='sayfa-dinle']").forEach(function (b) {
      b.textContent = "Dinlemeyi durdur";
    });
  }
  function sesBaslat(metin) {
    sesNesli += 1;
    var benim = sesNesli;
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance !== "function") {
      sesYaz("Bu tarayıcı sesli okuma sunmuyor. NVDA, VoiceOver veya TalkBack kullanın.");
      return;
    }
    window.speechSynthesis.cancel();
    var parc = parcala(metin);
    if (!parc.length) { sesYaz("Okunacak metin yok."); return; }
    var sira = 0;
    function siradaki() {
      if (benim !== sesNesli) return;
      if (sira >= parc.length) { sesYaz("Okuma bitti."); duraklatSifir(); sesSayfaDinleSifir(); return; }
      var u = new SpeechSynthesisUtterance(parc[sira]);
      sira += 1;
      u.lang = "tr-TR";
      var tr = turkceSes();
      if (tr) u.voice = tr;
      u.onend = function () { siradaki(); };
      u.onerror = function () {
        if (benim !== sesNesli) return;
        sesYaz("Okuma başlatılamadı. NVDA veya VoiceOver kullanın.");
      };
      window.speechSynthesis.speak(u);
    }
    sesYaz(turkceSes() ? "Okuma başladı." : "Okuma başladı. Türkçe ses yüklü değilse tarayıcının varsayılan sesi kullanılır.");
    sesSayfaDinleAktif();
    window.setTimeout(function () { if (benim === sesNesli) siradaki(); }, 60);
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-ses]") : null;
    if (!btn) return;
    var tur = btn.getAttribute("data-ses");
    if (tur === "sayfa") sesBaslat(sayfaMetni());
    if (tur === "sayfa-dinle") {
      /* Panel "Sayfayı sesli oku" ile aynı durum; aria-pressed yok (WCAG 4.1.2) */
      if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
        sesNesli += 1;
        window.speechSynthesis.cancel();
        duraklatSifir();
        sesSayfaDinleSifir();
        sesYaz("Okuma durduruldu.");
      } else {
        sesBaslat(sayfaMetni());
      }
      return;
    }
    if (tur === "secim") {
      var sec = "";
      try { sec = String(window.getSelection() || "").trim(); } catch (err) { sec = ""; }
      if (sec.length < 2) sesYaz("Önce okunacak metni seçin.");
      else sesBaslat(sec);
    }
    if (tur === "duraklat") {
      if (!window.speechSynthesis || !window.speechSynthesis.speaking) { sesYaz("Şu an okunan bir metin yok."); return; }
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        duraklatSifir();
        sesYaz("Okuma sürüyor.");
      } else {
        window.speechSynthesis.pause();
        document.querySelectorAll("[data-ses='duraklat']").forEach(function (b) {
          b.setAttribute("aria-pressed", "true");
          b.textContent = "Okumayı sürdür";
        });
        sesYaz("Okuma duraklatıldı.");
      }
    }
    if (tur === "durdur") {
      sesNesli += 1;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      duraklatSifir();
      sesSayfaDinleSifir();
      sesYaz("Okuma durduruldu.");
    }
  });
  if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener("voiceschanged", function () {});
  }
})();

