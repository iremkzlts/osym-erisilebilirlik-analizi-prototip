/* TR→EN sözlük + regex — i18n.js tarafından kullanılır */
(function (global) {
  "use strict";

  var AY = {
    "Ocak": "January", "Şubat": "February", "Mart": "March", "Nisan": "April",
    "Mayıs": "May", "Haziran": "June", "Temmuz": "July", "Ağustos": "August",
    "Eylül": "September", "Ekim": "October", "Kasım": "November", "Aralık": "December"
  };

  /* Uzun ifadeler önce (sıralama cevirMetin içinde) */
  var MAP = {
    "Ölçme, Seçme ve Yerleştirme Merkezi": "Measuring, Selection and Placement Center",
    "Yükseköğretim Kurumları Sınavı": "Higher Education Institutions Exam",
    "Kamu Personel Seçme Sınavı": "Public Personnel Selection Exam",
    "Akademik Personel ve Lisansüstü Eğitimi Giriş Sınavı": "Academic Personnel and Graduate Education Entrance Exam",
    "Yabancı Dil Bilgisi Seviye Tespit Sınavı": "Foreign Language Proficiency Exam",
    "Dikey Geçiş Sınavı": "Vertical Transfer Exam",
    "Yükseköğretim Kurumları Yabancı Dil Sınavı": "Higher Education Institutions Foreign Language Exam",
    "Engelli Kamu Personeli Seçme Sınavı": "Disabled Public Personnel Selection Exam",
    "Aday İşlemleri Sistemi": "Candidate Services System",
    "Aday İşlemleri (AİS)": "Candidate Services (AIS)",
    "Görevli İşlemleri (GİS)": "Staff Services (GIS)",
    "Görevli İşlemleri": "Staff Services",
    "Ödeme İşlemleri": "Payment Services",
    "Sonuç Açıklama": "Results Publication",
    "Sonuç Belgesi Doğrulama": "Verify Result Document",
    "Yasaklı ve İzinli Belgeler": "Prohibited and Allowed Items",
    "Dilekçe Hakkında": "About Petitions",
    "Şifremi Unuttum": "Forgot Password",
    "Eşdeğerlikler": "Equivalences",
    "Hakkımızda": "About Us",
    "Mevzuat": "Legislation",
    "Sınav Takvimi": "Exam Calendar",
    "Tüm Sınavlar": "All Exams",
    "Tüm sınav takvimi": "Full exam calendar",
    "Tüm duyurular": "All announcements",
    "Yaklaşan sınavlar": "Upcoming exams",
    "e-Sınav Merkezleri": "e-Exam Centres",
    "Ankara/Esenboğa e-Sınav Merkezi": "Ankara/Esenboğa e-Exam Centre",
    "İstanbul e-Sınav Merkezi": "Istanbul e-Exam Centre",
    "İzmir e-Sınav Merkezi": "Izmir e-Exam Centre",
    "Adana e-Sınav Merkezi": "Adana e-Exam Centre",
    "Bu bölüm bu prototipte incelenmemiştir.": "This section was not reviewed in this prototype.",
    "Bu menüde yalnızca Aday İşlemleri (AİS) bu prototipte incelendi; diğerleri kapsam dışıdır.": "Only Candidate Services (AIS) was reviewed in this prototype; other items are out of scope.",
    "Bu sayfa ders projesi için hazırlanmış bir prototiptir, resmî ÖSYM sitesi değildir.": "This page is a course prototype, not the official ÖSYM website.",
    "Bu sayfa Dijital Erişilebilirlik dersi için hazırlanmış bir AİS prototipidir. Resmi ÖSYM AİS’i değildir.": "This is an AIS prototype for the Digital Accessibility course. It is not the official ÖSYM AIS.",
    "Arama bu prototipte sonuç üretmez. Duyurular ve sınav takvimi sayfalarını kullanın.": "Search does not return results in this prototype. Use Announcements and Exam Calendar.",
    "Ana içeriğe geç": "Skip to main content",
    "Sayfanın başına dön": "Back to top",
    "Sitede ara": "Search the site",
    "Önceki duyuru": "Previous announcement",
    "Sonraki duyuru": "Next announcement",
    "Duyuruları oynat": "Play announcements",
    "Duyuruları durdur": "Pause announcements",
    "Sınavlar": "Exams",
    "Duyurular": "Announcements",
    "İletişim": "Contact",
    "İLETİŞİM": "CONTACT",
    "DUYURULAR": "ANNOUNCEMENTS",
    "KURUMSAL": "ABOUT",
    "E-İŞLEMLER": "E-SERVICES",
    "SINAVLAR": "EXAMS",
    "Menü": "Menu",
    "Arama": "Search",
    "Ara": "Search",
    "Prototip": "Prototype",
    "Giriş Yap": "Sign in",
    "Sisteme giriş": "System sign-in",
    "Sisteme Giriş": "System sign-in",
    "e-Devlet ile Giriş Yap": "Sign in with e-Government",
    "e-Devlet ile Kayıt Ol": "Register with e-Government",
    "İşlem Takvimi": "Transaction calendar",
    "Güncel İşlemler": "Current transactions",
    "Güncel işlemler listesi": "Current transactions list",
    "Tüm İşlemler": "All transactions",
    "İşlem tipi": "Transaction type",
    "İşlem Tipi": "Transaction type",
    "İşlem Tarihleri": "Transaction dates",
    "Sınav / Tercih Adı": "Exam / Preference name",
    "Sınav türü": "Exam type",
    "Başvuru": "Application",
    "Sınav tarihi": "Exam date",
    "Sınavın Tarihi": "Exam date",
    "Başvuru tarihi": "Application date",
    "Doğum tarihi": "Date of birth",
    "Son Gün": "Last day",
    "Tamamlandı": "Completed",
    "Kapandı": "Closed",
    "Görüntüleme Başladı": "Viewing started",
    "Sonuç Görüntüleme": "View results",
    "Cevap Kağıdı Görüntüleme": "View answer sheet",
    "Temel Soru Kitapçığı Görüntüleme": "View basic question booklet",
    "Sonuç ve tercih": "Results and preferences",
    "Sınav başvurusu": "Exam application",
    "Kayıt listele": "List records",
    "Aramanızla eşleşen işlem bulunamadı.": "No transactions matched your search.",
    "Bu bir prototiptir; kimlik veya şifre bilgisi gönderilmez ve kaydedilmez.": "This is a prototype; ID or password is not sent or stored.",
    "Giriş denemesi prototipte tamamlandı. Veri gönderilmedi.": "Sign-in attempt completed in the prototype. No data was sent.",
    "e-Devlet girişi bu prototipte simüle edilir; veri gönderilmez.": "e-Government sign-in is simulated; no data is sent.",
    "e-Devlet kaydı bu prototipte simüle edilir; veri gönderilmez.": "e-Government registration is simulated; no data is sent.",
    "Herhangi bir örnek şifre yeterlidir.": "Any sample password is enough.",
    "Bize yazın": "Write to us",
    "Konu seçin": "Select a topic",
    "İl seçin": "Select a province",
    "Uyruk seçin": "Select nationality",
    "Telefon numarası": "Phone number",
    "Telefon ülke kodu": "Phone country code",
    "İletişim tercihi": "Contact preference",
    "Çağrı Merkezi:": "Call centre:",
    "Çağrı merkezi çalışma saatleri (örnek)": "Call centre hours (sample)",
    "Hafta içi": "Weekdays",
    "Bilgi Edinme (CİMER)": "Right to information (CİMER)",
    "Erişilebilirlik sorunu bildir": "Report an accessibility issue",
    "Erişilebilirlik geri bildirimi": "Accessibility feedback",
    "Dokümanlar": "Documents",
    "Kılavuzlar": "Guides",
    "Önemli": "Important",
    "Yazdır": "Print",
    "Kaydet": "Save",
    "Gönder": "Send",
    "Başlat": "Start",
    "Vazgeç": "Cancel",
    "Bitir": "End",
    "Kapat": "Close",
    "Güncelle": "Update",
    "Açık": "On",
    "Kapalı": "Off",
    "Navigasyon": "Navigation",
    "Renk": "Colour",
    "Özel Mod": "Special mode",
    "İçerik Ayarları": "Content settings",
    "Sesli okuma": "Spoken reading",
    "Sayfayı sesli oku": "Read page aloud",
    "Seçili metni oku": "Read selection",
    "Okumayı duraklat": "Pause reading",
    "Okumayı sürdür": "Resume reading",
    "Okumayı durdur": "Stop reading",
    "Seçimleri Temizle": "Clear selections",
    "Erişilebilirlik menüsü": "Accessibility menu",
    "Erişilebilirlik menüsünü aç": "Open accessibility menu",
    "Kısayol: Alt + Shift + E": "Shortcut: Alt + Shift + E",
    "Satır aralığı": "Line spacing",
    "Metin boyutu": "Text size",
    "Büyük imleç": "Large cursor",
    "Resimleri gizle": "Hide images",
    "Animasyonları durdur": "Stop animations",
    "Fontlar": "Fonts",
    "Harf aralığı": "Letter spacing",
    "Metni sola hizala": "Align text left",
    "Okuma kılavuzu": "Reading guide",
    "Okuma maskesi": "Reading mask",
    "Bağlantıları vurgula": "Highlight links",
    "Odak vurgusu": "Focus highlight",
    "Monokrom": "Monochrome",
    "Doygunluk": "Saturation",
    "Kontrast +": "Contrast +",
    "Parlaklık": "Brightness",
    "Koyu mod": "Dark mode",
    "Nöbet Güvenli Profil": "Seizure Safe Profile",
    "Kısıtlı Görme Profili": "Low Vision Profile",
    "Görme Engelli Profili": "Blind Profile",
    "İşitme Engelli Profili": "Deaf / Hard of Hearing Profile",
    "Disleksi Profili": "Dyslexia Profile",
    "Yaşlılık Profili": "Senior Profile",
    "DEHB/Odak Profili": "ADHD / Focus Profile",
    "Animasyonu durdurur, otomatik slaytı keser ve doygunluğu azaltır.": "Stops animation, cuts auto-slide, and lowers saturation.",
    "Metin boyutunu bir kademe büyütür, kontrastı ve odak çizgisini güçlendirir.": "Increases text size one step and strengthens contrast and focus outline.",
    "Ekran okuyucunun yerini tutmaz. NVDA, VoiceOver veya bu menüdeki Sesli okuma bölümünü kullanın.": "Does not replace a screen reader. Use NVDA, VoiceOver, or Spoken reading in this menu.",
    "Asistan sesli yanıtını kapatır ve Türk İşaret Dili (TİD) görüntülü destek düğmesini vurgular. Gerçek kamera açılmaz.": "Turns off assistant spoken reply and highlights the TİD video support button. Camera is not opened.",
    "Harf ve satır aralığını açar, metni sola hizalar, okuma kılavuzunu açar.": "Increases letter/line spacing, left-aligns text, opens reading guide.",
    "Metni ve satır aralığını büyütür, imleci büyütür, bağlantıları vurgular.": "Larger text and line spacing, bigger cursor, highlighted links.",
    "Animasyonu durdurur ve okuma maskesini açar.": "Stops animation and opens reading mask.",
    "NVDA ve VoiceOver işletim sistemindedir, sayfaya gömülmez. Bu düğmeler tarayıcının Türkçe sesini yalnızca siz isteyince başlatır.": "NVDA and VoiceOver are part of the OS, not embedded. These buttons start the browser voice only when you ask.",
    "Ayarlar sıfırlandı": "Settings reset",
    "Kapsam dışı sayfa": "Out-of-scope page",
    "Bilgi sayfası": "Information page",
    "ÖSYM prototipi": "ÖSYM prototype",
    "ÖSYM prototipi ana sayfasına git": "Go to ÖSYM prototype home",
    "ÖSYM resmî sitesine git…": "Go to official ÖSYM site…",
    "ÖSYM YouTube kanalı": "ÖSYM YouTube channel",
    "ÖSYM Instagram hesabı": "ÖSYM Instagram account",
    "ÖSYM X (Twitter) hesabı": "ÖSYM X (Twitter) account",
    "İletişim sayfasına git": "Go to contact page",
    "İletişim yönlendirme": "Contact redirect",
    "İletişim bilgileri": "Contact details",
    "Engelli adaylar için iletişim": "Contact for candidates with disabilities",
    "Engelli aday düzenlemeleri": "Arrangements for candidates with disabilities",
    "Hangi engel için ne var?": "What is available for which disability?",
    "Adresler örnektir.": "Addresses are samples.",
    "Ulaşım": "Transport",
    "Diğer": "Other",
    "Sınav": "Exam",
    "Sonuç": "Result",
    "Şifre": "Password",
    "Görme": "Vision",
    "İşitme": "Hearing",
    "Bilişsel ve nöbet": "Cognitive and seizure",
    "Canlı destek": "Live support",
    "Sesli yanıt: açık": "Spoken reply: on",
    "Sesli yanıt: kapalı": "Spoken reply: off",
    "Sesli yanıt açık": "Spoken reply on",
    "Sesli yanıt kapalı": "Spoken reply off",
    "Gelişmiş — Groq ses tanıma": "Advanced — Groq speech recognition",
    "Groq API anahtarı": "Groq API key",
    "Anahtarı sil (nadiren)": "Delete key (rarely)",
    "Kayıtlı anahtarı sil": "Delete saved key",
    "Yeni anahtar (isteğe bağlı)": "New key (optional)",
    "Groq anahtarı bu tarayıcıda kayıtlı (okul demosu — silinmez).": "Groq key is saved in this browser (school demo — not auto-deleted).",
    "Henüz anahtar yok — yukarıdaki linkten alıp Kaydet’e basın.": "No key yet — get one from the link above and press Save.",
    "Türk İşaret Dili ile görüntülü destek": "Video support in Turkish Sign Language (TİD)",
    "Tercüman bağlanıyor…": "Connecting to interpreter…",
    "Tercüman bağlandı.": "Interpreter connected.",
    "Prototip: gerçek görüşme yapılmaz": "Prototype: no real call takes place",
    "Çalışma saatleri:": "Hours:",
    "Kamera notu: Bu prototipte tarayıcı kamerası": "Camera note: In this prototype the browser camera",
    "açılmaz": "is not opened",
    "görüntü veya kayıt alınmaz.": "no video is captured.",
    "Yükseköğretim programlarına yerleşmek için yapılan merkezi sınav.": "Central exam for placement into higher education programmes.",
    "Kamu personeli seçme sınavı.": "Public personnel selection exam.",
    "Lisansüstü başvurularında kullanılan sınav.": "Exam used for graduate applications.",
    "Yabancı dil bilgisini ölçen sınav.": "Exam measuring foreign language proficiency.",
    "Önlisans mezunlarının lisans programlarına dikey geçiş sınavı.": "Vertical transfer exam for associate-degree graduates into bachelor programmes.",
    "Yükseköğretim kurumları yabancı dil sınavı.": "Foreign language exam for higher education institutions.",
    "Engelli kamu personeli seçme sınavı.": "Disabled public personnel selection exam.",
    "YKS tarihine git": "Go to YKS date",
    "KPSS tarihine git": "Go to KPSS date",
    "ALES tarihine git": "Go to ALES date",
    "YDS tarihine git": "Go to YDS date",
    "DGS tarihine git": "Go to DGS date",
    "YÖKDİL tarihine git": "Go to YÖKDİL date",
    "EKPSS tarihine git": "Go to EKPSS date",
    "2026 Sınav Takvimi": "2026 Exam Calendar",
    "2026 takviminde 7 sınav listeleniyor.": "7 exams are listed in the 2026 calendar.",
    "2026 duyuruları listeleniyor.": "2026 announcements are listed.",
    "e-TEP 2026/4: Sınav Sonuçları Açıklandı": "e-TEP 2026/4: Exam results announced",
    "2026-YDS/2: Sınav Sonuçları Açıklandı": "2026-YDS/2: Exam results announced",
    "2026-TUS 2. Dönem: Ek Yerleştirme Sonuçları Açıklandı": "2026-TUS Period 2: Additional placement results announced",
    "2027-Kaymakamlık Sınavı: Başvuruların Alınması": "2027 District Governor Exam: Applications open",
    "Detay: e-TEP 2026/4 sonuçları": "Detail: e-TEP 2026/4 results",
    "Detay: 2026-YDS/2 sonuçları": "Detail: 2026-YDS/2 results",
    "Detay: 2027-Kaymakamlık başvuruları": "Detail: 2027 District Governor applications",
    "Yalnızca adınızı yazın.": "Enter only your first name.",
    "Yalnızca soyadınızı yazın.": "Enter only your last name.",
    "Listeden bir konu seçin.": "Select a topic from the list.",
    "Listeden uyruğunuzu seçin.": "Select your nationality from the list.",
    "Türkiye’de bulunduğunuz ili seçin.": "Select the province where you are in Türkiye.",
    "En az 10, en çok 1000 karakter.": "At least 10, at most 1000 characters.",
    "Devam etmek için kutuyu işaretleyin.": "Check the box to continue.",
    "ornek@alan.com biçiminde yazın.": "Use the form example@domain.com.",
    "Örnek: 05xx xxx xx xx.": "Example: 05xx xxx xx xx.",
    "Örnek: +90": "Example: +90",
    "(telefonu seçtiyseniz zorunlu)": "(required if you chose phone)",
    "(dış sitede açılır)": "(opens on an external site)",
    "(resmî sitede açılır)": "(opens on the official site)",
    "(ÖSYM resmî sitesinde açılır)": "(opens on the official ÖSYM site)",
    "Geçmiş tercih işlemi örneğidir.": "Sample past preference transaction.",
    "Geçmiş başvuru dönemi örneğidir.": "Sample past application period.",
    "Geçmiş işlem örneği. Resmi sonuç bu prototipte gösterilmez.": "Sample past transaction. Official results are not shown in this prototype.",
    "AİS Ana Sayfa": "AIS Home",
    "AİS prototip sayfası": "AIS prototype page",
    "YU No Talep Formu": "YU No Request Form",
    "Dil: ": "Language: ",
    "English (prototipte yok)": "English",
    "العربية (prototipte yok)": "العربية (not in prototype)"
  };

  var KEYS = Object.keys(MAP).sort(function (a, b) { return b.length - a.length; });

  function ayCevir(s) {
    return s.replace(
      /\b(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)\b/g,
      function (m) { return AY[m] || m; }
    );
  }

  function regexCevir(s) {
    var t = s;
    t = t.replace(/Başvuru tarihi/gi, "Application date");
    t = t.replace(/Sınav tarihi/gi, "Exam date");
    t = t.replace(/Sınavın Tarihi/gi, "Exam date");
    t = t.replace(/(\d+)\s*duyuru/gi, "$1 announcements");
    t = t.replace(/(\d+)\s*sınav/gi, "$1 exams");
    t = t.replace(/(\d+)\s*kayıt/gi, "$1 records");
    t = t.replace(/\baçıldı\b/gi, "opened");
    t = t.replace(/\bkapatıldı\b/gi, "closed");
    t = t.replace(/\baçıldı\b/gi, "opened");
    t = t.replace(/kapsam dışı/gi, "out of scope");
    t = t.replace(/ÖSYM prototipi\s*\|\s*/g, "ÖSYM prototype | ");
    t = t.replace(/Ana sayfa/g, "Home");
    t = t.replace(/Duyurular/g, "Announcements");
    t = t.replace(/İletişim/g, "Contact");
    t = t.replace(/Sınav Takvimi/g, "Exam Calendar");
    t = t.replace(/Aday İşlemleri Sistemi/g, "Candidate Services System");
    t = t.replace(/YU No Talep Formu/g, "YU No Request Form");
    t = t.replace(/Kapsam dışı sayfa/g, "Out-of-scope page");
    t = ayCevir(t);
    return t;
  }

  function cevirMetin(ham) {
    if (ham == null) return ham;
    var s = String(ham);
    if (!s.trim()) return s;
    /* Dil listesindeki Türkçe etiketi koru */
    if (s.trim() === "Türkçe") return s;
    var lead = s.match(/^\s*/)[0];
    var trail = s.match(/\s*$/)[0];
    var mid = s.slice(lead.length, s.length - trail.length);
    if (MAP[mid] != null) return lead + MAP[mid] + trail;
    var i;
    for (i = 0; i < KEYS.length; i++) {
      if (mid.indexOf(KEYS[i]) !== -1) {
        mid = mid.split(KEYS[i]).join(MAP[KEYS[i]]);
      }
    }
    mid = regexCevir(mid);
    return lead + mid + trail;
  }

  var ATTRIBUTLAR = ["aria-label", "placeholder", "title", "alt"];

  function atla(el) {
    if (!el || el.nodeType !== 1) return true;
    var tag = el.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "CODE" || tag === "PRE") return true;
    if (el.closest && el.closest(".dil-sec[data-dil='tr']")) return true;
    if (el.getAttribute && el.getAttribute("data-no-i18n") === "1") return true;
    if (el.classList && el.classList.contains("dil-sec") && el.getAttribute("data-dil") === "tr") return true;
    return false;
  }

  function cevirOznitelikler(el) {
    var a, v, nv;
    for (a = 0; a < ATTRIBUTLAR.length; a++) {
      v = el.getAttribute(ATTRIBUTLAR[a]);
      if (!v) continue;
      nv = cevirMetin(v);
      if (nv !== v) el.setAttribute(ATTRIBUTLAR[a], nv);
    }
  }

  function cevirAgac(kok) {
    if (!kok) return;
    if (kok.nodeType === 1) {
      if (atla(kok)) return;
      cevirOznitelikler(kok);
    }
    var walker = document.createTreeWalker(
      kok,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (n) {
          if (n.nodeType === 3) {
            var p = n.parentElement;
            if (p && atla(p)) return NodeFilter.FILTER_REJECT;
            if (p && (p.tagName === "SCRIPT" || p.tagName === "STYLE")) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          }
          if (atla(n)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) {
        var once = node.nodeValue;
        var sonra = cevirMetin(once);
        if (sonra !== once) node.nodeValue = sonra;
      } else if (node.nodeType === 1) {
        cevirOznitelikler(node);
      }
    }
    if (kok === document.body || kok === document.documentElement) {
      document.title = cevirMetin(document.title);
    }
  }

  global.osymCeviriEn = {
    map: MAP,
    cevirMetin: cevirMetin,
    cevirAgac: cevirAgac,
    ayCevir: ayCevir
  };
})(typeof window !== "undefined" ? window : this);
