# ÖSYM erişilebilir prototip

İstanbul 29 Mayıs Üniversitesi, Dijital Erişilebilirlik dersi final projesi. Projenin adı: Kurumsal Web Sitelerinin Erişilebilirlik Analizi ve İyileştirme Önerileri.

Bu çalışma yalnız hata listesi çıkarmak için değildir. Seçilen kurumsal sitede erişilebilirlik sorunlarını bulmak, bu sorunların kullanıcıya etkisini WCAG ile açıklamak ve hem teknik hem işletmesel çözüm önermek içindir. Örnek olarak bakılan erişilebilir kurumsal site [akademik.yok.gov.tr](https://akademik.yok.gov.tr/) adresidir.

İncelenen site ÖSYM’dir: [osym.gov.tr](https://www.osym.gov.tr). Bu depo o sitenin resmi kopyası değildir. Başvuru almaz, sonuç sorgulamaz ve kişisel veri saklamaz.

Canlı prototip: https://iremkzlts.github.io/osym-erisim/

## Proje ne istiyor

Çalışma bireysel veya grup halinde yapılabilir. Rapor Microsoft Teams’teki ödev alanına yüklenir. Son tarih 30 Aralık 2026 Çarşamba’dır. Grup çalışmasında tek rapor yeter; raporda bütün üyelerin adı yazar.

Raporda şu başlıklar beklenir:

1. Giriş ve seçilen sitenin tanıtımı
2. Denetim araçları ve yöntem
3. Tespit edilen sorunlar
4. Sorunların kullanıcıya etkisi ve WCAG ilişkisi
5. Teknik çözüm önerileri
6. İşletmesel ve kurumsal çözüm önerileri
7. Varsa örnek uygulama
8. Sonuç
9. Kaynakça, kullanılan yapay zeka sistemleri ve yazılan komutlar

Denetim en az bir araçla yapılır: WAVE, Google Lighthouse, axe DevTools veya Accessibility Insights for Web. Raporda araç, bakılan sayfalar ve bulgular yazılır. Puan bu depoda uydurulmaz; ekran görüntüsü rapora siz eklersiniz.

Sorunlar POUR üzerinden anlatılır: Algılanabilirlik, Kullanılabilirlik, Anlaşılabilirlik, Sağlamlık. Her sorunun hangi kullanıcı grubunu nasıl etkilediği yazılır. Örnek başlıklar: zayıf kontrast, alternatif metni olmayan görsel, klavye ile açılmayan menü, bozuk başlık sırası, etiketsiz form, karmaşık gezinme, ekran okuyucuyla uyuşmayan bileşen.

Çözüm iki koldan gelir. Teknik kol HTML, CSS, ARIA, klavye, alternatif metin, form etiketi, kontrast ve gezinmedir. İşletmesel kol erişilebilirlik politikası, çalışan eğitimi, içerik yönetimi, düzenli denetim, kullanıcı geri bildirimi ve kurumun sorumluluğudur.

## Bu depo hangi parça

Yönergenin D maddesidir: incelenen sitenin bir bölümü, düz HTML, CSS ve JavaScript ile yeniden kurulmuş bir prototiptir. Hedef WCAG 2.2 AA düzeyidir. Sağ alttaki menü sayfanın yerine geçmez. Menü kapalıyken de site kullanılır. Bu prototip resmi bir uygunluk belgesi değildir.

Ana sayfadaki “Bu prototipte ne değişti?” tablosu, raporun karşılaştırma bölümü içindir. Mevcut ÖSYM sitesinin denetim görüntüleri rapora ayrıca konur.

## Klasörler

```
anasayfa/            Ana sayfa
iletisim/            İletişim sayfası ve form
erisilebilirlik/     stil.css, erisilebilirlik.css, erisilebilirlik.js
index.html           Kök adres; ana sayfaya gider
iletisim.html        Eski iletişim adresi; iletisim/ klasörüne gider
```

Görünüm `erisilebilirlik/stil.css` içindedir. Menü, profiller ve klavye davranışı `erisilebilirlik.js` ile `erisilebilirlik.css` dosyalarındadır. Çerçeve, derleme aracı ve dış kütüphane yoktur.

## Nasıl açılır

Dosyayı çift tıklamak yerine bir sunucuyla açın.

```bash
python -m http.server 8000
```

Tarayıcıda `http://127.0.0.1:8000/` adresine gidin. Kök sayfa ana sayfaya geçer. İletişim adresi `http://127.0.0.1:8000/iletisim/` olur.

## Prototipte ne var

- Sınav kartlarında kısaltmanın yanında tam ad yazar. e-Sınav merkezleri WAI-ARIA sekme deseniyle gezilir. Takvim HTML tablodadır. Örnek PDF bağlantısı boyutu görünür yazar; gerçek dosya yoktur. Gerçek bir PDF etiketli ve PDF/UA olmalıdır.
- İletişim sayfasında adres, çalışma saatleri, konum çizimi ve harita vardır. Form sunucuya gitmez. Hatalar özetlenir, ilgili alana bağlanır ve yalnız renkle gösterilmez. `?konu=erisilebilirlik` konu listesinde erişilebilirlik maddesini seçer.
- Dil düğmesinin görünen adı “Türkçe”dir. Liste butonun altında açılır. Bu prototipte yalnız Türkçe sürüm vardır.
- Erişilebilirlik paneli Alt + Shift + E ile açılır. Profiller anahtardır; Açık ve Kapalı yazısı görünür. Ayarlar tarayıcıda saklanır. Depolama kapalıysa sayfa varsayılanla sürer.
- Sesli okuma kullanıcı basınca başlar. Ekran okuyucunun yerini tutmaz. NVDA, VoiceOver veya TalkBack ayrıca kullanılmalıdır.

## Kısa kontrol

Tab sırasını, dil menüsünü, sekmeleri (ok tuşları, Home, End) ve boş form gönderimini deneyin. Yazı %200 büyüyünce sayfa yana kaymamalıdır. Turuncu zemin `#F7A600` üstünde yazı laciverttir (`#1A1A4E`). Turuncu metin gerekiyorsa renk `#A84B00` olur.
