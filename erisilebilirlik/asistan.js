/* Canlı destek asistanı — FAQ + Web Speech. Erişilebilirlik panel TTS’ine dokunmaz. */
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
        "yks kayit", "yks basvuru adimlari", "tyt ayt basvuru"
      ],
      kelime: ["yks", "tyt", "ayt", "basvuru", "basvurusu", "nasil", "yapabilirim", "adim"],
      cevap: function () {
        return "<strong>YKS / TYT / AYT başvurusu (prototip özeti):</strong> " +
          "1) " + bag("ais/", "Aday İşlemleri (AİS)") + " sayfasına gidin. " +
          "2) T.C. kimlik ve şifre ile giriş yapın (bu prototipte gerçek giriş yoktur). " +
          "3) İlgili sınav dönemini seçip başvuru formunu doldurun. " +
          "4) Ödeme ve onay adımları resmî AİS’tedir; burada örneklenmez. " +
          "Tarihler için " + bag("sinav-takvimi/#takvim-yks", "YKS takvimi") + "ne bakın.";
      }
    },
    {
      id: "yks-tarih",
      anahtar: ["yks tarihi", "yks ne zaman", "yks sinav", "yks sinavi", "yks tarih", "tyt ne zaman", "ayt ne zaman"],
      kelime: ["yks", "tyt", "ayt", "tarih", "ne", "zaman", "sinav"],
      cevap: function () {
        return "Örnek takvim: <strong>YKS 2026</strong> sınavı 20 Haziran 2026; başvuru 1–15 Şubat 2026. " +
          bag("sinav-takvimi/#takvim-yks", "YKS satırına git") + ".";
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
      anahtar: ["ais", "aday islem", "aday islemleri", "ais nedir", "ais giris", "ais e gir", "sisteme gir"],
      kelime: ["ais", "aday", "islem", "giris"],
      cevap: function () {
        return "AİS = Aday İşlemleri Sistemi. Prototip: " + bag("ais/", "AİS Ana Sayfa") +
          ". Giriş paneli örnek T.C. / şifre alanları içerir; veri gönderilmez. İşlem takvimi tablosu aynı sayfadadır.";
      }
    },
    {
      id: "yuno",
      anahtar: ["yu no", "yuno", "yu numarasi", "yu no talep", "yabanci uyruk"],
      kelime: ["yuno", "yu", "numara", "talep", "yabanci"],
      cevap: function () {
        return "YU No talebi örneği: " + bag("ais/yu-no-talep/", "YU No Talep Formu") +
          ". Form bu prototipte sunucuya gitmez; yalnızca erişilebilirlik örneğidir.";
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
      anahtar: ["iletisim", "telefon", "adres", "cagri merkezi", "cimer", "bize yazin", "mail", "eposta"],
      kelime: ["iletisim", "telefon", "adres", "cimer", "cagri"],
      cevap: function () {
        return bag("iletisim/", "İletişim") + " sayfasında adres, 444 6796 çağrı merkezi, harita ve örnek form vardır. " +
          "CİMER bağlantısı da oradadır. Bu prototip formu sunucuya göndermez.";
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
    if (!n) return "Bir soru yazın, mikrofonla söyleyin veya örneklerden seçin.";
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
    if (enIyi && enSkor >= 12) return enIyi.cevap();
    return "Bunu net bilmiyorum. Şu sayfalara bakın: " +
      bag("sinav-takvimi/", "Sınav Takvimi") + ", " +
      bag("ais/", "AİS") + ", " +
      bag("duyurular/", "Duyurular") + ", " +
      bag("iletisim/", "İletişim") + ". " +
      "Örnek: «YKS başvurusunu nasıl yapabilirim?» veya «YKS sınav tarihi ne zaman?»";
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
        asistanUtter.lang = "tr-TR";
        asistanUtter.rate = 1;
        if (tr) asistanUtter.voice = tr;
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
    '<h2 id="asistan-baslik" tabindex="-1">Canlı destek asistanı</h2>' +
    '<div class="asistan-pencere" role="group" aria-label="Pencere kontrolleri">' +
    '<button type="button" class="asistan-kucult" id="asistan-kucult" aria-label="Küçült" title="Küçült">−</button>' +
    '<button type="button" class="asistan-geri" id="asistan-geri" aria-label="Geri yükle" title="Geri yükle" aria-pressed="false">❐</button>' +
    '<button type="button" class="asistan-kapat" id="asistan-kapat" aria-label="Kapat" title="Kapat">×</button>' +
    "</div>" +
    "</div>" +
    '<div class="asistan-govde" id="asistan-govde">' +
    '<div class="asistan-sohbet" id="asistan-sohbet" aria-live="polite" aria-relevant="additions"></div>' +
    '<p class="asistan-durum" id="asistan-durum" role="status"></p>' +
    '<div class="asistan-ornek" id="asistan-ornek" role="group" aria-label="Örnek sorular"></div>' +
    "</div>" +
    '<div class="asistan-altlik" id="asistan-altlik">' +
    '<div class="asistan-ses-satir">' +
    '<button type="button" class="asistan-sesli-toggle" id="asistan-sesli" aria-pressed="true" aria-label="Sesli yanıt açık">' +
    "Sesli yanıt: açık</button>" +
    '<p class="asistan-ses-ipucu">Cevaplar varsayılan olarak sesli okunur. Kapat / küçült sesi durdurur. Anahtarsız chip/yazı da konuşur.</p>' +
    "</div>" +
    '<div class="asistan-api" id="asistan-api">' +
    '<label for="asistan-api-key">OpenAI API anahtarı (Whisper ses tanıma)</label>' +
    '<div class="asistan-api-satir">' +
    '<input id="asistan-api-key" type="password" autocomplete="off" spellcheck="false" placeholder="sk-… (yalnız bu tarayıcıda saklanır)">' +
    '<button type="button" id="asistan-api-kaydet">Kaydet</button>' +
    '<button type="button" id="asistan-api-sil" class="asistan-api-sil">Sil</button>' +
    "</div>" +
    '<p class="asistan-api-yardim" id="asistan-api-yardim">' +
    "Anahtar <a href=\"https://platform.openai.com/api-keys\" rel=\"noopener noreferrer\" target=\"_blank\">platform.openai.com/api-keys</a> " +
    "üzerinden alınır, buraya yapıştırılıp Kaydet’e basılır. Repoya/commit’e konmaz; yalnızca bu cihazın localStorage’ında tutulur. " +
    "Anahtar yoksa öneri düğmesi veya yazı kullanın; mikrofon Web Speech dener." +
    "</p>" +
    '<p class="asistan-api-durum" id="asistan-api-durum" role="status"></p>' +
    "</div>" +
    '<form class="asistan-alt" id="asistan-form" action="#" method="get">' +
    '<label class="sr-only" for="asistan-input">Sorunuz</label>' +
    '<input id="asistan-input" type="text" autocomplete="off" placeholder="Sorunuzu yazın…">' +
    '<button type="button" class="dinle" id="asistan-mic" aria-pressed="false" aria-label="Mikrofonla soru söyle (isteğe bağlı)">Mikrofon</button>' +
    '<button type="submit" id="asistan-gonder" aria-label="Soruyu gönder">Gönder</button>' +
    "</form>" +
    "</div></div>";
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
    sesliBtn.setAttribute("aria-label", sesliYanitAcik ? "Sesli yanıt açık" : "Sesli yanıt kapalı");
    sesliBtn.textContent = sesliYanitAcik ? "Sesli yanıt: açık" : "Sesli yanıt: kapalı";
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
      panel.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null || el === baslik;
    });
  }

  function ac() {
    /* Açılışta TTS’yi kesme — sadece STT; önceki cevap sesi kullanıcı × ile keser */
    try { dinlemeyiDurdur(); } catch (e) { /* */ }
    panel.hidden = false;
    acBtn.setAttribute("aria-expanded", "true");
    acBtn.setAttribute("aria-label", "Canlı destek asistanını kapat");
    baslik.focus();
    durumYaz("Öneri düğmesine tıklayın (anahtarsız) veya yazın. Whisper için API anahtarını alta kaydedin.");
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

  /* Escape kapat; odak tuzağı yok — Tab serbest, Shift+Tab ilk öğeden açma düğmesine */
  document.addEventListener("keydown", function (e) {
    if (panel.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      medyaDurdur();
      kapat();
    }
  });
  /* Sekme gizlenince de TTS bitsin */
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) medyaDurdur();
  });
  panel.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || !e.shiftKey) return;
    var list = odaklanabilirler();
    if (list.length && document.activeElement === list[0]) {
      e.preventDefault();
      acBtn.focus();
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    input.value = "";
    sor(q);
  });

  var ornekSorular = [
    "YKS başvurusunu nasıl yapabilirim?",
    "YKS sınav tarihi ne zaman?",
    "AİS girişi nasıl olur?",
    "YU No talebi nerede?",
    "İletişim bilgileri neler?"
  ];
  ornekSorular.forEach(function (o) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "asistan-chip";
    b.textContent = o;
    b.addEventListener("click", function () {
      /* Chip: API anahtarı gerekmez — metin cevap + TTS */
      try { dinlemeyiDurdur(); } catch (e) { /* */ }
      input.value = "";
      sor(o);
    });
    ornekKutu.appendChild(b);
  });

  mesajEkle("bot",
    "Merhaba! Ben temsilci asistanıyım (ödev prototipi). " +
    "Öneri düğmesi veya yazı ile sorun; cevaplar sesli okunur. " +
    "Gerçek ses tanıma için aşağıya OpenAI API anahtarınızı kaydedin (Whisper). Anahtar yoksa Web Speech denenir.");

  /* ——— API anahtarı (localStorage; ASLA commit edilmez) ——— */
  var LS_KEY = "osymAsistanOpenAiKey";
  var apiInput = document.getElementById("asistan-api-key");
  var apiKaydet = document.getElementById("asistan-api-kaydet");
  var apiSil = document.getElementById("asistan-api-sil");
  var apiDurum = document.getElementById("asistan-api-durum");

  function apiAnahtarOku() {
    try {
      return (localStorage.getItem(LS_KEY) || "").trim();
    } catch (e) {
      return "";
    }
  }
  function apiAnahtarYaz(v) {
    try {
      if (v) localStorage.setItem(LS_KEY, v);
      else localStorage.removeItem(LS_KEY);
    } catch (e) {
      apiDurum.textContent = "localStorage kullanılamıyor; anahtar saklanamadı.";
    }
  }
  function apiDurumGuncelle() {
    var k = apiAnahtarOku();
    if (k) {
      apiDurum.textContent = "API anahtarı kayıtlı (Whisper hazır). Anahtar bu cihazda saklanır; repoya yazılmaz.";
      apiInput.placeholder = "•••••••• (kayıtlı — değiştirmek için yeni yapıştırın)";
    } else {
      apiDurum.textContent = "Ses tanıma için API anahtarı girin (Whisper). Yoksa chip veya yazı kullanın.";
      apiInput.placeholder = "sk-… (yalnız bu tarayıcıda saklanır)";
    }
  }
  apiKaydet.addEventListener("click", function () {
    var v = (apiInput.value || "").trim();
    if (!v) {
      apiDurum.textContent = "Ses tanıma için API anahtarı girin.";
      apiInput.focus();
      return;
    }
    apiAnahtarYaz(v);
    apiInput.value = "";
    apiDurumGuncelle();
    durumYaz("API anahtarı kaydedildi. Mikrofon artık Whisper kullanır.");
  });
  apiSil.addEventListener("click", function () {
    apiAnahtarYaz("");
    apiInput.value = "";
    apiDurumGuncelle();
    durumYaz("API anahtarı silindi.");
  });
  apiDurumGuncelle();

  /* ——— STT: Whisper (MediaRecorder) veya Web Speech ——— */
  var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognition = null;
  var dinliyor = false;
  var micManuelDurdur = false;
  var dinleZamanlayici = null;
  var micStream = null;
  var mediaRecorder = null;
  var kayitParcalari = [];
  var whisperMod = false;

  function micStreamKapat() {
    if (!micStream) return;
    try {
      micStream.getTracks().forEach(function (t) { t.stop(); });
    } catch (e) { /* */ }
    micStream = null;
  }

  function dinlemeyiDurdur() {
    dinliyor = false;
    micManuelDurdur = true;
    micBtn.setAttribute("aria-pressed", "false");
    if (dinleZamanlayici) {
      clearTimeout(dinleZamanlayici);
      dinleZamanlayici = null;
    }
    if (mediaRecorder && mediaRecorder.state === "recording") {
      try { mediaRecorder.stop(); } catch (e0) { /* */ }
    }
    mediaRecorder = null;
    kayitParcalari = [];
    whisperMod = false;
    micStreamKapat();
    if (recognition) {
      try { recognition.abort(); } catch (e1) {
        try { recognition.stop(); } catch (e2) { /* */ }
      }
    }
  }

  function anahtarAlaninaGit(msg) {
    durumYaz(msg || "Ses tanıma için API anahtarı girin.");
    apiDurum.textContent = msg || "Ses tanıma için API anahtarı girin (Kaydet).";
    try {
      document.getElementById("asistan-api").scrollIntoView({ block: "nearest" });
    } catch (e) { /* */ }
    try { apiInput.focus(); } catch (e2) { /* */ }
  }

  function sttMesajNetwork() {
    anahtarAlaninaGit("Web Speech çalışmıyor. Whisper için API anahtarı girin — veya chip/yazı kullanın (chip anahtarsız çalışır).");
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

  function whisperGonder(blob) {
    var key = apiAnahtarOku();
    if (!key) {
      durumYaz("Ses tanıma için API anahtarı girin.");
      return;
    }
    if (!blob || !blob.size) {
      durumYaz("Kayıt boş. Tekrar deneyin veya chip/yazı kullanın.");
      return;
    }
    durumYaz("Whisper ile çözülüyor…");
    var fd = new FormData();
    var uzanti = (blob.type || "").indexOf("mp4") !== -1 ? "mp4" : "webm";
    fd.append("file", blob, "soru." + uzanti);
    fd.append("model", "whisper-1");
    fd.append("language", "tr");
    fd.append("response_format", "json");
    fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: "Bearer " + key },
      body: fd
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        try { data = JSON.parse(txt); } catch (e) { data = null; }
        if (!res.ok) {
          var msg = (data && (data.error && data.error.message)) || txt || res.statusText;
          throw new Error(msg || ("HTTP " + res.status));
        }
        return data;
      });
    }).then(function (data) {
      var metin = (data && data.text) ? String(data.text).trim() : "";
      if (!metin) {
        durumYaz("Whisper metin üretemedi. Chip veya yazı kullanın.");
        return;
      }
      input.value = metin;
      durumYaz("Whisper: «" + metin + "»");
      sor(metin);
      input.value = "";
    }).catch(function (err) {
      var m = (err && err.message) ? err.message : String(err);
      if (/Failed to fetch|NetworkError|CORS/i.test(m)) {
        durumYaz("Tarayıcı OpenAI’ye bağlanamadı (ağ/CORS). Chip veya yazı kullanın; anahtar yine localStorage’da.");
      } else if (/Incorrect API key|invalid_api_key|401/i.test(m)) {
        durumYaz("API anahtarı geçersiz. Yeni anahtar kaydedin.");
      } else {
        durumYaz("Whisper hatası: " + m.slice(0, 160) + " — chip veya yazı kullanın.");
      }
    });
  }

  function whisperKayitBitir() {
    if (!mediaRecorder) return;
    if (mediaRecorder.state === "recording") {
      try { mediaRecorder.stop(); } catch (e) { /* */ }
    }
  }

  function whisperBaslat() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      durumYaz("Bu tarayıcıda MediaRecorder yok. Chip veya yazı kullanın.");
      return;
    }
    var key = apiAnahtarOku();
    if (!key) {
      durumYaz("Ses tanıma için API anahtarı girin.");
      apiDurum.textContent = "Ses tanıma için API anahtarı girin (Kaydet’e basın).";
      try {
        document.getElementById("asistan-api").scrollIntoView({ block: "nearest" });
      } catch (e) { /* */ }
      apiInput.focus();
      return;
    }
    micManuelDurdur = false;
    whisperMod = true;
    kayitParcalari = [];
    input.value = "";
    durumYaz("Mikrofon izni… Whisper kaydı başlayacak. Bitirmek için Mikrofon’a tekrar basın.");
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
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
        micBtn.setAttribute("aria-pressed", "false");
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
        /* Panel kapatıldı / iptal: Whisper’a gönderme */
        if (micManuelDurdur) return;
        var blob = new Blob(parcalar, { type: tip });
        if (blob.size < 800) {
          durumYaz("Kayıt çok kısa. Tekrar deneyin veya chip/yazı kullanın.");
          return;
        }
        whisperGonder(blob);
      };
      mediaRecorder.start(250);
      dinliyor = true;
      micBtn.setAttribute("aria-pressed", "true");
      durumYaz("Whisper kaydı: konuşun, bitince Mikrofon’a tekrar basın (en fazla ~12 sn).");
      if (dinleZamanlayici) clearTimeout(dinleZamanlayici);
      dinleZamanlayici = setTimeout(function () {
        if (mediaRecorder && mediaRecorder.state === "recording") whisperKayitBitir();
      }, 12000);
    }).catch(function () {
      whisperMod = false;
      dinliyor = false;
      micBtn.setAttribute("aria-pressed", "false");
      durumYaz("Mikrofon izni yok. Chip veya yazı kullanın.");
    });
  }

  function recognitionBaslat() {
    if (!recognition) return;
    try {
      recognition.start();
    } catch (e) {
      sttMesajNetwork();
      micBtn.setAttribute("aria-pressed", "false");
      dinliyor = false;
      micStreamKapat();
    }
  }

  function webSpeechBaslat() {
    if (!recognition) {
      durumYaz("Ses tanıma için API anahtarı girin (Whisper) veya chip/yazı kullanın.");
      apiInput.focus();
      return;
    }
    micManuelDurdur = false;
    whisperMod = false;
    input.value = "";
    durumYaz("API anahtarı yok — Web Speech deneniyor…");
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        micStream = stream;
        recognitionBaslat();
      }).catch(function () {
        durumYaz("Mikrofon izni yok. Chip veya yazı kullanın.");
        micBtn.setAttribute("aria-pressed", "false");
        dinliyor = false;
      });
    } else {
      recognitionBaslat();
    }
  }

  function sttBaslat() {
    if (apiAnahtarOku()) whisperBaslat();
    else webSpeechBaslat();
  }

  if (Recognition) {
    recognition = new Recognition();
    recognition.lang = "tr-TR";
    recognition.interimResults = true;
    recognition.maxAlternatives = 5;
    recognition.continuous = true;

    recognition.onstart = function () {
      dinliyor = true;
      micBtn.setAttribute("aria-pressed", "true");
      durumYaz("Web Speech dinliyor… Kaliteli tanıma için API anahtarı (Whisper) önerilir.");
      if (dinleZamanlayici) clearTimeout(dinleZamanlayici);
      dinleZamanlayici = setTimeout(function () {
        if (!dinliyor || whisperMod) return;
        if (input.value.trim()) {
          try { recognition.stop(); } catch (e) { /* */ }
          return;
        }
        dinlemeyiDurdur();
        durumYaz("Web Speech metin üretmedi. Ses tanıma için API anahtarı girin veya chip/yazı kullanın.");
      }, 6000);
    };
    recognition.onerror = function (ev) {
      var kod = ev && ev.error;
      if (kod === "aborted" || whisperMod) return;
      if (kod === "no-speech" && input.value.trim()) return;
      dinliyor = false;
      micBtn.setAttribute("aria-pressed", "false");
      micStreamKapat();
      if (dinleZamanlayici) {
        clearTimeout(dinleZamanlayici);
        dinleZamanlayici = null;
      }
      if (kod === "not-allowed") durumYaz("Mikrofon izni yok. Chip veya yazı kullanın.");
      else if (kod === "no-speech") durumYaz("Ses algılanamadı. API anahtarı (Whisper) veya chip/yazı kullanın.");
      else sttMesajNetwork();
    };
    recognition.onend = function () {
      if (whisperMod) return;
      dinliyor = false;
      micBtn.setAttribute("aria-pressed", "false");
      micStreamKapat();
      if (dinleZamanlayici) {
        clearTimeout(dinleZamanlayici);
        dinleZamanlayici = null;
      }
      if (micManuelDurdur) return;
      if (input.value.trim()) {
        durumYaz("Algılanan metin kutuda. Gönder’e basabilirsiniz.");
        input.focus();
        input.select();
      } else if (!panel.hidden) {
        sttMesajNetwork();
      }
    };
    recognition.onresult = function (ev) {
      if (whisperMod) return;
      var interim = "";
      var finalChunk = "";
      var i, res;
      for (i = 0; i < ev.results.length; i++) {
        res = ev.results[i];
        if (res.isFinal) {
          finalChunk += (enIyiTanima(res) || (res[0] && res[0].transcript) || "") + " ";
        } else {
          interim += (res[0] && res[0].transcript) || "";
        }
      }
      if (finalChunk.trim()) {
        input.value = finalChunk.trim();
        durumYaz("Tanıma: «" + input.value + "».");
        try { recognition.stop(); } catch (e) { /* */ }
      } else if (interim) {
        input.value = interim;
        durumYaz("Dinleniyor: «" + interim + "»…");
      }
    };
  }

  micBtn.addEventListener("click", function () {
    if (dinliyor) {
      if (whisperMod && mediaRecorder && mediaRecorder.state === "recording") {
        micManuelDurdur = false;
        whisperKayitBitir();
        durumYaz("Kayıt bitti, Whisper’a gönderiliyor…");
        return;
      }
      dinlemeyiDurdur();
      durumYaz(input.value.trim()
        ? "Dinleme durdu. Metni düzeltip Gönder’e basın."
        : "Dinleme durdu. Chip veya yazı kullanın.");
      return;
    }
    sttBaslat();
  });

  if (!Recognition && !(navigator.mediaDevices && window.MediaRecorder)) {
    micBtn.disabled = true;
    micBtn.setAttribute("aria-label", "Mikrofon bu tarayıcıda yok");
  }

  if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
    window.speechSynthesis.addEventListener("voiceschanged", function () {});
  }
})();
