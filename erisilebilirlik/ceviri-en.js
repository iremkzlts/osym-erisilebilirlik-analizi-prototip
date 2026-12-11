/* TR→EN sözlük — yalnızca tam metin eşleşmesi + ^...$ kalıpları (parça/replace yok) */
(function (global) {
  "use strict";

  var AY = {
    "Ocak": "January", "Şubat": "February", "Mart": "March", "Nisan": "April",
    "Mayıs": "May", "Haziran": "June", "Temmuz": "July", "Ağustos": "August",
    "Eylül": "September", "Ekim": "October", "Kasım": "November", "Aralık": "December"
  };
  var AY_RE = "Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık";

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
    "Aday İşlemleri": "Candidate Services",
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
    "Ankara/Esenboğa merkezini haritada göster (yeni sekmede açılır)": "Show Ankara/Esenboğa centre on the map (opens in a new tab)",
    "İstanbul merkezini haritada göster (yeni sekmede açılır)": "Show Istanbul centre on the map (opens in a new tab)",
    "İzmir merkezini haritada göster (yeni sekmede açılır)": "Show Izmir centre on the map (opens in a new tab)",
    "Adana merkezini haritada göster (yeni sekmede açılır)": "Show Adana centre on the map (opens in a new tab)",
    "Bu bölüm bu prototipte incelenmemiştir.": "This section was not reviewed in this prototype.",
    "Bu menüde yalnızca Aday İşlemleri (AİS) bu prototipte incelendi; diğerleri kapsam dışıdır.": "Only Candidate Services (AIS) was reviewed in this prototype; other items are out of scope.",
    "Bu sayfa ders projesi için hazırlanmış bir prototiptir, resmî ÖSYM sitesi değildir.": "This page is a course prototype, not the official ÖSYM website.",
    "Bu sayfa Dijital Erişilebilirlik dersi için hazırlanmış bir AİS prototipidir. Resmi ÖSYM AİS’i değildir.": "This is an AIS prototype for the Digital Accessibility course. It is not the official ÖSYM AIS.",
    "Bu sayfa Dijital Erişilebilirlik dersi için hazırlanmış bir prototiptir. Resmi ÖSYM sitesi değildir, başvuru almaz ve kişisel sonuç göstermez.": "This page is a Digital Accessibility course prototype. It is not the official ÖSYM site, does not take applications, and does not show personal results.",
    "Bu sayfa Dijital Erişilebilirlik dersi için hazırlanmış bir prototiptir. Resmi ÖSYM sitesi değildir.": "This page is a Digital Accessibility course prototype. It is not the official ÖSYM website.",
    "Bu sayfa Dijital Erişilebilirlik dersi için hazırlanmış bir prototiptir. Form bir sunucuya gönderilmez.": "This page is a Digital Accessibility course prototype. The form is not sent to a server.",
    "Tarihler örnektir. Resmi takvim için osym.gov.tr kullanılmalıdır.": "Dates are samples. Use osym.gov.tr for the official calendar.",
    "Görevli, ödeme ve sonuç işlemleri bu erişilebilirlik prototipinde yer almıyor; ilgili bağlantılar bilgi sayfasına gider.": "Staff, payment and results services are not included in this accessibility prototype; related links go to an information page.",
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
    "İşlem tipi:": "Transaction type:",
    "İşlem Tarihleri": "Transaction dates",
    "İşlem tarihleri:": "Transaction dates:",
    "Sınav / Tercih Adı": "Exam / Preference name",
    "Sınav türü": "Exam type",
    "Başvuru": "Application",
    "Sınav tarihi": "Exam date",
    "Sınav tarihi:": "Exam date:",
    "Sınavın Tarihi": "Exam date",
    "Başvuru tarihi": "Application date",
    "Doğum tarihi": "Date of birth",
    "Son Gün": "Last day",
    "Tamamlandı": "Completed",
    "Kapandı": "Closed",
    "Görüntüleme Başladı": "Viewing started",
    "Devam Ediyor": "In progress",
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
    "11 haneli örnek numara yazabilirsiniz; sunucuya gitmez.": "You may enter an 11-digit sample number; it is not sent to a server.",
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
    "Cumartesi": "Saturday",
    "Pazar": "Sunday",
    "Gün": "Day",
    "Saat": "Hours",
    "Yıl": "Year",
    "Anahtar kelime": "Keyword",
    "Bilgi Edinme (CİMER)": "Right to information (CİMER)",
    "Erişilebilirlik sorunu bildir": "Report an accessibility issue",
    "Erişilebilirlik geri bildirimi": "Accessibility feedback",
    "Dokümanlar": "Documents",
    "Kılavuzlar": "Guides",
    "Raporlar": "Reports",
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
    "Dayanak WCAG 2.2 AA’dır. Bu sayfa ders prototipidir.": "Based on WCAG 2.2 AA. This page is a course prototype.",
    "Yazı %200’e çıkar, kontrast artar. Ekran okuyucu için başlık ve bağlantı adları tamdır.": "Text scales to 200% and contrast increases. Heading and link names are complete for screen readers.",
    "Bilgi yazıyla durur. Sesli okuma kendiliğinden başlamaz.": "Information stays in writing. Spoken reading does not start by itself.",
    "Bütün işlemler klavyeyle yapılır. Düğmeler en az 44 pikseldir.": "All actions work with the keyboard. Buttons are at least 44 pixels.",
    "Menü her sayfada aynıdır. Kayan duyuru durmuş açılır.": "The menu is the same on every page. The sliding announcement opens paused.",
    "Adresler örnektir.": "Addresses are samples.",
    "Ulaşım": "Transport",
    "Konum": "Location",
    "Dikkat": "Attention",
    "Sosyal medya": "Social media",
    "Sayfalar": "Pages",
    "Telefon:": "Phone:",
    "E-posta (örnek):": "Email (sample):",
    "E-posta": "Email",
    "Ad Soyad": "Full name",
    "Ad": "First name",
    "Soyad": "Last name",
    "Uyruk": "Nationality",
    "İl": "Province",
    "Mesaj": "Message",
    "Konu": "Topic",
    "Telefon": "Phone",
    "Durumu": "Status",
    "Durumu:": "Status:",
    "Detay": "Detail",
    "Yeni": "New",
    "Tercih": "Preference",
    "Hareket": "Mobility",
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
    "2027 Sınav Takvimi": "2027 Exam Calendar",
    "2026 takviminde 7 sınav listeleniyor.": "7 exams are listed in the 2026 calendar.",
    "2026 duyuruları listeleniyor.": "2026 announcements are listed.",
    "Örnek 2026–2027 sınav takvimi. Resmi takvim değildir.": "Sample 2026–2027 exam calendar. Not the official calendar.",
    "Ana sayfada tam takvim yok; son üç tarih aşağıdadır.": "The home page does not list the full calendar; the latest three dates are below.",
    "e-TEP 2026/4: Sınav Sonuçları Açıklandı": "e-TEP 2026/4: Exam results announced",
    "2026-YDS/2: Sınav Sonuçları Açıklandı": "2026-YDS/2: Exam results announced",
    "2026-TUS 2. Dönem: Ek Yerleştirme Sonuçları Açıklandı": "2026-TUS Period 2: Additional placement results announced",
    "2026-TUS 2. Dönem: Ek Yerleştirme Sonuçları": "2026-TUS Period 2: Additional placement results",
    "2027-Kaymakamlık Sınavı: Başvuruların Alınması": "2027 District Governor Exam: Applications open",
    "e-YDS 2026/12 (İngilizce): Başvuruların Alınması": "e-YDS 2026/12 (English): Applications open",
    "2026-İcra: Sınava Giriş Belgeleri Erişime Açıldı": "2026-İcra: Exam admission documents released",
    "Detay: e-TEP 2026/4 sonuçları": "Detail: e-TEP 2026/4 results",
    "Detay: 2026-YDS/2 sonuçları": "Detail: 2026-YDS/2 results",
    "Detay: 2026-TUS ek yerleştirme sonuçları": "Detail: 2026-TUS additional placement results",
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
    "Ülke kodu olmadan yazın. Örnek: 5xx xxx xx xx": "Enter without the country code. Example: 5xx xxx xx xx",
    "GG.AA.YYYY": "DD.MM.YYYY",
    "(telefonu seçtiyseniz zorunlu)": "(required if you chose phone)",
    "(dış sitede açılır)": "(opens on an external site)",
    "(resmî sitede açılır)": "(opens on the official site)",
    "(ÖSYM resmî sitesinde açılır)": "(opens on the official ÖSYM site)",
    "(zorunlu)": "(required)",
    "Geçmiş tercih işlemi örneğidir.": "Sample past preference transaction.",
    "Geçmiş başvuru dönemi örneğidir.": "Sample past application period.",
    "Geçmiş işlem örneği. Resmi sonuç bu prototipte gösterilmez.": "Sample past transaction. Official results are not shown in this prototype.",
    "Cevap kâğıdı görüntüleme dönemi açıktır. Bu satır örnektir; gerçek belge gösterilmez.": "The answer-sheet viewing period is open. This row is a sample; the real document is not shown.",
    "Temel soru kitapçığı görüntüleme devam ediyor. Örnek kayıttır.": "Basic question booklet viewing is ongoing. This is a sample record.",
    "Son gün uyarısı örnektir. Gerçek süre resmi AİS’te duyurulur.": "The last-day warning is a sample. The real period is announced in official AIS.",
    "AİS Ana Sayfa": "AIS Home",
    "AİS prototip sayfası": "AIS prototype page",
    "AİS sayfaları": "AIS pages",
    "YU No Talep Formu": "YU No Request Form",
    "Dil: ": "Language: ",
    "English (prototipte yok)": "English",
    "العربية (prototipte yok)": "العربية (not in prototype)",
    "Ana Sayfa": "Home",
    "Ana sayfa": "Home",
    "Hızlı bağlantılar": "Quick links",
    "Ana menü": "Main menu",
    "Duyuru slaytı": "Announcement carousel",
    "Hızlı erişim": "Quick access",
    "ÖSYM ana sayfa": "ÖSYM home",
    "Küçült": "Minimize",
    "Geri yükle": "Restore",
    "Ses kaydını başlat": "Start voice recording",
    "Ses kaydı (aç / kapat)": "Voice recording (on / off)",
    "Çalışma saatleri tablosu": "Hours table",
    "ÖSYM Bilkent yerleşkesi konum haritası": "ÖSYM Bilkent campus location map",
    "Konum": "Location",
    "Konumu OpenStreetMap’te aç (yeni sekmede açılır)": "Open location in OpenStreetMap (opens in a new tab)",
    "Toplu ulaşım: EGO 110, 111 ve 175 seferleri ve Bilkent Metrosu.": "Public transport: EGO lines 110, 111 and 175, and Bilkent Metro.",
    "Sınav takvimi kart görünümü": "Exam calendar card view",
    "Sınav takvimi tablosu": "Exam calendar table",
    "İşlem takvimi sayfalama": "Transaction calendar pagination",
    "İlk sayfa": "First page",
    "Önceki sayfa": "Previous page",
    "Sonraki sayfa": "Next page",
    "Son sayfa": "Last page",
    "Giriş seçenekleri": "Sign-in options",
    "Uygulamalar": "Applications",
    "Pencere kontrolleri": "Window controls",
    "Örnek sorular": "Sample questions",
    "Canlı destek asistanını aç": "Open live support assistant",
    "Canlı destek asistanını kapat": "Close live support assistant",
    "Normal boyuta geri yükle": "Restore normal size",
    "Mikrofon bu tarayıcıda yok": "Microphone not available in this browser",
    "Dinle": "Listen",
    "Almanya": "Germany",
    "Azerbaycan": "Azerbaijan",
    "Suriye": "Syria",
    "Irak": "Iraq",
    "Bu bir prototip formudur. Girilen bilgiler hiçbir yere gönderilmez ve kaydedilmez.": "This is a prototype form. Entered information is not sent or stored anywhere.",
    "Yıldız yerine alan etiketlerinde": "Instead of asterisks, field labels use",
    "yazar. Pasaport veya kimlik numarası bu prototipte istenmez.": ". Passport or ID numbers are not requested in this prototype.",
    "Bilgilerimin doğru olduğunu ve bu prototip formunun yalnızca ders amaçlı kontrol edildiğini kabul ediyorum.": "I confirm that my information is correct and that this prototype form is checked for course purposes only.",
    "Kişisel verilerimin yalnızca bu prototipte, tarayıcı içinde kontrol edilmesini kabul ediyorum. Veri bir sunucuya gönderilmez.": "I agree that my personal data is checked only in this prototype, inside the browser. Data is not sent to a server.",
    "Adaylar, yeniden belge çıkarılması, sınav sonuçlarının incelenmesi vb. isteklerini sınav kılavuzlarındaki": "Candidates must submit requests such as reissuing documents or reviewing exam results in writing using the",
    "genel amaçlı dilekçe örneğini": "general-purpose petition sample",
    "kullanarak yazılı olarak yapacaklardır.": "in the exam guides.",
    "Erişilebilirlik geri bildirimi": "Accessibility feedback",
    "konuyu “Erişilebilirlik sorunu bildir” olarak seçer. JavaScript kapalıysa formu göndermek yerine üstteki çağrı merkezi numarasını kullanın.": "selects the topic “Report an accessibility issue”. If JavaScript is off, use the call centre number above instead of submitting the form.",
    "İşaret diliyle görüntülü görüşme, ek süre, okuyucu veya büyük punto gibi sınav düzenlemeleri için yukarıdaki çağrı merkezi numarasını arayın ya da konuda “Engelli aday düzenlemeleri”ni seçin.": "For exam arrangements such as sign-language video calls, extra time, a reader or large print, call the centre number above or select “Arrangements for candidates with disabilities” as the topic.",
    "Ad ve soyadı birlikte yazın. Örnek: Ayşe Yılmaz.": "Enter first and last name together. Example: Ayse Yilmaz.",
    "Bu bölüm bu erişilebilirlik prototipinde yer almıyor": "This section is not included in this accessibility prototype",
    "Seçtiğiniz içerik bu prototipte yeniden tasarlanmadı. Aşağıdaki sayfalara dönebilir veya ÖSYM’nin resmî sitesini ziyaret edebilirsiniz.": "The content you selected was not redesigned in this prototype. You can return to the pages below or visit the official ÖSYM website.",
    "ÖSYM resmî sitesine git…": "Go to official ÖSYM site…",
    "Örnek form başarıyla kontrol edildi. Prototip olduğu için veri gönderilmedi.": "Sample form checked successfully. No data was sent because this is a prototype.",
    "Form gönderildi (prototip). Veri bir sunucuya gitmedi.": "Form submitted (prototype). No data was sent to a server.",
    "Lütfen hataları düzeltin.": "Please correct the errors.",
    "Bu alan zorunludur.": "This field is required.",
    "Geçerli bir e-posta yazın.": "Enter a valid email address.",
    "Telefon numarası gerekli.": "Phone number is required.",
    "Mesaj çok kısa.": "Message is too short.",
    "T.C. Kimlik No": "National ID No",
    "2024 - KPSS Lisans": "2024 - KPSS Bachelor",
    "ÖSYM prototipi | Ana sayfa": "ÖSYM prototype | Home",
    "ÖSYM prototipi | Duyurular": "ÖSYM prototype | Announcements",
    "ÖSYM prototipi | Sınav Takvimi": "ÖSYM prototype | Exam Calendar",
    "ÖSYM prototipi | İletişim": "ÖSYM prototype | Contact",
    "ÖSYM prototipi | Aday İşlemleri": "ÖSYM prototype | Candidate Services",
    "ÖSYM prototipi | YU No Talep Formu": "ÖSYM prototype | YU No Request Form",
    "ÖSYM prototipi | Kapsam dışı sayfa": "ÖSYM prototype | Out-of-scope page",
    "Kayıtlı Groq anahtarını bu tarayıcıdan kaldırır. Okul demosu için genelde gerekmez.": "Removes the saved Groq key from this browser. Usually unnecessary for the school demo.",
    "YKS – Yükseköğretim Kurumları Sınavı": "YKS – Higher Education Institutions Exam",
    "KPSS – Kamu Personel Seçme Sınavı": "KPSS – Public Personnel Selection Exam",
    "ALES – Akademik Personel ve Lisansüstü Eğitimi Giriş Sınavı": "ALES – Academic Personnel and Graduate Education Entrance Exam",
    "YDS – Yabancı Dil Bilgisi Seviye Tespit Sınavı": "YDS – Foreign Language Proficiency Exam",
    "DGS – Dikey Geçiş Sınavı": "DGS – Vertical Transfer Exam",
    "YÖKDİL – Yükseköğretim Kurumları Yabancı Dil Sınavı": "YÖKDİL – Higher Education Institutions Foreign Language Exam",
    "EKPSS – Engelli Kamu Personeli Seçme Sınavı": "EKPSS – Disabled Public Personnel Selection Exam"
  };

  function cevirAyAd(ad) {
    return AY[ad] || ad;
  }

  function cevirTarihIc(s) {
    var m = s.match(new RegExp("^(\\d+)[–\\-](\\d+) (" + AY_RE + ") (\\d{4})$"));
    if (m) return m[1] + "–" + m[2] + " " + cevirAyAd(m[3]) + " " + m[4];
    m = s.match(new RegExp("^(\\d+) (" + AY_RE + ") (\\d{4})$"));
    if (m) return m[1] + " " + cevirAyAd(m[2]) + " " + m[3];
    return null;
  }

  /* Yalnızca ^...$ kalıpları — alt dize replace yok */
  function regexCevir(mid) {
    var m, ic, sag;

    m = mid.match(/^Örnek adres:\s*(.*)$/);
    if (m) return "Sample address: " + m[1];

    m = mid.match(/^İstediğiniz sayfa:\s*(.*)$/);
    if (m) {
      sag = m[1];
      return "Requested page: " + (MAP[sag] != null ? MAP[sag] : sag);
    }

    m = mid.match(new RegExp("^(Başvuru:\\s*)(.+)$"));
    if (m) {
      ic = cevirTarihIc(m[2].trim());
      if (ic) return "Application: " + ic;
    }
    m = mid.match(new RegExp("^(Sınav tarihi:\\s*)(.+)$"));
    if (m) {
      ic = cevirTarihIc(m[2].trim());
      if (ic) return "Exam date: " + ic;
    }
    m = mid.match(new RegExp("^(Sınavın Tarihi:\\s*)(.+)$"));
    if (m) {
      ic = cevirTarihIc(m[2].trim());
      if (ic) return "Exam date: " + ic;
    }
    m = mid.match(new RegExp("^(Başvuru tarihi:\\s*)(.+)$"));
    if (m) {
      ic = cevirTarihIc(m[2].trim());
      if (ic) return "Application date: " + ic;
    }

    m = mid.match(new RegExp("^(\\d+)[–\\-](\\d+) (" + AY_RE + ") (\\d{4})$"));
    if (m) return m[1] + "–" + m[2] + " " + cevirAyAd(m[3]) + " " + m[4];

    m = mid.match(new RegExp("^(\\d+) (" + AY_RE + ") (\\d{4})$"));
    if (m) return m[1] + " " + cevirAyAd(m[2]) + " " + m[3];

    m = mid.match(/^(\d{4}) takviminde (\d+) sınav listeleniyor\.$/);
    if (m) return m[2] + " exams are listed in the " + m[1] + " calendar.";

    m = mid.match(/^(\d{4}) Sınav Takvimi$/);
    if (m) return m[1] + " Exam Calendar";

    m = mid.match(/^(\d{4}) duyuruları listeleniyor\.$/);
    if (m) return m[1] + " announcements are listed.";

    m = mid.match(/^Toplam (\d+) kayıttan (\d+) kayıt listeleniyor\.$/);
    if (m) return "Listing " + m[2] + " of " + m[1] + " records.";

    m = mid.match(/^(\d+) \/ (\d+) karakter$/);
    if (m) return m[1] + " / " + m[2] + " characters";

    m = mid.match(/^Duyuru (\d+) \/ (\d+): (.*)$/);
    if (m) {
      sag = m[3];
      return "Announcement " + m[1] + " / " + m[2] + ": " + (MAP[sag] != null ? MAP[sag] : sag);
    }

    m = mid.match(/^ÖSYM prototipi\s*\|\s*(.+)$/);
    if (m) {
      sag = m[1];
      return "ÖSYM prototype | " + (MAP[sag] != null ? MAP[sag] : sag);
    }

    m = mid.match(/^(.+) açıldı$/);
    if (m && MAP[m[1]] != null) return MAP[m[1]] + " opened";
    m = mid.match(/^(.+) kapatıldı$/);
    if (m && MAP[m[1]] != null) return MAP[m[1]] + " closed";

    m = mid.match(/^Örnek soru: (.+)$/);
    if (m) return "Sample question: " + m[1];

    m = mid.match(/^Detay: (.+)$/);
    if (m) {
      if (MAP[mid] != null) return MAP[mid];
      sag = "Detay: " + m[1];
      if (MAP[sag] != null) return MAP[sag];
    }

    /* Takvim kartı: "YKS – Tam ad" */
    m = mid.match(/^(.+?) – (.+)$/);
    if (m && MAP[m[2]] != null) return m[1] + " – " + MAP[m[2]];

    return null;
  }

  function cevirMetin(ham) {
    if (ham == null) return ham;
    var s = String(ham);
    if (!s.trim()) return s;
    if (s.trim() === "Türkçe") return s;
    var lead = s.match(/^\s*/)[0];
    var trail = s.match(/\s*$/)[0];
    var mid = s.slice(lead.length, s.length - trail.length);
    if (MAP[mid] != null) return lead + MAP[mid] + trail;
    var rx = regexCevir(mid);
    if (rx != null) return lead + rx + trail;
    return s;
  }

  var ATTRIBUTLAR = ["aria-label", "placeholder", "title", "alt", "data-label"];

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
    cevirAgac: cevirAgac
  };
})(typeof window !== "undefined" ? window : this);
