/* Canlı destek asistanı — FAQ + Groq STT + TİD prototip. Erişilebilirlik panel TTS’ine dokunmaz. */
(function () {
  "use strict";
  if (document.getElementById("asistan-kok")) return;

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

  function bag(rel, metin) {
    return '<a href="' + kok + rel + '">' + metin + "</a>";
  }

  /* Küçük harf, i/ı birleştirme, noktalama temizliği, STT bozulmaları */
  function normalize(s) {
    var t = String(s || "");
    t = t.replace(/İ/g, "i").replace(/I/g, "i");
    try { t = t.toLocaleLowerCase("tr"); } catch (e) { t = t.toLowerCase(); }
    t = t
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/â/g, "a")
      .replace(/î/g, "i")
      .replace(/û/g, "u");
    /* sık STT bozulmaları */
    t = t
      .replace(/\bye\s*ke\s*es\b/g, "yks")
      .replace(/\by\s*k\s*s\b/g, "yks")
      .replace(/\ba\s*y\s*t\b/g, "ayt")
      .replace(/\bt\s*y\s*t\b/g, "tyt")
      .replace(/\ba\s*i\s*s\b/g, "ais")
      .replace(/\byu\s*no\b/g, "yuno")
      .replace(/\byu\s*numar\w*/g, "yuno");
    t = t.replace(/[^\p{L}\p{N}\s]/gu, " ");
    t = t.replace(/\s+/g, " ").trim();
    return t;
  }

  function tokenler(s) {
    return normalize(s).split(" ").filter(function (w) { return w.length > 1; });
  }

  var faq = [
    {
      id: "yks-basvuru",
      anahtar: [
        "yks basvuru", "yks basvurusu", "yks basvurusunu", "yks nasil", "yks nasil yap",
        "yks ye nasil", "yks e nasil", "yuksekogretim basvuru", "tyt basvuru", "ayt basvuru",
        "yks basvurusunu nasil yapabilirim", "nasil basvuru yaparim", "basvuru adim",
        "yks kayit", "yks basvuru adimlari", "tyt ayt basvuru",
        "how can i apply for yks", "yks application", "apply for yks", "how to apply yks"
      ],
      kelime: ["yks", "tyt", "ayt", "basvuru", "basvurusu", "nasil", "yapabilirim", "adim"],
      cevap: function () {
        return "<strong>YKS / TYT / AYT başvurusu (prototip özeti):</strong> " +
          "1) " + bag("ais/", "Aday İşlemleri (AİS)") + " sayfasına gidin. " +
          "2) T.C. kimlik ve şifre ile giriş yapın (bu prototipte gerçek giriş yoktur). " +
          "3) İlgili sınav dönemini seçip başvuru formunu doldurun. " +
          "4) Ödeme ve onay adımları resmî AİS’tedir; burada örneklenmez. " +
          "Tarihler için " + bag("sinav-takvimi/#takvim-yks", "YKS takvimi") + "ne bakın.";
      },
      cevapEn: function () {
        return "<strong>YKS / TYT / AYT application (prototype summary):</strong> " +
          "1) Go to " + bag("ais/", "Candidate Services (AIS)") + ". " +
          "2) Sign in with ID and password (no real sign-in in this prototype). " +
          "3) Choose the exam period and fill the form. " +
          "4) Payment/confirm steps are on official AIS only. " +
          "Dates: " + bag("sinav-takvimi/#takvim-yks", "YKS calendar") + ".";
      }
    },
    {
      id: "yks-tarih",
      anahtar: [
        "yks tarihi", "yks ne zaman", "yks sinav", "yks sinavi", "yks tarih", "tyt ne zaman", "ayt ne zaman",
        "when is the yks exam", "yks exam date", "yks date"
      ],
      kelime: ["yks", "tyt", "ayt", "tarih", "ne", "zaman", "sinav"],
      cevap: function () {
        return "Örnek takvim: <strong>YKS 2026</strong> sınavı 20 Haziran 2026; başvuru 1–15 Şubat 2026. " +
          bag("sinav-takvimi/#takvim-yks", "YKS satırına git") + ".";
      },
      cevapEn: function () {
        return "Sample calendar: <strong>YKS 2026</strong> exam 20 June 2026; application 1–15 February 2026. " +
          bag("sinav-takvimi/#takvim-yks", "Go to YKS row") + ".";
      }
    },
    {
      id: "kpss",
      anahtar: ["kpss tarihi", "kpss ne zaman", "kpss sinav", "kpss basvuru"],
      kelime: ["kpss", "tarih", "zaman", "basvuru"],
      cevap: function () {
        return "Örnek: KPSS 2026 sınavı 5 Temmuz 2026; başvuru 1–20 Mart 2026. " +
          bag("sinav-takvimi/#takvim-kpss", "KPSS takvimi");
      }
    },
    {
      id: "ales",
      anahtar: ["ales tarihi", "ales ne zaman", "ales basvuru"],
      kelime: ["ales", "tarih", "zaman"],
      cevap: function () {
        return "Örnek: ALES 2026 sınavı 10 Mayıs 2026; başvuru 1–12 Nisan 2026. " +
          bag("sinav-takvimi/#takvim-ales", "ALES takvimi");
      }
    },
    {
      id: "yds",
      anahtar: ["yds tarihi", "yds ne zaman", "e yds", "eyds", "e-yds"],
      kelime: ["yds", "eyds", "tarih", "zaman"],
      cevap: function () {
        return "Örnek: YDS 2026 sınavı 14 Haziran 2026; başvuru 1–18 Nisan 2026. " +
          bag("sinav-takvimi/#takvim-yds", "YDS takvimi") + ". Duyurular: " + bag("duyurular/", "Duyurular") + ".";
      }
    },
    {
      id: "dgs",
      anahtar: ["dgs tarihi", "dgs ne zaman", "dgs basvuru"],
      kelime: ["dgs", "tarih", "zaman"],
      cevap: function () {
        return "Örnek: DGS 2026 sınavı 12 Temmuz 2026; başvuru 1–15 Mayıs 2026. " +
          bag("sinav-takvimi/#takvim-dgs", "DGS takvimi");
      }
    },
    {
      id: "yokdil",
      anahtar: ["yokdil", "yokdil tarihi", "yok dil"],
      kelime: ["yokdil", "tarih"],
      cevap: function () {
        return "Örnek: YÖKDİL 2026 sınavı 26 Nisan 2026; başvuru 1–10 Mart 2026. " +
          bag("sinav-takvimi/#takvim-yokdil", "YÖKDİL takvimi");
      }
    },
    {
      id: "ekpss",
      anahtar: ["ekpss", "ekpss tarihi", "engelli kamu", "engelli sinav"],
      kelime: ["ekpss", "engelli"],
      cevap: function () {
        return "Örnek: EKPSS 2026 sınavı 24 Mayıs 2026; başvuru 1–20 Nisan 2026. " +
          bag("sinav-takvimi/#takvim-ekpss", "EKPSS takvimi");
      }
    },
    {
      id: "takvim",
      anahtar: ["sinav takvim", "sinav tarihi", "takvim", "hangi sinav", "ne zaman sinav", "sinavlar ne zaman"],
      kelime: ["takvim", "sinav", "tarih"],
      cevap: function () {
        return "Tüm örnek tarihler " + bag("sinav-takvimi/", "Sınav Takvimi") +
          " sayfasında. YKS, KPSS, ALES gibi sınav adını söyleyin; tek sınav için net tarih vereyim.";
      }
    },
    {
      id: "sonuc",
      anahtar: ["sinav sonucu", "sonuc ne zaman", "sonuclar aciklandi", "sonuc aciklama", "yerlestirme sonucu"],
      kelime: ["sonuc", "aciklandi", "yerlestirme"],
      cevap: function () {
        return "Örnek sonuç duyuruları " + bag("duyurular/", "Duyurular") +
          " sayfasında. Resmî sonuç için ÖSYM Sonuç sistemine gidilir; bu prototip gerçek sonuç göstermez. " +
          "Sonuç belgesi doğrulama bu ödevde " + bag("kapsam-disi/?sayfa=Sonuç Belgesi Doğrulama", "kapsam dışı bilgi sayfası") + "na yönlenir.";
      }
    },
    {
      id: "ais",
      anahtar: [
        "ais", "aday islem", "aday islemleri", "ais nedir", "ais giris", "ais e gir", "sisteme gir",
        "how do i sign in to ais", "ais login", "sign in to ais"
      ],
      kelime: ["ais", "aday", "islem", "giris"],
      cevap: function () {
        return "AİS = Aday İşlemleri Sistemi. Prototip: " + bag("ais/", "AİS Ana Sayfa") +
          ". Giriş paneli örnek T.C. / şifre alanları içerir; veri gönderilmez. İşlem takvimi tablosu aynı sayfadadır.";
      },
      cevapEn: function () {
        return "AIS = Candidate Services System. Prototype: " + bag("ais/", "AIS home") +
          ". Sign-in fields are sample only; nothing is submitted.";
      }
    },
    {
      id: "yuno",
      anahtar: [
        "yu no", "yuno", "yu numarasi", "yu no talep", "yabanci uyruk",
        "where is the yu no request", "yu number", "yu no form"
      ],
      kelime: ["yuno", "yu", "numara", "talep", "yabanci"],
      cevap: function () {
        return "YU No talebi örneği: " + bag("ais/yu-no-talep/", "YU No Talep Formu") +
          ". Form bu prototipte sunucuya gitmez; yalnızca erişilebilirlik örneğidir.";
      },
      cevapEn: function () {
        return "YU No request sample: " + bag("ais/yu-no-talep/", "YU No request form") +
          ". The form is not submitted in this prototype.";
      }
    },
    {
      id: "sifre",
      anahtar: ["sifremi unuttum", "sifre unuttum", "sifre yenile", "parola"],
      kelime: ["sifre", "parola", "unuttum"],
      cevap: function () {
        return "Şifre sıfırlama bu prototipte incelenmedi. " +
          bag("kapsam-disi/?sayfa=Şifremi Unuttum", "Şifremi Unuttum (kapsam dışı)") +
          " bilgi sayfasına bakın. Resmî işlem AİS’tedir.";
      }
    },
    {
      id: "duyuru",
      anahtar: ["duyuru", "duyurular", "e tep", "etep", "haber"],
      kelime: ["duyuru", "etep", "haber"],
      cevap: function () {
        return "Örnek duyurular: " + bag("duyurular/", "Duyurular") +
          " (e-TEP, YDS, TUS vb.). Ana sayfa slaytında da özet vardır.";
      }
    },
    {
      id: "iletisim",
      anahtar: [
        "iletisim", "telefon", "adres", "cagri merkezi", "cimer", "bize yazin", "mail", "eposta",
        "what are the contact details", "contact", "phone", "address"
      ],
      kelime: ["iletisim", "telefon", "adres", "cimer", "cagri"],
      cevap: function () {
        return bag("iletisim/", "İletişim") + " sayfasında adres, 444 6796 çağrı merkezi, harita ve örnek form vardır. " +
          "CİMER bağlantısı da oradadır. Bu prototip formu sunucuya göndermez.";
      },
      cevapEn: function () {
        return "On the " + bag("iletisim/", "Contact") +
          " page: address, call centre 444 6796, map and a sample form (not submitted).";
      }
    },
    {
      id: "erisim",
      anahtar: [
        "erisilebilirlik", "erisilebilir menu", "sesli oku", "ekran okuyucu", "nvda", "voiceover",
        "kontrast", "yazi boyutu", "sari yuvarlak", "erisim paneli"
      ],
      kelime: ["erisilebilirlik", "sesli", "nvda", "kontrast", "yuvarlak"],
      cevap: function () {
        return "Sağ alttaki <strong>sarı erişilebilirlik</strong> düğmesini açın. " +
          "Yazı boyutu, kontrast, odak ve «Sayfayı sesli oku» oradadır. " +
          "Ekran okuyucunun yerini tutmaz; NVDA veya VoiceOver kullanın. " +
          "Bu sol alttaki asistan ayrı bir ödev özelliğidir.";
      }
    },
    {
      id: "kapsam",
      anahtar: [
        "kapsam disi", "gorevli islem", "odeme islem", "esdegerlik", "dilekce",
        "yasakli belge", "hakkimizda", "mevzuat"
      ],
      kelime: ["kapsam", "gorevli", "odeme", "esdegerlik", "dilekce", "mevzuat"],
      cevap: function () {
        return "Bazı menü linkleri (Görevli İşlemleri, Ödeme, Eşdeğerlikler, Dilekçe vb.) bu ödevde " +
          bag("kapsam-disi/", "kapsam dışı bilgi sayfası") +
          "na gider; işlev incelenmemiştir.";
      }
    },
    {
      id: "anasayfa",
      anahtar: ["ana sayfa", "anasayfa", "siteye don", "basa don"],
      kelime: ["anasayfa", "ana", "sayfa"],
      cevap: function () {
        return "Ana sayfa: " + bag("anasayfa/", "ÖSYM prototip ana sayfa") +
          ". Sol üst logoya tıklayınca da oraya dönersiniz.";
      }
    },
    {
      id: "merhaba",
      anahtar: ["merhaba", "selam", "gunaydin", "iyi gunler", "hey"],
      kelime: ["merhaba", "selam"],
      cevap: function () {
        return "Merhaba! YKS/TYT/AYT başvurusu, sınav tarihleri, sonuç, AİS, YU No, duyurular, iletişim veya erişilebilirlik menüsü hakkında sorabilirsiniz.";
      }
    },
    {
      id: "yardim",
      anahtar: ["yardim", "ne yapabilirsin", "ne biliyorsun", "komutlar"],
      kelime: ["yardim", "yapabilirsin"],
      cevap: function () {
        return "Anahtar kelime ile cevaplarım (API yok). Mikrofonla sorun; tanıma metni kutuya yazılır, düzeltebilirsiniz. " +
          "Bilmezsem ilgili sayfaya yönlendiririm.";
      }
    }
  ];

  function skorHesapla(soruNorm, madde) {
    var skor = 0;
    var i, a, toks, j, k;
    for (i = 0; i < madde.anahtar.length; i++) {
      a = normalize(madde.anahtar[i]);
      if (!a) continue;
      if (soruNorm === a) skor += 100;
      else if (soruNorm.indexOf(a) !== -1) skor += 40 + a.length;
      else if (a.indexOf(soruNorm) !== -1 && soruNorm.length >= 8) skor += 20;
      /* kısmi: anahtar sözcüklerinin çoğu soruda */
      toks = a.split(" ");
      var hit = 0;
      for (j = 0; j < toks.length; j++) {
        if (toks[j].length > 2 && soruNorm.indexOf(toks[j]) !== -1) hit++;
      }
      if (toks.length && hit / toks.length >= 0.6) skor += 15 * hit;
    }
    if (madde.kelime) {
      for (k = 0; k < madde.kelime.length; k++) {
        if (soruNorm.indexOf(normalize(madde.kelime[k])) !== -1) skor += 8;
      }
    }
    return skor;
  }

  function cevapBul(soru) {
    var n = normalize(soru);
    if (!n) {
      return L(
        "Bir soru yazın, mikrofonla söyleyin veya örneklerden seçin.",
        "Type a question, use the microphone, or pick a sample."
      );
    }
    var enIyi = null;
    var enSkor = 0;
    var i, s;
    for (i = 0; i < faq.length; i++) {
      s = skorHesapla(n, faq[i]);
      if (s > enSkor) {
        enSkor = s;
        enIyi = faq[i];
      }
    }
    if (enIyi && enSkor >= 12) {
      if (dil() === "en" && typeof enIyi.cevapEn === "function") return enIyi.cevapEn();
      return enIyi.cevap();
    }
    return L(
      "Bunu net bilmiyorum. Şu sayfalara bakın: " +
        bag("sinav-takvimi/", "Sınav Takvimi") + ", " +
        bag("ais/", "AİS") + ", " +
        bag("duyurular/", "Duyurular") + ", " +
        bag("iletisim/", "İletişim") + ". " +
        "Örnek: «YKS başvurusunu nasıl yapabilirim?» veya «YKS sınav tarihi ne zaman?»",
      "I’m not sure. See: " +
        bag("sinav-takvimi/", "Exam Calendar") + ", " +
        bag("ais/", "AIS") + ", " +
        bag("duyurular/", "Announcements") + ", " +
        bag("iletisim/", "Contact") + ". " +
        "Example: “How can I apply for YKS?” or “When is the YKS exam?”"
    );
  }

  /* Tek SpeechRecognitionResult içinden FAQ’ye en uygun alternatifi seç */
  function enIyiTanima(result) {
    var adaylar = [];
    var j, alt, metin, skor, bestFaq;
    if (!result || !result.length) return "";
    try {
      for (j = 0; j < result.length; j++) {
        alt = result[j];
        metin = (alt && alt.transcript) || "";
        if (!metin) continue;
        bestFaq = 0;
        faq.forEach(function (m) {
          var sc = skorHesapla(normalize(metin), m);
          if (sc > bestFaq) bestFaq = sc;
        });
        skor = bestFaq + (typeof alt.confidence === "number" ? alt.confidence * 10 : 0);
        adaylar.push({ metin: metin, skor: skor });
      }
    } catch (e) { /* */ }
    adaylar.sort(function (a, b) { return b.skor - a.skor; });
    return adaylar.length ? adaylar[0].metin : "";
  }

  var asistanUtter = null;
  var ttsIzin = false;
  var ttsDurdurSayac = null;
  var sesliYanitAcik = true;

  function utterTemizle(u) {
    if (!u) return;
    try {
      u.onend = null;
      u.onerror = null;
      u.onboundary = null;
      u.onmark = null;
      u.onpause = null;
      u.onresume = null;
      u.onstart = null;
    } catch (e) { /* */ }
  }

  /* Chrome cancel bazen yetmez — tekrarlı cancel + boş utter flush */
  function ttsDurdur() {
    ttsIzin = false;
    if (ttsDurdurSayac) {
      clearTimeout(ttsDurdurSayac);
      ttsDurdurSayac = null;
    }
    utterTemizle(asistanUtter);
    asistanUtter = null;
    if (!window.speechSynthesis) return;
    var syn = window.speechSynthesis;
    try { syn.cancel(); } catch (e1) { /* */ }
    try { syn.pause(); } catch (e2) { /* */ }
    try { syn.cancel(); } catch (e3) { /* */ }
    try {
      var bos = new SpeechSynthesisUtterance(" ");
      bos.volume = 0;
      bos.rate = 10;
      bos.lang = "tr-TR";
      utterTemizle(bos);
      bos.onend = null;
      bos.onerror = null;
      syn.speak(bos);
      syn.cancel();
    } catch (e4) { /* */ }
    var n = 0;
    (function tekrarCancel() {
      if (ttsIzin) return;
      try {
        if (syn.speaking || syn.pending) {
          syn.cancel();
          n += 1;
          if (n < 30) ttsDurdurSayac = setTimeout(tekrarCancel, 40);
        }
      } catch (e5) { /* */ }
    })();
  }

  function asistanKonus(metin) {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance !== "function") return;
    if (!sesliYanitAcik) return;
    var temiz = String(metin || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!temiz) return;
    /* Önceki konuşmayı kes; flush döngüsünü yeni speak için bırakma */
    if (ttsDurdurSayac) {
      clearTimeout(ttsDurdurSayac);
      ttsDurdurSayac = null;
    }
    utterTemizle(asistanUtter);
    asistanUtter = null;
    try { window.speechSynthesis.cancel(); } catch (e0) { /* */ }
    /* Chrome: cancel sonrası resume gerekebilir */
    try { window.speechSynthesis.resume(); } catch (e1) { /* */ }
    ttsIzin = true;
    function konusSimdi() {
      if (!ttsIzin || !sesliYanitAcik) return;
      try {
        var sesler = window.speechSynthesis.getVoices() || [];
        var tr = null;
        var i;
        for (i = 0; i < sesler.length; i++) {
          if (/^tr/i.test(sesler[i].lang || "")) { tr = sesler[i]; break; }
        }
        asistanUtter = new SpeechSynthesisUtterance(temiz);
        asistanUtter.lang = dil() === "en" ? "en-US" : "tr-TR";
        asistanUtter.rate = 1;
        if (dil() !== "en" && tr) asistanUtter.voice = tr;
        asistanUtter.onend = function () {
          if (asistanUtter === this) asistanUtter = null;
        };
        asistanUtter.onerror = function () {
          if (asistanUtter === this) asistanUtter = null;
        };
        window.speechSynthesis.speak(asistanUtter);
        setTimeout(function () {
          if (!ttsIzin) ttsDurdur();
        }, 0);
      } catch (e) { /* */ }
    }
    /* Ses listesi boşsa kısa gecikme (Chrome) */
    if (!(window.speechSynthesis.getVoices() || []).length) {
      setTimeout(konusSimdi, 150);
    } else {
      konusSimdi();
    }
  }

  /* Müşteri temsilcisi avatarı (kulaklıklı) — buton + başlık */
  var avatarSvg =
    '<svg class="asistan-avatar" viewBox="0 0 48 48" width="32" height="32" aria-hidden="true" focusable="false">' +
    '<circle cx="24" cy="24" r="23" fill="#F7A600"/>' +
    '<path d="M14 30v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#1A1A4E" stroke-width="2.4" stroke-linecap="round"/>' +
    '<rect x="11" y="28" width="6" height="10" rx="3" fill="#1A1A4E"/>' +
    '<rect x="31" y="28" width="6" height="10" rx="3" fill="#1A1A4E"/>' +
    '<circle cx="24" cy="20" r="6.5" fill="#1A1A4E"/>' +
    '<path d="M14 36c2.5-5 6-7.5 10-7.5S33.5 31 36 36" fill="none" stroke="#1A1A4E" stroke-width="2" stroke-linecap="round"/>' +
    "</svg>";

  var kokEl = document.createElement("div");
  kokEl.id = "asistan-kok";
  kokEl.className = "asistan-kok";
  kokEl.innerHTML =
    '<button type="button" class="asistan-ac" id="asistan-ac" aria-expanded="false" aria-controls="asistan-panel" aria-haspopup="dialog" aria-label="Canlı destek asistanını aç">' +
    avatarSvg +
    '<span class="asistan-ac-yazi">Canlı destek</span></button>' +
    '<div class="asistan-panel" id="asistan-panel" role="dialog" aria-modal="false" aria-labelledby="asistan-baslik" hidden>' +
    '<div class="asistan-ust">' +
    avatarSvg +
    '<h2 id="asistan-baslik" tabindex="-1">Canlı destek</h2>' +
    '<div class="asistan-pencere" role="group" aria-label="Pencere kontrolleri">' +
    '<button type="button" class="asistan-kucult" id="asistan-kucult" aria-label="Küçült" title="Küçült">−</button>' +
    '<button type="button" class="asistan-geri" id="asistan-geri" aria-label="Geri yükle" title="Geri yükle" aria-pressed="false">❐</button>' +
    '<button type="button" class="asistan-kapat" id="asistan-kapat" aria-label="Kapat" title="Kapat">×</button>' +
    "</div>" +
    "</div>" +
    '<div class="asistan-sohbet" id="asistan-sohbet" aria-live="polite" aria-relevant="additions"></div>' +
    '<div class="asistan-tid-satir">' +
    '<button type="button" class="asistan-tid" id="asistan-tid" aria-haspopup="dialog" aria-controls="tid-dialog">' +
    '<svg class="asistan-tid-ikon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' +
    '<path fill="currentColor" d="M7.5 3.5a1.5 1.5 0 0 1 1.5 1.5v6h1V4a1.5 1.5 0 0 1 3 0v7h1V5.5a1.5 1.5 0 0 1 3 0V14h1V8.5a1.5 1.5 0 0 1 3 0V16a5 5 0 0 1-5 5H11a6 6 0 0 1-6-6V5a1.5 1.5 0 0 1 2.5-1.5z"/>' +
    "</svg>" +
    '<span class="asistan-tid-yazi" id="asistan-tid-yazi">Türk İşaret Dili ile görüntülü destek</span></button>' +
    "</div>" +
    '<div class="asistan-ornek" id="asistan-ornek" role="group" aria-label="Örnek sorular"></div>' +
    '<div class="asistan-altlik" id="asistan-altlik">' +
    '<p class="asistan-durum" id="asistan-durum" role="status"></p>' +
    '<div class="asistan-alt-ust">' +
    '<button type="button" class="asistan-sesli-toggle" id="asistan-sesli" aria-pressed="true" aria-label="Sesli yanıt açık">Sesli yanıt: açık</button>' +
    "</div>" +
    '<details class="asistan-gelismis" id="asistan-gelismis">' +
    "<summary>Gelişmiş — Groq ses tanıma</summary>" +
    '<div class="asistan-gelismis-govde">' +
    '<p class="asistan-api-yardim" id="asistan-groq-yardim">' +
    "<strong>Anahtar:</strong> " +
    "<a href=\"https://console.groq.com/keys\" rel=\"noopener noreferrer\" target=\"_blank\">console.groq.com/keys</a> " +
    "→ Create API Key → yapıştır → Kaydet. Okul demosu için bu tarayıcıda kalır (repoya yazılmaz)." +
    "</p>" +
    '<p class="asistan-groq-durum" id="asistan-groq-durum" role="status"></p>' +
    '<label for="asistan-groq-key" id="asistan-groq-label">Groq API anahtarı</label>' +
    '<div class="asistan-api-satir">' +
    '<input id="asistan-groq-key" type="password" autocomplete="off" spellcheck="false" ' +
    'placeholder="gsk_…" aria-describedby="asistan-groq-yardim asistan-groq-durum">' +
    '<button type="button" id="asistan-groq-kaydet">Kaydet</button>' +
    "</div>" +
    '<details class="asistan-tehlike" id="asistan-tehlike">' +
    "<summary>Anahtarı sil (nadiren)</summary>" +
    '<p class="asistan-api-yardim">Kayıtlı Groq anahtarını bu tarayıcıdan kaldırır. Okul demosu için genelde gerekmez.</p>' +
    '<button type="button" id="asistan-groq-sil" class="asistan-api-sil">Kayıtlı anahtarı sil</button>' +
    "</details>" +
    "</div></details>" +
    '<form class="asistan-alt" id="asistan-form" action="#" method="get">' +
    '<label class="sr-only" for="asistan-input">Sorunuz</label>' +
    '<input id="asistan-input" type="text" autocomplete="off" placeholder="Sorunuzu yazın…" ' +
    'aria-describedby="asistan-durum">' +
    '<button type="button" class="dinle" id="asistan-mic" aria-pressed="false" ' +
    'aria-label="Ses kaydını başlat" title="Ses kaydı (aç / kapat)">' +
    '<svg class="asistan-mic-svg" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' +
    '<path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/>' +
    "</svg>" +
    '<span class="asistan-mic-yazi" id="asistan-mic-yazi">Dinle</span></button>' +
    '<button type="submit" id="asistan-gonder">Gönder</button>' +
    "</form>" +
    "</div></div>";
  /* TİD görüntülü destek diyaloğu — kamera AÇILMAZ (prototip) */
  var tidEl = document.createElement("div");
  tidEl.id = "tid-overlay";
  tidEl.className = "tid-overlay";
  tidEl.hidden = true;
  tidEl.innerHTML =
    '<div class="tid-dialog" id="tid-dialog" role="dialog" aria-modal="true" aria-labelledby="tid-baslik" tabindex="-1">' +
    '<h2 id="tid-baslik" tabindex="-1">Türk İşaret Dili ile görüntülü destek</h2>' +
    '<p id="tid-aciklama">İşaret dili tercümanı ile görüntülü destek prototipidir. Resmî ÖSYM hizmeti değildir.</p>' +
    '<p id="tid-saat"><strong>Çalışma saatleri:</strong> 08.30–17.30</p>' +
    '<p id="tid-kamera">Kamera notu: Bu prototipte tarayıcı kamerası <strong>açılmaz</strong>; görüntü veya kayıt alınmaz.</p>' +
    '<div class="tid-aksiyon" id="tid-aksiyon">' +
    '<button type="button" class="tid-baslat" id="tid-baslat">Başlat</button>' +
    '<button type="button" class="tid-vazgec" id="tid-vazgec">Vazgeç</button>' +
    "</div>" +
    '<div class="tid-oturum" id="tid-oturum" hidden>' +
    '<p id="tid-status-1" role="status">Tercüman bağlanıyor…</p>' +
    '<p id="tid-status-2" role="status">Prototip: gerçek görüşme yapılmaz</p>' +
    '<button type="button" class="tid-bitir" id="tid-bitir">Bitir</button>' +
    "</div></div>";
  kokEl.appendChild(tidEl);
  document.body.appendChild(kokEl);

  if (!document.querySelector("style[data-asistan-sr]")) {
    var srStyle = document.createElement("style");
    srStyle.setAttribute("data-asistan-sr", "1");
    srStyle.textContent = ".asistan-kok .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}";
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
  var kapatBtn = document.getElementById("asistan-kapat");
  var kucultBtn = document.getElementById("asistan-kucult");
  var geriBtn = document.getElementById("asistan-geri");
  var baslik = document.getElementById("asistan-baslik");
  var sesliBtn = document.getElementById("asistan-sesli");
  var panelBuyuk = false;

  function durumYaz(t) { durum.textContent = t || ""; }

  function medyaDurdur() {
    dinlemeyiDurdur();
    ttsDurdur();
  }

  function sesliToggleGuncelle() {
    sesliBtn.setAttribute("aria-pressed", sesliYanitAcik ? "true" : "false");
    sesliBtn.setAttribute(
      "aria-label",
      sesliYanitAcik
        ? L("Sesli yanıt açık", "Spoken reply on")
        : L("Sesli yanıt kapalı", "Spoken reply off")
    );
    sesliBtn.textContent = sesliYanitAcik
      ? L("Sesli yanıt: açık", "Spoken reply: on")
      : L("Sesli yanıt: kapalı", "Spoken reply: off");
  }
  sesliBtn.addEventListener("click", function () {
    sesliYanitAcik = !sesliYanitAcik;
    sesliToggleGuncelle();
    if (!sesliYanitAcik) ttsDurdur();
    durumYaz(sesliYanitAcik ? "Sesli yanıt açıldı." : "Sesli yanıt kapatıldı.");
  });
  sesliToggleGuncelle();

  function mesajEkle(kim, html) {
    var p = document.createElement("p");
    p.className = "asistan-msg " + kim;
    if (kim === "user") p.textContent = html;
    else p.innerHTML = html;
    sohbet.appendChild(p);
    sohbet.scrollTop = sohbet.scrollHeight;
    return p;
  }

  function sor(metin) {
    var q = String(metin || "").trim();
    if (!q) return;
    mesajEkle("user", q);
    var c = cevapBul(q);
    mesajEkle("bot", c);
    /* Chip/yazı anahtarsız da çalışır; TTS varsayılan açık */
    if (sesliYanitAcik) {
      asistanKonus(c);
      durumYaz("Cevap hazır" + (window.speechSynthesis ? " (sesli okunuyor)." : "."));
    } else {
      ttsDurdur();
      durumYaz("Cevap hazır (sesli yanıt kapalı).");
    }
    /* Sohbet görünür kalsın */
    try {
      sohbet.scrollTop = sohbet.scrollHeight;
    } catch (e) { /* */ }
  }

  function odaklanabilirler() {
    return Array.prototype.slice.call(
      panel.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select, textarea, summary, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      if (el === baslik) return true;
      if (el.closest && el.closest("[hidden]")) return false;
      /* Kapalı details içindeki kontrolleri atla (summary hariç) */
      var det = el.closest && el.closest("details");
      if (det && !det.open && el.tagName !== "SUMMARY") return false;
      return el.offsetParent !== null || el.tagName === "SUMMARY";
    });
  }

  function ac() {
    try { dinlemeyiDurdur(); } catch (e) { /* */ }
    panel.hidden = false;
    acBtn.setAttribute("aria-expanded", "true");
    acBtn.setAttribute("aria-label", "Canlı destek asistanını kapat");
    baslik.focus();
    durumYaz(apiAnahtarOku()
      ? "Dinlenmeye hazır — Dinle’ye basın, bitince tekrar."
      : "Öneri seçin veya yazın. Mikrofon için Gelişmiş → Groq anahtarı.");
  }
  function paneleIndir() {
    /* Küçült / Kapat: launcher’a in; konuşma ve dinleme dursun */
    medyaDurdur();
    panel.hidden = true;
    acBtn.setAttribute("aria-expanded", "false");
    acBtn.setAttribute("aria-label", "Canlı destek asistanını aç");
    durumYaz("");
    acBtn.focus();
  }
  function kapat() { paneleIndir(); }
  function kucult() { paneleIndir(); }
  function geriYukle() {
    medyaDurdur();
    if (panel.hidden) {
      ac();
      return;
    }
    panelBuyuk = !panelBuyuk;
    panel.classList.toggle("asistan-panel--buyuk", panelBuyuk);
    geriBtn.setAttribute("aria-pressed", panelBuyuk ? "true" : "false");
    geriBtn.setAttribute("aria-label", panelBuyuk ? "Normal boyuta geri yükle" : "Geri yükle");
    durumYaz(panelBuyuk ? "Panel büyütüldü." : "Panel normal boyuta alındı.");
  }

  acBtn.addEventListener("click", function () {
    if (panel.hidden) ac(); else kucult();
  });
  kapatBtn.addEventListener("click", function () {
    medyaDurdur();
    kapat();
  });
  kucultBtn.addEventListener("click", function () {
    medyaDurdur();
    kucult();
  });
  geriBtn.addEventListener("click", geriYukle);

  /* Escape kapat; Tab panel içinde dolaşır; Shift+Tab ilkten launcher’a */
  document.addEventListener("keydown", function (e) {
    if (panel.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      medyaDurdur();
      kapat();
    }
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) medyaDurdur();
  });
  panel.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var list = odaklanabilirler();
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      acBtn.focus();
      return;
    }
    if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    input.value = "";
    sor(q);
  });

  var ornekTR = [
    "YKS başvurusunu nasıl yapabilirim?",
    "YKS sınav tarihi ne zaman?",
    "AİS girişi nasıl olur?",
    "YU No talebi nerede?",
    "İletişim bilgileri neler?"
  ];
  var ornekEN = [
    "How can I apply for YKS?",
    "When is the YKS exam?",
    "How do I sign in to AIS?",
    "Where is the YU No request?",
    "What are the contact details?"
  ];

  function chipleriKur() {
    ornekKutu.innerHTML = "";
    var liste = dil() === "en" ? ornekEN : ornekTR;
    liste.forEach(function (o, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "asistan-chip";
      b.textContent = o;
      b.setAttribute("aria-label", L("Örnek soru: ", "Sample question: ") + o);
      b.addEventListener("click", function () {
        try { dinlemeyiDurdur(); } catch (e) { /* */ }
        input.value = "";
        sor(ornekTR[i]);
      });
      ornekKutu.appendChild(b);
    });
  }
  chipleriKur();

  mesajEkle("bot",
    L(
      "Merhaba! Öneri seçin veya yazın — cevaplar sesli okunur. Mikrofon için Gelişmiş’ten ücretsiz <strong>Groq</strong> anahtarı kaydedin. TİD görüntülü destek üsttedir.",
      "Hello! Pick a sample or type — replies can be spoken. For the mic, save a free <strong>Groq</strong> key under Advanced. TİD video support is above the samples."
    ));

  /* ——— Groq API anahtarı (localStorage; ASLA commit edilmez) ——— */
  var LS_GROQ = "osymAsistanGroqKey";
  var LS_OPENAI_ESKI = "osymAsistanOpenAiKey";
  var groqInput = document.getElementById("asistan-groq-key");
  var groqKaydet = document.getElementById("asistan-groq-kaydet");
  var groqSil = document.getElementById("asistan-groq-sil");
  var groqDurum = document.getElementById("asistan-groq-durum");
  var gelismis = document.getElementById("asistan-gelismis");
  var micYazi = document.getElementById("asistan-mic-yazi");

  function lsOku(k) {
    try { return (localStorage.getItem(k) || "").trim(); } catch (e) { return ""; }
  }
  function lsYaz(k, v) {
    try {
      if (v) localStorage.setItem(k, v);
      else localStorage.removeItem(k);
    } catch (e) {
      durumYaz("localStorage kullanılamıyor; anahtar saklanamadı.");
    }
  }
  /* Eski OpenAI anahtarını cihazdan sil (Groq kalır) */
  try { localStorage.removeItem(LS_OPENAI_ESKI); } catch (e) { /* */ }

  function groqAnahtarOku() { return lsOku(LS_GROQ); }
  function apiAnahtarOku() { return groqAnahtarOku(); }

  function sttSaglayici() {
    var g = groqAnahtarOku();
    if (!g) return null;
    return {
      ad: "groq",
      etiket: "Groq",
      key: g,
      url: "https://api.groq.com/openai/v1/audio/transcriptions",
      model: "whisper-large-v3"
    };
  }

  function groqUiGuncelle() {
    var varMi = !!groqAnahtarOku();
    groqInput.placeholder = varMi
      ? L("Yeni anahtar (isteğe bağlı)", "New key (optional)")
      : "gsk_…";
    groqInput.value = "";
    if (groqDurum) {
      groqDurum.textContent = varMi
        ? L(
          "Groq anahtarı bu tarayıcıda kayıtlı (okul demosu — silinmez).",
          "Groq key is saved in this browser (school demo — not auto-deleted)."
        )
        : L(
          "Henüz anahtar yok — yukarıdaki linkten alıp Kaydet’e basın.",
          "No key yet — get one from the link above and press Save."
        );
    }
    groqKaydet.textContent = varMi ? L("Güncelle", "Update") : L("Kaydet", "Save");
  }
  function gelismisAc(msg) {
    try { gelismis.open = true; } catch (e) { /* */ }
    durumYaz(msg || "Groq API anahtarı gerekli.");
    try { groqInput.focus(); } catch (e2) { /* */ }
  }
  groqKaydet.addEventListener("click", function () {
    var v = (groqInput.value || "").trim();
    if (!v) {
      if (groqAnahtarOku()) {
        durumYaz("Zaten kayıtlı bir Groq anahtarı var — mikrofona basın.");
        return;
      }
      gelismisAc("Groq API anahtarı gerekli.");
      return;
    }
    lsYaz(LS_GROQ, v);
    groqUiGuncelle();
    durumYaz("Groq anahtarı kaydedildi — Dinle’ye basın.");
  });
  groqSil.addEventListener("click", function () {
    lsYaz(LS_GROQ, "");
    groqUiGuncelle();
    durumYaz("Groq anahtarı silindi.");
  });
  groqUiGuncelle();

  function micUiGuncelle(acik) {
    micBtn.setAttribute("aria-pressed", acik ? "true" : "false");
    micBtn.setAttribute(
      "aria-label",
      acik ? "Ses kaydını bitir ve gönder" : "Ses kaydını başlat"
    );
    if (micYazi) micYazi.textContent = acik ? "Bitir" : "Dinle";
  }

  /* ——— STT: mikrofon toggle + Groq + Web Speech interim ——— */
  var dinliyor = false;
  var micManuelDurdur = false;
  var dinleZamanlayici = null;
  var micStream = null;
  var mediaRecorder = null;
  var kayitParcalari = [];
  var whisperMod = false;
  var kayitIptalBekle = false;
  var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognition = null;
  var araMetin = "";

  function micStreamKapat() {
    if (!micStream) return;
    try {
      micStream.getTracks().forEach(function (t) { t.stop(); });
    } catch (e) { /* */ }
    micStream = null;
  }

  function araTanimaDurdur() {
    if (!recognition) return;
    try { recognition.onresult = null; } catch (e0) { /* */ }
    try { recognition.onerror = null; } catch (e1) { /* */ }
    try { recognition.onend = null; } catch (e2) { /* */ }
    try { recognition.abort(); } catch (e3) {
      try { recognition.stop(); } catch (e4) { /* */ }
    }
  }

  function araTanimaBaslat() {
    if (!Recognition) return;
    araTanimaDurdur();
    try {
      recognition = new Recognition();
      recognition.lang = "tr-TR";
      recognition.interimResults = true;
      recognition.continuous = true;
      recognition.maxAlternatives = 1;
      recognition.onresult = function (ev) {
        var finalChunk = "";
        var interim = "";
        var i, res;
        for (i = 0; i < ev.results.length; i++) {
          res = ev.results[i];
          if (res.isFinal) {
            finalChunk += ((res[0] && res[0].transcript) || "") + " ";
          } else {
            interim += (res[0] && res[0].transcript) || "";
          }
        }
        var metin = (finalChunk + interim).replace(/\s+/g, " ").trim();
        if (metin) {
          araMetin = metin;
          input.value = metin;
          durumYaz("Dinleniyor… «" + metin + "»");
        } else {
          durumYaz("Dinleniyor…");
        }
      };
      /* Ara tanıma hatalarını kullanıcıya spam etme */
      recognition.onerror = function () { /* sessiz */ };
      recognition.onend = function () {
        /* Kayıt sürerken Chrome erken bitirebilir — yeniden dene */
        if (dinliyor && whisperMod && !micManuelDurdur) {
          try { recognition.start(); } catch (e) { /* */ }
        }
      };
      recognition.start();
    } catch (e) { /* Web Speech yok/başlamadı — Whisper yine denenecek */ }
  }

  function dinlemeyiDurdur() {
    dinliyor = false;
    micManuelDurdur = true;
    kayitIptalBekle = false;
    micUiGuncelle(false);
    if (dinleZamanlayici) {
      clearTimeout(dinleZamanlayici);
      dinleZamanlayici = null;
    }
    araTanimaDurdur();
    if (mediaRecorder && mediaRecorder.state === "recording") {
      try { mediaRecorder.stop(); } catch (e0) { /* */ }
    }
    mediaRecorder = null;
    kayitParcalari = [];
    whisperMod = false;
    micStreamKapat();
  }

  function mimeSec() {
    var aday = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/mp4",
      "audio/ogg"
    ];
    var i;
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
    for (i = 0; i < aday.length; i++) {
      if (MediaRecorder.isTypeSupported(aday[i])) return aday[i];
    }
    return "";
  }

  /* Kutudaki ara/Web Speech metniyle cevapla (CORS yedeği) */
  function araMetindenCevapla(onNot) {
    var q = (input.value || araMetin || "").trim();
    if (!q) {
      if (onNot) onNot();
      return false;
    }
    durumYaz("«" + q + "»");
    sor(q);
    input.value = "";
    araMetin = "";
    return true;
  }

  /* STT hata → net Türkçe; mümkünse ara metinle devam; chip/yazı yedek */
  function whisperHataYaz(err, saglayici) {
    var status = err && err.status;
    var code = (err && (err.code || err.type)) || "";
    var m = (err && err.message) ? String(err.message) : String(err || "");
    var low = (m + " " + code).toLowerCase();
    var kutu = (input.value || araMetin || "").trim();
    var kim = (saglayici && saglayici.etiket) || "Groq";

    if (!sttSaglayici()) {
      gelismisAc("Groq API anahtarı yok — console.groq.com/keys → Kaydet. Chip/yazı da kullanabilirsiniz.");
      return "no_key";
    }
    if (
      status == null &&
      (/failed to fetch|networkerror|load failed|cors|access-control|blocked by cors/i.test(m) ||
        (err && err.name === "TypeError"))
    ) {
      if (kutu) {
        durumYaz("CORS (api.groq.com) — canlı metinle devam: «" + kutu + "»");
        sor(kutu);
        input.value = "";
        araMetin = "";
        return "cors_fallback";
      }
      durumYaz("Tarayıcı CORS engeli (api.groq.com) — chip veya yazı kullanın (sesli cevap çalışır).");
      return "cors";
    }
    if (status === 401 || /invalid_api_key|incorrect api key|unauthorized|invalid api key/i.test(low)) {
      gelismisAc("401: " + kim + " anahtarı geçersiz — yeni anahtar kaydedin. Chip/yazı kullanabilirsiniz.");
      return "401";
    }
    if (status === 429 || /rate_limit|too many requests/i.test(low)) {
      if (kutu && araMetindenCevapla()) return "429_fallback";
      durumYaz("429: " + kim + " istek sınırı — bekleyin veya chip/yazı kullanın.");
      return "429";
    }
    if (
      status === 402 ||
      /insufficient_quota|billing|quota|exceeded your current quota|payment|bakiye|balance/i.test(low)
    ) {
      if (kutu && araMetindenCevapla()) return "quota_fallback";
      durumYaz("Bakiye/kota yetersiz (" + kim + ") — chip veya yazı kullanın.");
      return "quota";
    }
    if (status === 413 || /payload too large|maximum content size/i.test(low)) {
      durumYaz("Kayıt çok büyük — daha kısa konuşun veya chip/yazı kullanın.");
      return "413";
    }
    if (status >= 500) {
      if (kutu && araMetindenCevapla()) return "5xx_fallback";
      durumYaz(kim + " sunucu hatası (" + status + ") — chip veya yazı kullanın.");
      return "5xx";
    }
    if (status) {
      if (kutu && araMetindenCevapla()) return "http_fallback";
      durumYaz(kim + " HTTP " + status + " — chip veya yazı kullanın.");
      return "http_" + status;
    }
    if (kutu && araMetindenCevapla()) return "unknown_fallback";
    durumYaz("Ses tanıma başarısız — chip veya yazı kullanın.");
    return "unknown";
  }

  function whisperGonder(blob) {
    var sag = sttSaglayici();
    if (!sag) {
      gelismisAc("Groq API anahtarı yok — console.groq.com/keys → Kaydet. Chip/yazı da kullanabilirsiniz.");
      return;
    }
    araTanimaDurdur();
    if (!blob || !blob.size) {
      if (!araMetindenCevapla(function () {
        durumYaz("Kayıt boş — tekrar deneyin veya chip/yazı kullanın.");
      })) { /* */ }
      return;
    }
    if ((input.value || araMetin || "").trim()) {
      durumYaz(sag.etiket + " çözülüyor («" + (input.value || araMetin).trim() + "»)");
    } else {
      durumYaz(sag.etiket + " çözülüyor…");
    }
    var fd = new FormData();
    var uzanti = (blob.type || "").indexOf("mp4") !== -1 ? "mp4" : "webm";
    fd.append("file", blob, "soru." + uzanti);
    fd.append("model", sag.model);
    fd.append("language", "tr");
    fd.append("response_format", "json");
    fetch(sag.url, {
      method: "POST",
      headers: { Authorization: "Bearer " + sag.key },
      body: fd
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        try { data = JSON.parse(txt); } catch (e) { data = null; }
        if (!res.ok) {
          var apiErr = data && data.error ? data.error : null;
          var msg = (apiErr && apiErr.message) || txt || res.statusText || ("HTTP " + res.status);
          var e = new Error(msg);
          e.status = res.status;
          e.code = apiErr && apiErr.code;
          e.type = apiErr && apiErr.type;
          throw e;
        }
        return data;
      });
    }).then(function (data) {
      var metin = (data && data.text) ? String(data.text).trim() : "";
      if (!metin) {
        if (!araMetindenCevapla(function () {
          durumYaz("Ses anlaşılamadı — chip veya yazı kullanın.");
        })) { /* */ }
        return;
      }
      input.value = metin;
      araMetin = metin;
      durumYaz("«" + metin + "» (" + sag.etiket + ")");
      sor(metin);
      input.value = "";
      araMetin = "";
    }).catch(function (err) {
      whisperHataYaz(err, sag);
    });
  }

  function whisperKayitBitir(gonder) {
    if (!mediaRecorder) return;
    micManuelDurdur = !gonder;
    araTanimaDurdur();
    if (mediaRecorder.state === "recording") {
      try { mediaRecorder.stop(); } catch (e) { /* */ }
    }
  }

  function whisperBaslat() {
    if (dinliyor || whisperMod) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      durumYaz("Mikrofon bu tarayıcıda yok — yazın veya öneri seçin.");
      return;
    }
    if (!sttSaglayici()) {
      gelismisAc("Groq API anahtarı gerekli — console.groq.com/keys");
      return;
    }
    micManuelDurdur = false;
    kayitIptalBekle = false;
    whisperMod = true;
    kayitParcalari = [];
    araMetin = "";
    input.value = "";
    micUiGuncelle(true);
    durumYaz("Dinleniyor…");
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      if (micManuelDurdur && !kayitIptalBekle) {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e0) { /* */ }
        whisperMod = false;
        micUiGuncelle(false);
        return;
      }
      micStream = stream;
      var mime = mimeSec();
      try {
        mediaRecorder = mime
          ? new MediaRecorder(stream, { mimeType: mime })
          : new MediaRecorder(stream);
      } catch (e) {
        mediaRecorder = new MediaRecorder(stream);
      }
      mediaRecorder.ondataavailable = function (ev) {
        if (ev.data && ev.data.size) kayitParcalari.push(ev.data);
      };
      mediaRecorder.onstop = function () {
        dinliyor = false;
        micUiGuncelle(false);
        araTanimaDurdur();
        if (dinleZamanlayici) {
          clearTimeout(dinleZamanlayici);
          dinleZamanlayici = null;
        }
        var tip = (mediaRecorder && mediaRecorder.mimeType) || mime || "audio/webm";
        mediaRecorder = null;
        micStreamKapat();
        var parcalar = kayitParcalari;
        kayitParcalari = [];
        whisperMod = false;
        kayitIptalBekle = false;
        if (micManuelDurdur) return;
        var blob = new Blob(parcalar, { type: tip });
        if (blob.size < 400) {
          if (!araMetindenCevapla(function () {
            durumYaz("Çok kısa — Dinle’ye basıp konuşun, Bitir ile gönderin.");
          })) { /* */ }
          return;
        }
        if ((input.value || araMetin || "").trim()) {
          durumYaz("Dinleniyor… çözülüyor");
        }
        whisperGonder(blob);
      };
      mediaRecorder.start(100);
      dinliyor = true;
      micUiGuncelle(true);
      durumYaz("Dinleniyor… Bitir için mikrofona tekrar basın.");
      araTanimaBaslat();
      if (dinleZamanlayici) clearTimeout(dinleZamanlayici);
      dinleZamanlayici = setTimeout(function () {
        if (mediaRecorder && mediaRecorder.state === "recording") {
          micManuelDurdur = false;
          whisperKayitBitir(true);
        }
      }, 20000);
      if (kayitIptalBekle) {
        kayitIptalBekle = false;
        micManuelDurdur = false;
        setTimeout(function () { whisperKayitBitir(true); }, 180);
      }
    }).catch(function () {
      whisperMod = false;
      dinliyor = false;
      kayitIptalBekle = false;
      micUiGuncelle(false);
      araTanimaDurdur();
      durumYaz("Mikrofon izni yok — tarayıcı ayarından izin verin veya chip/yazı kullanın.");
    });
  }

  function micGonderVeyaDurdur() {
    if (whisperMod && mediaRecorder && mediaRecorder.state === "recording") {
      micManuelDurdur = false;
      durumYaz("Dinleniyor… çözülüyor");
      whisperKayitBitir(true);
      return true;
    }
    if (whisperMod && !mediaRecorder) {
      kayitIptalBekle = true;
      durumYaz("Dinleniyor…");
      return true;
    }
    return false;
  }

  /* Toggle: 1. basış dinle/kaydet, 2. basış bitir → Groq → cevap (basılı tutma yok) */
  micBtn.addEventListener("click", function () {
    if (!sttSaglayici()) {
      gelismisAc("Groq API anahtarı gerekli — veya chip/yazı kullanın.");
      return;
    }
    if (dinliyor || whisperMod) {
      micGonderVeyaDurdur();
      return;
    }
    whisperBaslat();
  });
  micUiGuncelle(false);

  if (!(navigator.mediaDevices && window.MediaRecorder) && !Recognition) {
    micBtn.disabled = true;
    micBtn.setAttribute("aria-label", L("Mikrofon bu tarayıcıda yok", "Microphone not available in this browser"));
  }

  /* ——— TİD dialog (odak tuzağı, Esc, kamera yok) ——— */
  var tidBtn = document.getElementById("asistan-tid");
  var tidYazi = document.getElementById("asistan-tid-yazi");
  var tidOverlay = document.getElementById("tid-overlay");
  var tidDialog = document.getElementById("tid-dialog");
  var tidBaslik = document.getElementById("tid-baslik");
  var tidAciklama = document.getElementById("tid-aciklama");
  var tidSaat = document.getElementById("tid-saat");
  var tidKamera = document.getElementById("tid-kamera");
  var tidAksiyon = document.getElementById("tid-aksiyon");
  var tidOturum = document.getElementById("tid-oturum");
  var tidBaslat = document.getElementById("tid-baslat");
  var tidVazgec = document.getElementById("tid-vazgec");
  var tidBitir = document.getElementById("tid-bitir");
  var tidSt1 = document.getElementById("tid-status-1");
  var tidSt2 = document.getElementById("tid-status-2");
  var tidOncekiOdak = null;

  function tidOdaklanabilir() {
    return Array.prototype.slice.call(
      tidDialog.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return !el.closest("[hidden]") && (el.offsetParent !== null || el === tidBaslik);
    });
  }

  function tidUiDil() {
    if (!tidBtn) return;
    tidYazi.textContent = L(
      "Türk İşaret Dili ile görüntülü destek",
      "Video support in Turkish Sign Language (TİD)"
    );
    tidBtn.setAttribute(
      "aria-label",
      L("Türk İşaret Dili ile görüntülü destek", "Turkish Sign Language video support")
    );
    tidBaslik.textContent = L(
      "Türk İşaret Dili ile görüntülü destek",
      "Turkish Sign Language video support"
    );
    tidAciklama.textContent = L(
      "İşaret dili tercümanı ile görüntülü destek prototipidir. Resmî ÖSYM hizmeti değildir.",
      "Prototype for video support with a sign-language interpreter. Not an official ÖSYM service."
    );
    tidSaat.innerHTML = L(
      "<strong>Çalışma saatleri:</strong> 08.30–17.30",
      "<strong>Hours:</strong> 08:30–17:30"
    );
    tidKamera.innerHTML = L(
      "Kamera notu: Bu prototipte tarayıcı kamerası <strong>açılmaz</strong>; görüntü veya kayıt alınmaz.",
      "Camera note: This prototype does <strong>not</strong> open the browser camera; no video is captured."
    );
    tidBaslat.textContent = L("Başlat", "Start");
    tidVazgec.textContent = L("Vazgeç", "Cancel");
    tidBitir.textContent = L("Bitir", "End");
    tidSt1.textContent = L("Tercüman bağlanıyor…", "Connecting to interpreter…");
    tidSt2.textContent = L("Prototip: gerçek görüşme yapılmaz", "Prototype: no real call takes place");
  }

  var tidBaglar = [];
  var tidAltyaziTimer = null;
  var tidBagIdx = 0;

  function tidTimerTemizle() {
    tidBaglar.forEach(function (id) { clearTimeout(id); });
    tidBaglar = [];
    if (tidAltyaziTimer) {
      clearInterval(tidAltyaziTimer);
      tidAltyaziTimer = null;
    }
  }

  function tidVideoAlanKaldir() {
    var alan = document.getElementById("tid-video-alan");
    if (alan && alan.parentNode) alan.parentNode.removeChild(alan);
  }

  function tidKapat() {
    tidTimerTemizle();
    tidVideoAlanKaldir();
    tidOverlay.hidden = true;
    tidOturum.hidden = true;
    tidAksiyon.hidden = false;
    document.body.classList.remove("tid-acik");
    if (tidOncekiOdak && typeof tidOncekiOdak.focus === "function") {
      try { tidOncekiOdak.focus(); } catch (e) { tidBtn.focus(); }
    } else {
      tidBtn.focus();
    }
    tidOncekiOdak = null;
  }

  function tidAc(odakEl) {
    tidUiDil();
    tidOncekiOdak = odakEl || document.activeElement;
    tidTimerTemizle();
    tidVideoAlanKaldir();
    tidOturum.hidden = true;
    tidAksiyon.hidden = false;
    tidOverlay.hidden = false;
    document.body.classList.add("tid-acik");
    tidBaslik.focus();
  }
  window.osymTidAc = tidAc;

  function tidDialogBasaAl() {
    if (tidDialog) tidDialog.scrollTop = 0;
  }

  function tidBaslatProto() {
    /* Gerçek kamera AÇILMAZ — getUserMedia çağrılmaz */
    tidAksiyon.hidden = true;
    tidOturum.hidden = false;
    tidVideoAlanKaldir();
    tidSt1.textContent = L("Tercüman bağlanıyor…", "Connecting to interpreter…");
    tidSt2.textContent = L("Prototip: gerçek görüşme yapılmaz", "Prototype: no real call takes place");
    tidDialogBasaAl();

    if (!window.osymTid || typeof window.osymTid.figur !== "function") {
      tidBitir.focus();
      tidDialogBasaAl();
      return;
    }

    var t = setTimeout(function () {
      tidSt1.textContent = L("Tercüman bağlandı.", "Interpreter connected.");
      var alan = document.createElement("div");
      alan.id = "tid-video-alan";
      alan.className = "tid-video";
      /* Figür yalnızca kullanıcı tid.js → osymTid.figur() */
      alan.innerHTML =
        window.osymTid.figur() +
        '<span class="tid-video-canli" aria-hidden="true">' + (dil() === "en" ? "LIVE" : "CANLI") + "</span>" +
        '<p class="tid-video-altyazi" id="tid-video-altyazi"></p>';
      tidOturum.insertBefore(alan, tidSt2);

      var svg = alan.querySelector("svg");
      var cumleler = window.osymTid.gorusmeCumleleri || [];
      var alty = document.getElementById("tid-video-altyazi");
      tidBagIdx = 0;
      function yazAlty() {
        if (!cumleler.length || !alty) return;
        var c = cumleler[tidBagIdx % cumleler.length];
        /* gorusmeCumleleri: [tr, en] */
        alty.textContent = dil() === "en" ? (c[1] || c[0]) : (c[0] || c[1]);
        tidBagIdx += 1;
      }
      yazAlty(); /* hemen */
      if (window.osymTid.hareketAzalt && window.osymTid.hareketAzalt()) {
        try {
          if (svg && typeof svg.pauseAnimations === "function") svg.pauseAnimations();
        } catch (e) { /* */ }
      } else {
        tidAltyaziTimer = setInterval(yazAlty, 3800);
      }
      /* Başlık görünsün; odak Bitir’de kalsın */
      tidBitir.focus();
      tidDialogBasaAl();
      requestAnimationFrame(function () {
        tidDialogBasaAl();
        tidBitir.focus();
      });
    }, 1600);
    tidTimerlar.push(t);
  }

  tidBtn.addEventListener("click", tidAc);
  tidVazgec.addEventListener("click", tidKapat);
  tidBitir.addEventListener("click", tidKapat);
  tidBaslat.addEventListener("click", tidBaslatProto);
  tidOverlay.addEventListener("click", function (e) {
    if (e.target === tidOverlay) tidKapat();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || tidOverlay.hidden) return;
    e.preventDefault();
    e.stopPropagation();
    tidKapat();
  }, true);
  tidDialog.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var list = tidOdaklanabilir();
    if (!list.length) return;
    var first = list[0];
    var last = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === tidBaslik)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* İşitme Engelli profili → sesli yanıt kapalı + TİD vurgulu */
  function isitmeUygula(prof) {
    var acik = !!(prof && prof.isitme);
    tidBtn.classList.toggle("asistan-tid--vurgulu", acik);
    if (acik) {
      sesliYanitAcik = false;
      sesliToggleGuncelle();
      ttsDurdur();
      durumYaz(L(
        "İşitme Engelli profili: sesli yanıt kapalı; TİD düğmesi vurgulu.",
        "Hearing profile: spoken reply off; TİD button highlighted."
      ));
    }
  }
  window.addEventListener("osym-erisim-profil", function (ev) {
    isitmeUygula(ev.detail && ev.detail.profiller);
  });
  /* Kayıtlı profili oku */
  try {
    var er = JSON.parse(localStorage.getItem("osym-erisim") || "{}");
    if (er && er.profiller) isitmeUygula(er.profiller);
  } catch (e) { /* */ }

  function asistanUiDil() {
    acBtn.querySelector(".asistan-ac-yazi").textContent = L("Canlı destek", "Live support");
    acBtn.setAttribute("aria-label", panel.hidden
      ? L("Canlı destek asistanını aç", "Open live support assistant")
      : L("Canlı destek asistanını kapat", "Close live support assistant"));
    baslik.textContent = L("Canlı destek", "Live support");
    kucultBtn.setAttribute("aria-label", L("Küçült", "Minimize"));
    geriBtn.setAttribute("aria-label", L("Geri yükle", "Restore"));
    kapatBtn.setAttribute("aria-label", L("Kapat", "Close"));
    ornekKutu.setAttribute("aria-label", L("Örnek sorular", "Sample questions"));
    input.placeholder = L("Sorunuzu yazın…", "Type your question…");
    document.getElementById("asistan-gonder").textContent = L("Gönder", "Send");
    var sum = gelismis && gelismis.querySelector("summary");
    if (sum) sum.textContent = L("Gelişmiş — Groq ses tanıma", "Advanced — Groq speech recognition");
    var yardim = document.getElementById("asistan-groq-yardim");
    if (yardim) {
      yardim.innerHTML = L(
        "<strong>Anahtar:</strong> <a href=\"https://console.groq.com/keys\" rel=\"noopener noreferrer\" target=\"_blank\">console.groq.com/keys</a> → Create API Key → yapıştır → Kaydet. Okul demosu için bu tarayıcıda kalır (repoya yazılmaz). STT: Groq <code>whisper-large-v3</code>.",
        "<strong>Key:</strong> <a href=\"https://console.groq.com/keys\" rel=\"noopener noreferrer\" target=\"_blank\">console.groq.com/keys</a> → Create API Key → paste → Save. Kept only in this browser (not committed). STT: Groq <code>whisper-large-v3</code>."
      );
    }
    var lab = document.getElementById("asistan-groq-label");
    if (lab) lab.textContent = L("Groq API anahtarı", "Groq API key");
    var tehlike = document.querySelector("#asistan-tehlike > summary");
    if (tehlike) tehlike.textContent = L("Anahtarı sil (nadiren)", "Delete key (rarely)");
    if (groqSil) groqSil.textContent = L("Kayıtlı anahtarı sil", "Delete saved key");
    groqUiGuncelle();
    sesliToggleGuncelle();
    chipleriKur();
    tidUiDil();
    micUiGuncelle(!!dinliyor);
  }
  window.addEventListener("osym-dil", asistanUiDil);
  asistanUiDil();

  if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener("voiceschanged", function () {});
  }
})();
