# Arora QR Bilgi Sitesi

Bu proje statik bir web sitesidir. PHP, database veya backend gerektirmez.

## Nasıl çalışır?

- `index.html`: Tüm modellerin listesi.
- `models/<model-slug>.html`: Her modelin ayrı sayfası.
- `data/models.js`: Model bilgilerini düzenleyeceğin ana dosya.
- `assets/styles.css`: Tasarım.
- `assets/app.js`: Liste, arama ve detay sayfası sistemi.

## QR için nasıl link verilir?

Siteyi örneğin şu adreste hostlarsan:

```text
https://senindomainin.com/arora/
```

AR06-50 QR linki:

```text
https://senindomainin.com/arora/models/ar06-50.html
```

Cappucino 50 QR linki:

```text
https://senindomainin.com/arora/models/cappucino-50.html
```

Diğer tüm modeller için linkleri `QR_LINKS.txt` dosyasında görebilirsin.

## Yeni model bilgisi nasıl eklenir?

`data/models.js` dosyasında model objesini bul:

```js
{
  slug: "shark-125",
  name: "SHARK 125",
  category: "125 cc",
  status: "pending",
  short: "Bilgiler eklenecek.",
  source: "",
  highlights: [],
  specs: {}
}
```

Bunu şöyle doldur:

```js
status: "ready",
short: "Kısa açıklama.",
source: "https://arora.com.tr/...",
highlights: ["Öne çıkan 1", "Öne çıkan 2"],
specs: {
  "Silindir Hacmi": "124 cc",
  "Maksimum Güç": "...",
  "Maksimum Tork": "..."
}
```

Kaydedince model sayfası otomatik dolu görünür.

## Hosting

GitHub Pages için:

1. Bu klasördeki tüm dosyaları bir GitHub repository'ye yükle.
2. Repository > Settings > Pages.
3. Source olarak `main` branch ve `/root` seç.
4. Verilen URL üzerinden siteyi aç.

## Not

Bu dosyada şimdilik iki model dolu örnek olarak hazırlandı:

- AR06-50
- CAPPUCINO 50

Diğerleri boş şablon olarak oluşturuldu.
