# ÖSYM Erişilebilir Web Sitesi Prototipi

**Dijital Erişilebilirlik ve Kapsayıcı Tasarım** dersi final projesi kapsamında hazırlanmış, ÖSYM (osym.gov.tr) ana sayfası ve iletişim sayfasının WCAG 2.2 AA hedefiyle yeniden tasarlanmış prototipidir.

> ⚠️ Bu site bir **ders prototipidir**. Resmi ÖSYM sitesi değildir; başvuru almaz, sonuç göstermez, form verileri hiçbir sunucuya gönderilmez. Sınav tarihleri, adresler ve telefon numaraları örnektir. Resmi işlemler için [osym.gov.tr](https://www.osym.gov.tr) kullanılmalıdır.

## Canlı demo

| Sayfa | Adres |
|---|---|
| Ana sayfa | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/anasayfa/ |
| İletişim | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/iletisim/ |

## Projenin amacı

ÖSYM'nin mevcut web sitesi WAVE ile denetlendiğinde ana sayfada **11 hata, 101 kontrast hatası ve 377 uyarı** (AIM puanı 3,4/10), iletişim sayfasında **10 hata, 4 kontrast hatası ve 103 uyarı** (AIM puanı 6,5/10) bulunmuştur. Klavye testinde açılır menülerin yalnızca fareyle açılabildiği görülmüştür.

Bu prototip, tespit edilen sorunların kurumsal görsel kimlik (lacivert ve turuncu) korunarak nasıl giderilebileceğini göstermek için hazırlanmıştır.

## Mevcut site ile karşılaştırma

| Sorun (osym.gov.tr) | WCAG | Prototipte |
|---|---|---|
| Arama alanları yalnızca `placeholder` ile tanımlı, etiket yok | 1.3.1, 3.3.2 | Görünür `<label>` “Sitede ara”, `role="search"` |
| Kapat, arama ve menü butonlarının adı yok | 4.1.2 | Tüm butonların görünür metni veya `aria-label`'ı var |
| Turuncu metin 4,36:1, turuncu zemin üzerinde beyaz metin 2,04:1 | 1.4.3 | Turuncu metin `#A84B00` (5,72:1), turuncu zeminde lacivert metin (8:1) |
| Başlıklar h3'ten h6'ya atlıyor, iletişim sayfasında h1 yok | 1.3.1, 2.4.6 | Her sayfada tek h1, seviye atlaması yok |
| Logolarda `alt="Logo"` | 1.1.1 | Logo bağlantısının adı “ÖSYM ana sayfa” |
| Dil menüsünde iki dil aynı anda `aria-selected="true"`, buton adı bir URL | 4.1.2, 2.5.3 | “Dil: Türkçe” adlı buton, tek bir `aria-current` dil |
| Görsel olarak aktif sekmede `aria-selected="false"` | 4.1.2 | WAI-ARIA APG sekme deseni, ok tuşlarıyla gezinme |
| Alt menüler klavyeyle açılmıyor, fareyle açılan menü hemen kapanıyor | 2.1.1, 1.4.13 | Klavyeyle ulaşılabilen düz menü, mobilde `aria-expanded` ile açılan “Menü” butonu |
| 48 PDF bağlantısı biçim belirtmiyor | 2.4.4 | Takvim HTML tablosu; PDF bağlantısı “(PDF, 245 KB)” bilgisi içeriyor |
| 208 gereksiz `title` özniteliği | En iyi uygulama | `title` tekrarı kaldırıldı |

## Özellikler

### Ana sayfa
- “Ana içeriğe geç” bağlantısı ve landmark bölgeleri (`header`, `nav`, `main`, `footer`)
- Durdurulabilir duyuru slaytı; sistemde “hareketi azalt” açıksa slayt kendiliğinden ilerlemez
- Kısaltma ve tam ad içeren sınav kartları
- `caption` ve `scope` kullanan sınav takvimi tablosu
- WAI-ARIA APG desenine uygun e-Sınav Merkezleri sekmeleri
- “Hangi engel için ne var?” bölümü

### İletişim sayfası
- Türkçe adlandırılmış konum izi (`aria-label="Konum"`, `aria-current="page"`)
- `<address>` içinde adres, tıklanabilir telefon ve e-posta, `caption`'lı çalışma saatleri tablosu
- Harita ve harita yüklenmezse kullanılabilecek metin yol tarifi
- Erişilebilir iletişim formu:
  - Görünür etiketler ve “(zorunlu)” yazısı (yalnızca yıldız değil)
  - `autocomplete` değerleri (1.3.5)
  - `fieldset` ve `legend` ile gruplanmış seçenekler
  - Hatada odak, alanlara bağlantı veren bir hata özetine taşınır (`role="alert"`)
  - Hata mesajları ikon ve metinle gösterilir, `aria-describedby` ile alana bağlıdır ve nasıl düzeltileceğini söyler
  - CAPTCHA kullanılmadı

### Erişilebilirlik menüsü
Ders sorumlusunun örnek gösterdiği [YÖK Akademik](https://akademik.yok.gov.tr) sitesinden esinlenilmiştir. Sağ alttaki butonla veya **Alt + Shift + E** ile açılır.

| Profil | Açtığı ayarlar |
|---|---|
| Nöbet Güvenli | Animasyonları ve slaytı durdurur, doygunluğu azaltır |
| Kısıtlı Görme | Metni büyütür, kontrastı ve odak çizgisini güçlendirir, büyük imleç |
| Görme Engelli | Animasyonları durdurur, bağlantıları ve odağı vurgular |
| Disleksi | Disleksi dostu yazı tipi, harf ve satır aralığı, sola hizalama, okuma kılavuzu |
| Yaşlılık | Metni ve satır aralığını büyütür, büyük imleç, bağlantı vurgusu |
| DEHB / Odak | Animasyonları durdurur, okuma maskesi |

Profillerin yanında tek tek ayarlar da var: metin boyutu, satır ve harf aralığı, yazı tipi, resimleri gizleme, okuma kılavuzu ve maskesi, monokrom, doygunluk, parlaklık, Kontrast + ve koyu mod. Sesli okuma özelliği tarayıcının Türkçe sesini kullanır.

Menünün kendisi de erişilebilirdir:
- WAI-ARIA dialog deseni: odak panel içinde kalır, Esc ile kapanır, odak açma butonuna döner
- Profiller `role="switch"` ve görünür “Açık / Kapalı” yazısı taşır
- Ayar değişiklikleri ekran okuyucuya duyurulur (`role="status"`)
- Kontrast + ve koyu mod CSS filtresiyle değil, renk değişkenleriyle uygulanır
- İşletim sistemindeki “hareketi azalt” ve “yüksek kontrast” tercihlerine kendiliğinden uyar
- Tercihler tarayıcıda saklanır

> Erişilebilirlik menüsü sayfanın kendisinin erişilebilir olmasının **yerine geçmez**. Menü hiç açılmadan da sayfa klavye, ekran okuyucu ve büyütme ile tam olarak kullanılabilir.

## Test sonuçları

| Test | Ana sayfa | İletişim |
|---|---|---|
| axe-core 4: varsayılan görünüm | 0 ihlal | 0 ihlal |
| axe-core 4: menü açık, koyu mod, Kontrast +, %200 metin, disleksi ayarları | 0 ihlal | 0 ihlal |
| axe-core 4: 320 px genişlik (yatay kaydırma yok) | 0 ihlal | 0 ihlal |
| axe-core 4: dil menüsü açık | 0 ihlal | 0 ihlal |
| axe-core 4: form hata durumu | – | 0 ihlal |
| Google Lighthouse erişilebilirlik puanı | **100 / 100** | **100 / 100** |

Klavye testleri: Tab sırası görsel sırayla uyumlu; sekmeler ok, Home ve End tuşlarıyla çalışıyor; erişilebilirlik menüsü klavye tuzağı oluşturmuyor; form hatasında odak hata özetine gidiyor.

Otomatik testlerin tam puan vermesi her şeyin kusursuz olduğu anlamına gelmez. Geliştirme üç turda yapıldı: her turda elle inceleme sırasında otomatik araçların yakalamadığı sorunlar bulundu ve düzeltildi.

## Dosya yapısı

```
osym-erisilebilirlik-analizi-prototip/
├── index.html              # Ana sayfaya yönlendirir
├── iletisim.html           # Eski adresi yeni iletişim sayfasına yönlendirir
├── anasayfa/
│   └── index.html          # Ana sayfa
├── iletisim/
│   └── index.html          # İletişim sayfası ve form
└── erisilebilirlik/
    ├── stil.css            # Ortak stiller, renk değişkenleri ve modlar
    ├── erisilebilirlik.css # Erişilebilirlik menüsü stilleri
    └── erisilebilirlik.js  # Erişilebilirlik menüsü, dil menüsü, sesli okuma
```

Kodda önemli erişilebilirlik kararlarının yanında ilgili WCAG başarı ölçütü yorum satırı olarak belirtilmiştir (ör. `/* WCAG 3.3.1 Hata Tanımlama */`).

## Teknoloji

- Sade HTML5, CSS ve JavaScript
- Hiçbir harici kütüphane, çerçeve veya CDN kullanılmadı
- GitHub Pages üzerinde yayınlanıyor

## Yerelde çalıştırma

Depoyu klonlayıp bir yerel sunucu başlatmak yeterlidir:

```bash
git clone https://github.com/iremkzlts/osym-erisilebilirlik-analizi-prototip.git
cd osym-erisilebilirlik-analizi-prototip
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000/anasayfa/` adresini açın.

## Renk paleti

| Kullanım | Renk | Kontrast |
|---|---|---|
| Ana metin | `#1A1A4E` | Beyaz zeminde 15:1 |
| Turuncu metin | `#A84B00` | Beyaz zeminde 5,72:1 |
| Turuncu zemin (yalnızca lacivert metinle) | `#F7A600` | Lacivert metinle 8:1 |
| Alt bilgi metni | `#C8C8E6` | `#0E0F4D` zeminde 10,77:1 |
| Odak çizgisi | `#0B57D0` | 3 px |

## Kaynaklar

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM WAVE](https://wave.webaim.org/)
- [axe-core](https://github.com/dequelabs/axe-core)
- [2025/10 sayılı Cumhurbaşkanlığı Genelgesi: Web Siteleri ve Mobil Uygulamaların Erişilebilirliği](https://www.lexpera.com.tr/mevzuat/genelgeler/web-siteleri-ve-mobil-uygulamalarin-erisilebilirligi-ile-ilgili-2025-10-sayili-cumhurbaskanligi-1)

## Yapay zekâ kullanımı

Prototip, Cursor kod editörü ile yapay zekâ desteğiyle kodlanmıştır. Erişilebilirlik gereksinimlerini içeren prompt ile testler ve rapor Claude (Anthropic) yardımıyla hazırlanmıştır. Tasarım kararları, denetim ve kontroller proje ekibi tarafından yapılmıştır.

## Hazırlayanlar

- İrem Kızıltaş

İstanbul 29 Mayıs Üniversitesi · Dijital Erişilebilirlik ve Kapsayıcı Tasarım · Aralık 2026
