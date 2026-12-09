# ÖSYM Erişilebilir Web Sitesi Prototipi

**Dijital Erişilebilirlik ve Kapsayıcı Tasarım** dersi final projesi kapsamında hazırlanmış, ÖSYM (osym.gov.tr) ana sayfasının WCAG 2.2 AA hedefiyle yeniden tasarlanmış **4 sayfalı** prototipidir.

> ⚠️ Bu site bir **ders prototipidir**. Resmi ÖSYM sitesi değildir; başvuru almaz, sonuç göstermez, form verileri hiçbir sunucuya gönderilmez. Sınav tarihleri, adresler ve telefon numaraları örnektir. Resmi işlemler için [osym.gov.tr](https://www.osym.gov.tr) kullanılmalıdır.

## Canlı demo

| Sayfa | Adres |
|---|---|
| Ana sayfa | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/anasayfa/ |
| Duyurular | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/duyurular/ |
| Sınav Takvimi | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/sinav-takvimi/ |
| İletişim | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/iletisim/ |
| Kapsam dışı | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/kapsam-disi/ |
| Aday İşlemleri (AİS) | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/ais/ |
| YU No Talep | https://iremkzlts.github.io/osym-erisilebilirlik-analizi-prototip/ais/yu-no-talep/ |

Kök adres (`/`) ana sayfaya yönlendirir.

## Sayfa yapısı

Dört sayfa ortak üst şerit, ana menü (KURUMSAL / E-İŞLEMLER / SINAVLAR açılır menüleri, DUYURULAR, İLETİŞİM) ve alt bilgiyi paylaşır. Menü bağlantıları sayfa içi çapa değil, göreli sayfa yollarıdır (`../duyurular/` gibi).

- **Ana sayfa:** Durmuş duyuru hero’su, hızlı erişim kartları, sınavlar (EKPSS dahil), e-Sınav sekmeleri, son 3 sınav / duyuru özeti
- **Duyurular:** Ortak chrome + breadcrumb
- **Sınav Takvimi:** caption/`scope`’lu tablo, EKPSS satırı, yıl/tür süzgeci, hash odak, 320 px kart görünümü, yazdır
- **AİS:** başvuru tablosu + güvenlik kutusu; YU No Talep formu
- **İletişim:** erişilebilir form (etiket, hata özeti, `autocomplete`), konum, CİMER

## Erişilebilirlik menüsü

Sağ alttaki sarı düğmeyle veya **Alt + Shift + E** ile açılır. Profiller (Nöbet Güvenli, Kısıtlı Görme, Görme Engelli, Disleksi, Yaşlılık, DEHB/Odak), Kontrast +, koyu mod ve tek tek ayarlar `stil.css` değişkenleriyle uygulanır. Yukarı çık düğmesinin adı: **Sayfanın başına dön**.

## Dosya yapısı

```
osym-erisilebilirlik-analizi-prototip/
├── index.html
├── iletisim.html              # iletisim/ yönlendirmesi
├── README.md
├── anasayfa/index.html
├── duyurular/index.html
├── sinav-takvimi/index.html
├── iletisim/index.html
├── kapsam-disi/index.html
├── ais/index.html
├── ais/yu-no-talep/index.html
├── gorseller/
│   ├── osym-logo.png
│   └── yerleske.jpg
└── erisilebilirlik/
    ├── stil.css
    ├── erisilebilirlik.css
    ├── erisilebilirlik.js
    └── chrome.js              # ortak menü / arama / yukarı çık
```

## Test notları

- Klavyeyle açılır menüler: Enter/Boşluk, Esc, odak dışına çıkınca kapanma; fareyle üzerine gelince açılma
- Hero slayt açılışta **durmuş**; “Duyuruları oynat” ile başlar (`aria-pressed` yok)
- Turuncu “Sınav Takvimi” düğmesi: lacivert yazı, turuncu zemin (WCAG 1.4.3)
- Radyo / onay kutuları ≥ 24×24 px (WCAG 2.5.8)
- 480 px altında `padding-bottom` / `scroll-padding-bottom` ile sabit düğmeler odağı örtmez (WCAG 2.4.11)
