/* Canlı destek asistanı — FAQ + Web Speech (STT/TTS). Erişilebilirlik panel TTS’ini değiştirmez. */
(function () {
  "use strict";
  if (document.getElementById("asistan-kok")) return;

  var scriptEl = document.currentScript;
  var cssHref = scriptEl
    ? scriptEl.src.replace(/asistan\.js(\?.*)?$/, "asistan.css")
    : "../erisilebilirlik/asistan.css";
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = cssHref;
  document.head.appendChild(link);

  function siteKok() {
    var p = location.pathname || "";
    if (/\/ais\/yu-no-talep(\/|$)/.test(p)) return "../../";
    if (/\/(ais|anasayfa|duyurular|iletisim|sinav-takvimi|kapsam-disi)(\/|$)/.test(p)) return "../";
    return "./";
  }
  var kok = siteKok();

  /* Prototip takvim / SSS — anahtar kelime eşleştirme (API yok) */
  var faq = [
    {
      anahtar: ["yks başvuru", "yks basvuru", "yks nasıl", "yks nasil", "yks'ye nasıl", "yks ye nasıl", "yükseköğretim başvuru"],
      cevap: function () {
        return "YKS başvurusu için Aday İşlemleri (AİS) üzerinden giriş yapılır. Bu prototipte örnek AİS sayfası var: " +
          bag("ais/", "Aday İşlemleri") +
          ". Resmî başvuru tarihleri için " + bag("sinav-takvimi/", "Sınav Takvimi") +
          " sayfasına bakın. (Bu bir ders prototipidir; gerçek başvuru almaz.)";
      }
    },
    {
      anahtar: ["yks tarihi", "yks ne zaman", "yks sınav", "yks sinav", "yks tarih"],
      cevap: function () {
        return "Örnek takvime göre YKS 2026 sınav tarihi 20 Haziran 2026; başvuru 1–15 Şubat 2026. Ayrıntı: " +
          bag("sinav-takvimi/#takvim-yks", "YKS takvim satırı") + ".";
      }
    },
    {
      anahtar: ["kpss tarihi", "kpss ne zaman", "kpss sınav", "kpss sinav"],
      cevap: function () {
        return "Örnek takvime göre KPSS 2026 sınav tarihi 5 Temmuz 2026; başvuru 1–20 Mart 2026. " +
          bag("sinav-takvimi/#takvim-kpss", "KPSS takvim satırı");
      }
    },
    {
      anahtar: ["ales tarihi", "ales ne zaman"],
      cevap: function () {
        return "Örnek takvime göre ALES 2026 sınav tarihi 10 Mayıs 2026; başvuru 1–12 Nisan 2026. " +
          bag("sinav-takvimi/#takvim-ales", "ALES takvim satırı");
      }
    },
    {
      anahtar: ["yds tarihi", "yds ne zaman", "e-yds", "eyds"],
      cevap: function () {
        return "Örnek takvime göre YDS 2026 sınav tarihi 14 Haziran 2026; başvuru 1–18 Nisan 2026. " +
          bag("sinav-takvimi/#takvim-yds", "YDS takvim satırı") +
          ". e-YDS duyuruları için " + bag("duyurular/", "Duyurular") + " sayfasına bakabilirsiniz.";
      }
    },
    {
      anahtar: ["dgs tarihi", "dgs ne zaman"],
      cevap: function () {
        return "Örnek takvime göre DGS 2026 sınav tarihi 12 Temmuz 2026; başvuru 1–15 Mayıs 2026. " +
          bag("sinav-takvimi/#takvim-dgs", "DGS takvim satırı");
      }
    },
    {
      anahtar: ["yökdil", "yokdil", "yökdil tarihi", "yokdil tarihi"],
      cevap: function () {
        return "Örnek takvime göre YÖKDİL 2026 sınav tarihi 26 Nisan 2026; başvuru 1–10 Mart 2026. " +
          bag("sinav-takvimi/#takvim-yokdil", "YÖKDİL takvim satırı");
      }
    },
    {
      anahtar: ["ekpss tarihi", "ekpss ne zaman", "engelli kamu"],
      cevap: function () {
        return "Örnek takvime göre EKPSS 2026 sınav tarihi 24 Mayıs 2026; başvuru 1–20 Nisan 2026. " +
          bag("sinav-takvimi/#takvim-ekpss", "EKPSS takvim satırı");
      }
    },
    {
      anahtar: ["sınav tarihi", "sinav tarihi", "sınav takvim", "sinav takvim", "takvim", "ne zaman sınav", "hangi sınav"],
      cevap: function () {
        return "Sınav tarihleri " + bag("sinav-takvimi/", "Sınav Takvimi") +
          " sayfasında listelenir (örnek 2026–2027). Hangi sınavı sorduğunuzu yazarsanız (YKS, KPSS, ALES…) daha net cevaplarım.";
      }
    },
    {
      anahtar: ["ais", "aday işlem", "aday islem", "giriş", "giris", "şifre", "sifre", "yu no", "yu-no"],
      cevap: function () {
        return "Aday İşlemleri Sistemi (AİS) prototipi: " + bag("ais/", "AİS Ana Sayfa") +
          ". YU No talebi örneği: " + bag("ais/yu-no-talep/", "YU No Talep Formu") +
          ". Gerçek giriş ve şifre işlemleri bu ders prototipinde yoktur.";
      }
    },
    {
      anahtar: ["duyuru", "sonuç", "sonuc", "açıklandı", "aciklandi", "e-tep", "etep"],
      cevap: function () {
        return "Güncel örnek duyurular " + bag("duyurular/", "Duyurular") +
          " sayfasında. Sonuç açıklama bağlantıları prototipte örnek amaçlıdır.";
      }
    },
    {
      anahtar: ["iletişim", "iletisim", "telefon", "adres", "çağrı", "cagri", "cimer", "yazın", "yazin"],
      cevap: function () {
        return "İletişim için " + bag("iletisim/", "İletişim") +
          " sayfasına bakın. Çağrı merkezi örneği: 444 6796. Adres Bilkent / Ankara (prototip metni).";
      }
    },
    {
      anahtar: ["erişilebilir", "erisilebilir", "sesli oku", "ekran okuyucu", "nvda", "kontrast"],
      cevap: function () {
        return "Sağ alttaki sarı erişilebilirlik yuvarlağından yazı boyutu, kontrast ve sesli okuma açılır. " +
          "Ekran okuyucunun yerini tutmaz; NVDA veya VoiceOver kullanın.";
      }
    },
    {
      anahtar: ["merhaba", "selam", "hey", "günaydın", "iyi günler"],
      cevap: function () {
        return "Merhaba! Ben bu ÖSYM erişilebilirlik prototipinin basit destek asistanıyım. " +
          "YKS başvurusu, sınav tarihleri, AİS, duyurular veya iletişim hakkında sorabilirsiniz.";
      }
    },
    {
      anahtar: ["yardım", "yardim", "ne yapabilirsin", "ne biliyorsun"],
      cevap: function () {
        return "Site içeriğinden kısa cevap verebilirim: YKS/KPSS/ALES vb. örnek tarihler, AİS, duyurular, iletişim. " +
          "Mikrofonla da sorabilirsiniz. Bilmediğim konuda ilgili sayfaya yönlendiririm.";
      }
    }
  ];

  function bag(rel, metin) {
    return '<a href="' + kok + rel + '">' + metin + "</a>";
  }

  function normalize(s) {
    return String(s || "")
      .toLocaleLowerCase("tr")
      .replace(/İ/g, "i")
      .replace(/I/g, "ı")
      .normalize("NFC")
      .trim();
  }

  function cevapBul(soru) {
    var n = normalize(soru);
    if (!n) return "Bir soru yazın veya örneklerden birini seçin.";
    var i, j, madde, skor, enIyi = null, enSkor = 0;
    for (i = 0; i < faq.length; i++) {
      madde = faq[i];
      skor = 0;
      for (j = 0; j < madde.anahtar.length; j++) {
        if (n.indexOf(normalize(madde.anahtar[j])) !== -1) skor += madde.anahtar[j].length;
      }
      if (skor > enSkor) {
        enSkor = skor;
        enIyi = madde;
      }
    }
    if (enIyi && enSkor > 0) return enIyi.cevap();
    return "Bunu net bilmiyorum. " +
      bag("sinav-takvimi/", "Sınav Takvimi") + ", " +
      bag("ais/", "Aday İşlemleri") + ", " +
      bag("duyurular/", "Duyurular") + " veya " +
      bag("iletisim/", "İletişim") + " sayfalarına bakabilirsiniz. " +
      "Örneğin: «YKS başvurusunu nasıl yapabilirim?» veya «YKS sınav tarihi ne zaman?»";
  }

  /* Asistan TTS — erişilebilirlik panel koduna dokunmaz; tarayıcı sentezini paylaşır */
  var asistanUtter = null;
  function asistanKonus(metin) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance !== "function") return;
    var temiz = String(metin || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!temiz) return;
    try {
      if (asistanUtter && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      asistanUtter = new SpeechSynthesisUtterance(temiz);
      asistanUtter.lang = "tr-TR";
      asistanUtter.rate = 1;
      window.speechSynthesis.speak(asistanUtter);
    } catch (e) { /* sessiz */ }
  }

  var kokEl = document.createElement("div");
  kokEl.id = "asistan-kok";
  kokEl.className = "asistan-kok";
  kokEl.innerHTML =
    '<button type="button" class="asistan-ac" id="asistan-ac" aria-expanded="false" aria-controls="asistan-panel">' +
    "Canlı destek</button>" +
    '<div class="asistan-panel" id="asistan-panel" role="dialog" aria-modal="false" aria-labelledby="asistan-baslik" hidden>' +
    '<div class="asistan-ust">' +
    '<h2 id="asistan-baslik" tabindex="-1">Canlı destek asistanı</h2>' +
    '<button type="button" class="asistan-kapat" id="asistan-kapat" aria-label="Asistanı kapat">×</button>' +
    "</div>" +
    '<div class="asistan-sohbet" id="asistan-sohbet" aria-live="polite"></div>' +
    '<p class="asistan-durum" id="asistan-durum" role="status"></p>' +
    '<div class="asistan-ornek" id="asistan-ornek"></div>' +
    '<form class="asistan-alt" id="asistan-form" action="#" method="get">' +
    '<label class="sr-only" for="asistan-input">Sorunuz</label>' +
    '<input id="asistan-input" type="text" autocomplete="off" placeholder="Sorunuzu yazın…">' +
    '<button type="button" class="dinle" id="asistan-mic" aria-pressed="false" title="Mikrofonla sor">🎤</button>' +
    '<button type="submit" id="asistan-gonder" title="Gönder">Gönder</button>' +
    "</form></div>";
  document.body.appendChild(kokEl);

  /* sr-only yoksa hafif gizleme */
  if (!document.querySelector("style[data-asistan-sr]")) {
    var srStyle = document.createElement("style");
    srStyle.setAttribute("data-asistan-sr", "1");
    srStyle.textContent = ".asistan-kok .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;}";
    document.head.appendChild(srStyle);
  }

  var acBtn = document.getElementById("asistan-ac");
  var panel = document.getElementById("asistan-panel");
  var sohbet = document.getElementById("asistan-sohbet");
  var durum = document.getElementById("asistan-durum");
  var input = document.getElementById("asistan-input");
  var micBtn = document.getElementById("asistan-mic");
  var form = document.getElementById("asistan-form");
  var ornekKutu = document.getElementById("asistan-ornek");

  function durumYaz(t) { durum.textContent = t || ""; }

  function mesajEkle(kim, html) {
    var p = document.createElement("p");
    p.className = "asistan-msg " + kim;
    if (kim === "user") p.textContent = html;
    else p.innerHTML = html;
    sohbet.appendChild(p);
    sohbet.scrollTop = sohbet.scrollHeight;
    return p;
  }

  function sor(metin, sesli) {
    var q = String(metin || "").trim();
    if (!q) return;
    mesajEkle("user", q);
    var c = cevapBul(q);
    mesajEkle("bot", c);
    if (sesli !== false) asistanKonus(c);
    durumYaz("");
  }

  function ac() {
    panel.hidden = false;
    acBtn.setAttribute("aria-expanded", "true");
    document.getElementById("asistan-baslik").focus();
  }
  function kapat() {
    panel.hidden = true;
    acBtn.setAttribute("aria-expanded", "false");
    dinlemeyiDurdur();
    acBtn.focus();
  }

  acBtn.addEventListener("click", function () {
    if (panel.hidden) ac(); else kapat();
  });
  document.getElementById("asistan-kapat").addEventListener("click", kapat);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    input.value = "";
    sor(q, true);
  });

  var ornekler = [
    "YKS başvurusunu nasıl yapabilirim?",
    "YKS sınav tarihi ne zaman?",
    "AİS nedir?",
    "İletişim bilgileri neler?"
  ];
  ornekler.forEach(function (o) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = o;
    b.addEventListener("click", function () { sor(o, true); });
    ornekKutu.appendChild(b);
  });

  mesajEkle("bot",
    "Merhaba! ÖSYM erişilebilirlik prototipi için basit bir asistanım. " +
    "Yazın veya mikrofonla sorun. Örnek: YKS başvurusu veya sınav tarihi.");

  /* STT */
  var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognition = null;
  var dinliyor = false;

  function dinlemeyiDurdur() {
    dinliyor = false;
    micBtn.setAttribute("aria-pressed", "false");
    if (recognition) {
      try { recognition.stop(); } catch (e) { /* */ }
    }
    durumYaz("");
  }

  if (Recognition) {
    recognition = new Recognition();
    recognition.lang = "tr-TR";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = function () {
      dinliyor = true;
      micBtn.setAttribute("aria-pressed", "true");
      durumYaz("Dinleniyor… Konuşun, bitince durur.");
    };
    recognition.onerror = function (ev) {
      dinliyor = false;
      micBtn.setAttribute("aria-pressed", "false");
      var kod = ev && ev.error;
      if (kod === "not-allowed") durumYaz("Mikrofon izni verilmedi. Tarayıcı adres çubuğundan izin verin.");
      else if (kod === "no-speech") durumYaz("Ses algılanamadı. Tekrar deneyin.");
      else durumYaz("Dinleme hatası: " + (kod || "bilinmiyor"));
    };
    recognition.onend = function () {
      dinliyor = false;
      micBtn.setAttribute("aria-pressed", "false");
    };
    recognition.onresult = function (ev) {
      var t = "";
      try {
        t = ev.results[0][0].transcript || "";
      } catch (e) { t = ""; }
      if (t) {
        input.value = t;
        sor(t, true);
      }
    };
    micBtn.addEventListener("click", function () {
      if (!recognition) return;
      if (dinliyor) {
        dinlemeyiDurdur();
        return;
      }
      try {
        recognition.start();
      } catch (e) {
        durumYaz("Mikrofon başlatılamadı. HTTPS veya localhost gerekir.");
      }
    });
  } else {
    micBtn.disabled = true;
    micBtn.title = "Bu tarayıcıda sesle tanıma yok";
    durumYaz("Bu tarayıcıda SpeechRecognition yok; yazarak sorabilirsiniz.");
  }
})();
