# E-Ticaret Final Projesi

[DummyJSON](https://dummyjson.com) API'sinden gelen ürünlerle çalışan bir e-ticaret sitesi. **Nuxt 4**, **Nuxt UI** ve **Pinia** ile hazırlandı.

![Ürünler sayfası](docs/urunler.jpg)

## Özellikler

- **Ürün listesi:** 194 ürün, her sayfada 12 ürün olacak şekilde sayfalı gösterilir.
- **Arama:** Ürün adına göre arama yapılabilir.
- **Kategoriler:** Üst menüdeki açılır listeden 24 kategoriye ulaşılır.
- **Ürün detayı:** Ürün resim galerisi, açıklama, puan ve kullanıcı yorumları gösterilir.
- **Sepet:** Ürün eklenebilir, adedi artırılıp azaltılabilir, ürün silinebilir; toplam fiyat hesaplanır. Üst menüdeki sepet simgesinde ürün sayısı görünür.

## Sayfalar

| Adres | Sayfa |
| --- | --- |
| `/` | Ana sayfa |
| `/urunler` | Tüm ürünler, arama ve sayfalama |
| `/kategori/:cat` | Seçilen kategorideki ürünler |
| `/urun/:id` | Ürün detayı ve yorumlar |
| `/sepet` | Sepet |

## Kullanılan Teknolojiler

- [Nuxt 4](https://nuxt.com) (Vue 3)
- [Nuxt UI](https://ui.nuxt.com) ve Tailwind CSS 4
- [Pinia](https://pinia.vuejs.org): sepet verisini tutar (`app/stores/cart.js`)
- [DummyJSON](https://dummyjson.com): ürün ve kategori verileri

## Proje Yapısı

```
app/
├── layouts/default.vue    # Üst menü, kategori listesi ve sepet sayacı
├── pages/
│   ├── index.vue          # Ana sayfa
│   ├── urunler.vue        # Ürün listesi, arama ve sayfalama
│   ├── kategori/[cat].vue # Kategori sayfası
│   ├── urun/[id].vue      # Ürün detay sayfası
│   └── sepet.vue          # Sepet sayfası
└── stores/cart.js         # Sepet (Pinia store)
```

## Kurulum ve Çalıştırma

Bilgisayarda [Node.js](https://nodejs.org) kurulu olmalıdır.

Bağımlılıkları kurun:

```bash
npm install
```

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Ardından tarayıcıda `http://localhost:3000` adresini açın.

Projenin yayına hazır sürümünü (production build) oluşturmak ve önizlemek için:

```bash
npm run build
npm run preview
```

## Not

Sepet tarayıcının belleğinde tutulur, bu yüzden sayfa yenilendiğinde sıfırlanır.

## Hazırlayan

İrem Gül
