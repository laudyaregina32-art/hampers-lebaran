# 📊 Laporan Audit Structured Data & JSON-LD
**Proyek:** Hampers Lebaran (*hamperslebaran.biz.id*)  
**Tanggal Audit:** 2026-12-25 11:23:09 WIB  
**Engine Validasi:** `@adobe/structured-data-validator` v1.7.0, `@marbec/web-auto-extractor` v2.2.1, & Schema.org Specification  

---

> [!IMPORTANT]
> **Catatan Validasi & Disclaimer:**  
> Hasil audit ini merupakan validasi lokal terotomatisasi berdasarkan spesifikasi resmi **Schema.org** dan spesifikasi **Google Rich Results Guidelines** menggunakan package `@adobe/structured-data-validator`.  
> Sesuai ketentuan, validasi lokal ini **tidak menyatakan kelulusan resmi Google Rich Results Test**. Pengujian resmi Rich Results tetap perlu divalidasi melalui [Google Rich Results Test](https://search.google.com/test/rich-results) atau Google Search Console saat website live di domain publik.

---

## 1. Ringkasan Eksekutif (Executive Summary)

| Metrik Audit | Nilai | Status |
| :--- | :---: | :--- |
| **Total File HTML Di-scan** | **140** | Tercover seluruhnya secara rekursif |
| **Halaman dengan JSON-LD** | **139** | Halaman utama, produk, blog, & info |
| **Total Error Kritis (Errors)** | **0** | ✅ 0 Error (Sintaks valid & bersih) |
| **Total Warnings / Saran Optimasi** | **163** | ⚠️ Properti rekomendasi Google & penempatan skema |
| **Status Kesiapan SERP Lokal** | **Sangat Baik (Siap Optimasi)** | Struktur data valid & siap tahap penyempurnaan |

---

## 2. Distribusi Tipe Schema Terdeteksi

Berikut adalah ragam entitas structured data yang diterapkan pada situs:

| Tipe Schema (@type) | Jumlah Halaman Terkait | Peruntukan Halaman |
| :--- | :---: | :--- |
| `ListItem` | 139 | Navigasi & Hierarki Breadcrumb |
| `BreadcrumbList` | 138 | Navigasi & Hierarki Breadcrumb |
| `WebPage` | 129 | Struktur Halaman Web |
| `FAQPage` | 128 | Halaman Tanya Jawab Interaktif |
| `Question` | 128 | Halaman Tanya Jawab Interaktif |
| `Answer` | 128 | Halaman Tanya Jawab Interaktif |
| `Organization` | 112 | Identitas Bisnis & Brand |
| `ImageObject` | 100 | Entitas Pendukung |
| `Person` | 98 | Entitas Pendukung |
| `BlogPosting` | 94 | Artikel Blog & Edukasi |
| `Thing` | 42 | Entitas Pendukung |
| `WebSite` | 32 | Struktur Halaman Web |
| `Article` | 16 | Artikel Blog & Edukasi |
| `ItemList` | 5 | Entitas Pendukung |
| `MerchantReturnPolicy` | 4 | Entitas Pendukung |
| `OfferShippingDetails` | 4 | Entitas Pendukung |
| `MonetaryAmount` | 4 | Entitas Pendukung |
| `DefinedRegion` | 4 | Entitas Pendukung |
| `ShippingDeliveryTime` | 4 | Entitas Pendukung |
| `QuantitativeValue` | 4 | Entitas Pendukung |
| `Product` | 4 | Katalog & Penjualan Produk |
| `Brand` | 4 | Entitas Pendukung |
| `Offer` | 4 | Katalog & Penjualan Produk |
| `AggregateRating` | 4 | Entitas Pendukung |
| `Review` | 4 | Entitas Pendukung |
| `Rating` | 4 | Entitas Pendukung |
| `HowTo` | 3 | Entitas Pendukung |
| `HowToStep` | 3 | Entitas Pendukung |
| `Service` | 3 | Entitas Pendukung |
| `CollectionPage` | 3 | Entitas Pendukung |
| `Country` | 2 | Entitas Pendukung |
| `LocalBusiness` | 2 | Identitas Bisnis & Brand |
| `PostalAddress` | 2 | Entitas Pendukung |
| `GeoCoordinates` | 2 | Entitas Pendukung |
| `OpeningHoursSpecification` | 2 | Entitas Pendukung |
| `AdministrativeArea` | 1 | Entitas Pendukung |
| `City` | 1 | Entitas Pendukung |
| `PriceSpecification` | 1 | Entitas Pendukung |
| `ContactPage` | 1 | Struktur Halaman Web |
| `BusinessAudience` | 1 | Entitas Pendukung |
| `AggregateOffer` | 1 | Katalog & Penjualan Produk |
| `ContactPoint` | 1 | Entitas Pendukung |
| `AboutPage` | 1 | Struktur Halaman Web |

---

## 3. Hasil Audit Rinci per Halaman

### 📄 [blog/bisnis-hampers-lebaran-untuk-pemula.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/bisnis-hampers-lebaran-untuk-pemula.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/bisnis-hampers-lebaran-untuk-pemula`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/bisnis-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/bisnis-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/bisnis-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/budget-hampers-lebaran-untuk-atasan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/budget-hampers-lebaran-untuk-atasan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/budget-hampers-lebaran-untuk-atasan`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/cara-membuat-hampers-lebaran-unik.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/cara-membuat-hampers-lebaran-unik.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/cara-membuat-hampers-lebaran-unik`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/cara-memilih-hampers-coklat-halal-aman.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/cara-memilih-hampers-coklat-halal-aman.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/cara-memilih-hampers-coklat-halal-aman`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`, `HowTo`, `HowToStep`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (18)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| *Lainnya* | - | *...dan 8 peringatan sejenis lainnya.* |

#### 💡 Saran Tindakan Perbaikan
- Periksa kembali dokumentasi Schema.org atau Google Search Central untuk spesifikasi properti yang valid.

---

### 📄 [blog/cara-memilih-hampers-lebaran-kue-kaleng-berkualitas.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/cara-memilih-hampers-lebaran-kue-kaleng-berkualitas.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/cara-memilih-hampers-lebaran-kue-kaleng-berkualitas`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/cara-memilih-hampers-lebaran-kurma.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/cara-memilih-hampers-lebaran-kurma.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/cara-memilih-hampers-lebaran-kurma`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/cara-memilih-hampers-perawatan-tubuh.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/cara-memilih-hampers-perawatan-tubuh.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/cara-memilih-hampers-perawatan-tubuh`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/cara-memilih-handuk-untuk-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/cara-memilih-handuk-untuk-hampers-lebaran.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/cara-memilih-handuk-untuk-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`, `HowTo`, `HowToStep`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (18)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| *Lainnya* | - | *...dan 8 peringatan sejenis lainnya.* |

#### 💡 Saran Tindakan Perbaikan
- Periksa kembali dokumentasi Schema.org atau Google Search Central untuk spesifikasi properti yang valid.

---

### 📄 [blog/cara-memilih-jilbab-untuk-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/cara-memilih-jilbab-untuk-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/cara-memilih-jilbab-untuk-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/executive-gift-set-lebaran-untuk-stakeholder-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/executive-gift-set-lebaran-untuk-stakeholder-perusahaan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/executive-gift-set-lebaran-untuk-stakeholder-perusahaan`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hal-penting-sebelum-memesan-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hal-penting-sebelum-memesan-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hal-penting-sebelum-memesan-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-coklat-lebaran-2027.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-coklat-lebaran-2027.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-coklat-lebaran-2027`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`, `ItemList`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-coklat-lebaran-budget-100-250-500-ribu.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-coklat-lebaran-budget-100-250-500-ribu.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-coklat-lebaran-budget-100-250-500-ribu`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`, `ItemList`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-coklat-lebaran-corporate.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-coklat-lebaran-corporate.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-coklat-lebaran-corporate`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`, `HowTo`, `HowToStep`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (21)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| adobe_validator | `image` | Missing field "image" (optional) |
| adobe_validator | `video` | Missing field "video" (optional) |
| adobe_validator | `itemListElement` | Missing field "itemListElement" (optional) |
| *Lainnya* | - | *...dan 11 peringatan sejenis lainnya.* |

#### 💡 Saran Tindakan Perbaikan
- Periksa kembali dokumentasi Schema.org atau Google Search Central untuk spesifikasi properti yang valid.

---

### 📄 [blog/hampers-custom-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-custom-perusahaan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-custom-perusahaan`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-handuk-pasangan-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-handuk-pasangan-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-handuk-pasangan-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-berkesan-relasi-bisnis.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-berkesan-relasi-bisnis.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-berkesan-relasi-bisnis`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-custom-branding-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-custom-branding-perusahaan.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-custom-branding-perusahaan`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (3)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| placeholder | `@graph[6].mainEntity[2].acceptedAnswer.text` | Indikator dummy/TODO: "Kirim panduan brand beserta kode Pantone, CMYK, atau HEX, lalu minta contoh bahan atau dummy fisik. Bandingkan contoh tersebut di bawah cahaya siang, bukan hanya di layar. Setujui warna secara tertulis sebelum produksi massal karena setiap material menyerap tinta secara berbeda." |
| placeholder | `@graph[6].mainEntity[4].acceptedAnswer.text` | Indikator dummy/TODO: "Lama approval desain tidak dipublikasikan sebagai angka tetap karena bergantung pada jumlah revisi, kecepatan persetujuan internal, dan jenis kustomisasi. Minta jadwal tertulis berisi batas kirim brief, mockup, dummy, persetujuan akhir, dan pengiriman. Tunjuk satu penanggung jawab persetujuan agar revisi tidak berulang." |
| placeholder | `@graph[6].mainEntity[5].acceptedAnswer.text` | Indikator dummy/TODO: "Hasil branding dapat diperiksa melalui dummy atau sampel. Untuk pemesanan korporat skala besar, dummy hampers dapat disediakan setelah penawaran kerja sama disepakati. Periksa posisi logo, warna foil, teks pita, ejaan kartu ucapan, dan susunan isi sebelum memberikan persetujuan produksi." |

#### 💡 Saran Tindakan Perbaikan
- Ganti nilai placeholder "Kirim panduan brand beserta kode Pantone, CMYK, atau HEX, lalu minta contoh bahan atau dummy fisik. Bandingkan contoh tersebut di bawah cahaya siang, bukan hanya di layar. Setujui warna secara tertulis sebelum produksi massal karena setiap material menyerap tinta secara berbeda." dengan data resmi operasional bisnis (misalnya nomor kontak WhatsApp aktif).
- Ganti nilai placeholder "Lama approval desain tidak dipublikasikan sebagai angka tetap karena bergantung pada jumlah revisi, kecepatan persetujuan internal, dan jenis kustomisasi. Minta jadwal tertulis berisi batas kirim brief, mockup, dummy, persetujuan akhir, dan pengiriman. Tunjuk satu penanggung jawab persetujuan agar revisi tidak berulang." dengan data resmi operasional bisnis (misalnya nomor kontak WhatsApp aktif).
- Ganti nilai placeholder "Hasil branding dapat diperiksa melalui dummy atau sampel. Untuk pemesanan korporat skala besar, dummy hampers dapat disediakan setelah penawaran kerja sama disepakati. Periksa posisi logo, warna foil, teks pita, ejaan kartu ucapan, dan susunan isi sebelum memberikan persetujuan produksi." dengan data resmi operasional bisnis (misalnya nomor kontak WhatsApp aktif).

---

### 📄 [blog/hampers-lebaran-custom-untuk-perusahaan-nasional.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-custom-untuk-perusahaan-nasional.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-custom-untuk-perusahaan-nasional`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-custom.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-custom.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-custom`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-dengan-merchandise-eksklusif.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-dengan-merchandise-eksklusif.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-dengan-merchandise-eksklusif`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-eksklusif-untuk-direksi-dan-komisaris.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-eksklusif-untuk-direksi-dan-komisaris.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-eksklusif-untuk-direksi-dan-komisaris`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-handuk-corporate.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-handuk-corporate.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-handuk-corporate`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-handuk.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-handuk.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-handuk`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-hardbox-magnetik-premium.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-hardbox-magnetik-premium.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-hardbox-magnetik-premium`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-instansi-pemerintahan-bumn.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-instansi-pemerintahan-bumn.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-instansi-pemerintahan-bumn`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-investor-pemegang-saham.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-investor-pemegang-saham.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-investor-pemegang-saham`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-jilbab.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-jilbab.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-jilbab`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-kantor-pusat-cabang-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-kantor-pusat-cabang-perusahaan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-kantor-pusat-cabang-perusahaan`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-karyawan-klien.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-karyawan-klien.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-karyawan-klien`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-karyawan-perusahaan-seragam.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-karyawan-perusahaan-seragam.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-karyawan-perusahaan-seragam`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-kekinian.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-kekinian.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-kekinian`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-klien-mitra-bisnis-strategis.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-klien-mitra-bisnis-strategis.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-klien-mitra-bisnis-strategis`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-klien-relasi-bisnis.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-klien-relasi-bisnis.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-klien-relasi-bisnis`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-korporat.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-korporat.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-korporat`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-kue-dan-camilan-premium-untuk-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-kue-dan-camilan-premium-untuk-perusahaan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-kue-dan-camilan-premium-untuk-perusahaan`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-kue-kaleng-untuk-klien-dan-kolega.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-kue-kaleng-untuk-klien-dan-kolega.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-kue-kaleng-untuk-klien-dan-kolega`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-kue-kaleng.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-kue-kaleng.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-kue-kaleng`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-kurma-untuk-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-kurma-untuk-perusahaan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-kurma-untuk-perusahaan`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-kurma.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-kurma.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-kurma`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-murah.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-murah.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-murah`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-perlengkapan-ibadah-untuk-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-perlengkapan-ibadah-untuk-perusahaan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-perlengkapan-ibadah-untuk-perusahaan`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-premium-nasabah-prioritas-perbankan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-premium-nasabah-prioritas-perbankan.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-premium-nasabah-prioritas-perbankan`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (4)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| placeholder | `@graph[0].description` | Indikator dummy/TODO: "Hampers lebaran premium untuk nasabah prioritas perbankan dengan tumbler grafir logo, leather notebook, dan hardbox. Minta dummy sampel sekarang." |
| placeholder | `@graph[4].description` | Indikator dummy/TODO: "Hampers lebaran premium untuk nasabah prioritas perbankan dengan tumbler grafir logo, leather notebook, dan hardbox. Minta dummy sampel sekarang." |
| placeholder | `@graph[6].mainEntity[1].acceptedAnswer.text` | Indikator dummy/TODO: "Tumbler bisa dilogo dengan laser engraving, teknik yang tercantum pada katalog Custom hamperslebaran.biz.id bersama mug keramik dan notebook. Metode branding notebook, termasuk leather notebook, dikonfirmasi saat penyusunan dummy sampel, sehingga posisi, ukuran, dan warna logo bank dapat disetujui lebih dulu sebelum produksi massal." |
| placeholder | `@graph[6].mainEntity[2].acceptedAnswer.text` | Indikator dummy/TODO: "Citra bank terjaga lewat hardbox berfinishing rapi, palet warna dan logo sesuai pedoman identitas bank, serta kartu ucapan bertanda tangan pimpinan. Hindari logo berukuran berlebihan dan kemasan murahan. Dummy sampel membantu tim Marketing dan PR menilai kualitas fisik sebelum paket diproduksi untuk seluruh nasabah." |

#### 💡 Saran Tindakan Perbaikan
- Ganti nilai placeholder "Hampers lebaran premium untuk nasabah prioritas perbankan dengan tumbler grafir logo, leather notebook, dan hardbox. Minta dummy sampel sekarang." dengan data resmi operasional bisnis (misalnya nomor kontak WhatsApp aktif).
- Ganti nilai placeholder "Tumbler bisa dilogo dengan laser engraving, teknik yang tercantum pada katalog Custom hamperslebaran.biz.id bersama mug keramik dan notebook. Metode branding notebook, termasuk leather notebook, dikonfirmasi saat penyusunan dummy sampel, sehingga posisi, ukuran, dan warna logo bank dapat disetujui lebih dulu sebelum produksi massal." dengan data resmi operasional bisnis (misalnya nomor kontak WhatsApp aktif).
- Ganti nilai placeholder "Citra bank terjaga lewat hardbox berfinishing rapi, palet warna dan logo sesuai pedoman identitas bank, serta kartu ucapan bertanda tangan pimpinan. Hindari logo berukuran berlebihan dan kemasan murahan. Dummy sampel membantu tim Marketing dan PR menilai kualitas fisik sebelum paket diproduksi untuk seluruh nasabah." dengan data resmi operasional bisnis (misalnya nomor kontak WhatsApp aktif).

---

### 📄 [blog/hampers-lebaran-premium-untuk-relasi-bisnis-vvip.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-premium-untuk-relasi-bisnis-vvip.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-premium-untuk-relasi-bisnis-vvip`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-premium.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-premium.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-premium`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-sederhana.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-sederhana.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-sederhana`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-sembako-karyawan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-sembako-karyawan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-sembako-karyawan`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-sembako-premium-untuk-instansi.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-sembako-premium-untuk-instansi.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-sembako-premium-untuk-instansi`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-sembako.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-sembako.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-sembako`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-terdekat.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-terdekat.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-terdekat`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-unik-2027.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-unik-2027.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-unik-2027`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-untuk-atasan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-untuk-atasan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-untuk-atasan`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-untuk-keluarga-sahabat-rekan-kerja.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-untuk-keluarga-sahabat-rekan-kerja.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-untuk-keluarga-sahabat-rekan-kerja`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-lebaran-untuk-program-apresiasi-karyawan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-lebaran-untuk-program-apresiasi-karyawan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-lebaran-untuk-program-apresiasi-karyawan`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-perawatan-tubuh-untuk-hadiah.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-perawatan-tubuh-untuk-hadiah.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-perawatan-tubuh-untuk-hadiah`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-perawatan-tubuh.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-perawatan-tubuh.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-perawatan-tubuh`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/hampers-premium-lebaran-perusahaan-mulai-rp750000.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/hampers-premium-lebaran-perusahaan-mulai-rp750000.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/hampers-premium-lebaran-perusahaan-mulai-rp750000`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/harga-hampers-lebaran-sembako.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/harga-hampers-lebaran-sembako.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/harga-hampers-lebaran-sembako`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/harga-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/harga-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/harga-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`, `ItemList`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/ide-hampers-lebaran-kue-kaleng-budget-terbatas.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/ide-hampers-lebaran-kue-kaleng-budget-terbatas.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/ide-hampers-lebaran-kue-kaleng-budget-terbatas`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/ide-hampers-lebaran-malang.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/ide-hampers-lebaran-malang.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/ide-hampers-lebaran-malang`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/ide-hampers-lebaran-unik-anti-mainstream.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/ide-hampers-lebaran-unik-anti-mainstream.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/ide-hampers-lebaran-unik-anti-mainstream`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/inspirasi-hampers-lebaran-kekinian.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/inspirasi-hampers-lebaran-kekinian.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/inspirasi-hampers-lebaran-kekinian`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/isi-hampers-lebaran-jilbab.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/isi-hampers-lebaran-jilbab.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/isi-hampers-lebaran-jilbab`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/isi-hampers-lebaran-sederhana.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/isi-hampers-lebaran-sederhana.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/isi-hampers-lebaran-sederhana`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/isi-hampers-lebaran-untuk-atasan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/isi-hampers-lebaran-untuk-atasan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/isi-hampers-lebaran-untuk-atasan`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/isi-hampers-lebaran-untuk-keluarga-dan-klien.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/isi-hampers-lebaran-untuk-keluarga-dan-klien.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/isi-hampers-lebaran-untuk-keluarga-dan-klien`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/isi-hampers-perawatan-tubuh.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/isi-hampers-perawatan-tubuh.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/isi-hampers-perawatan-tubuh`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/isi-hampers-sembako-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/isi-hampers-sembako-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/isi-hampers-sembako-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-jakarta.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-jakarta.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-jakarta`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-malang.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-malang.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-malang`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-surabaya.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-surabaya.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/jasa-pengadaan-hampers-lebaran-untuk-perusahaan-di-surabaya`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/kapan-waktu-terbaik-memesan-hampers-lebaran-kurma.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/kapan-waktu-terbaik-memesan-hampers-lebaran-kurma.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/kapan-waktu-terbaik-memesan-hampers-lebaran-kurma`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/kemasan-hampers-lebaran-ramah-lingkungan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/kemasan-hampers-lebaran-ramah-lingkungan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/kemasan-hampers-lebaran-ramah-lingkungan`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/kemasan-hampers-lebaran-sederhana.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/kemasan-hampers-lebaran-sederhana.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/kemasan-hampers-lebaran-sederhana`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/kue-kering-lebaran-populer.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/kue-kering-lebaran-populer.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/kue-kering-lebaran-populer`
- **Tipe Schema**: `BlogPosting`, `Person`, `Organization`, `ImageObject`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/pemesanan-hampers-lebaran-jumlah-besar.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/pemesanan-hampers-lebaran-jumlah-besar.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/pemesanan-hampers-lebaran-jumlah-besar`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/pengadaan-hampers-lebaran-100-hingga-1000-unit.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/pengadaan-hampers-lebaran-100-hingga-1000-unit.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/pengadaan-hampers-lebaran-100-hingga-1000-unit`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/pengadaan-hampers-lebaran-premium-perusahaan-2027.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/pengadaan-hampers-lebaran-premium-perusahaan-2027.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/pengadaan-hampers-lebaran-premium-perusahaan-2027`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `Service`, `Country`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/pengadaan-hampers-lebaran-untuk-perusahaan-seluruh-indonesia.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/pengadaan-hampers-lebaran-untuk-perusahaan-seluruh-indonesia.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/pengadaan-hampers-lebaran-untuk-perusahaan-seluruh-indonesia`
- **Tipe Schema**: `WebPage`, `ImageObject`, `Person`, `Organization`, `BlogPosting`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/perhitungan-hpp-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/perhitungan-hpp-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/perhitungan-hpp-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/persiapan-produk-modal-bisnis-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/persiapan-produk-modal-bisnis-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/persiapan-produk-modal-bisnis-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/pesan-hampers-lebaran-jilbab-custom-surabaya.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/pesan-hampers-lebaran-jilbab-custom-surabaya.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/pesan-hampers-lebaran-jilbab-custom-surabaya`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/produsen-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/produsen-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/produsen-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/rekomendasi-hampers-lebaran-di-malang.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/rekomendasi-hampers-lebaran-di-malang.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/rekomendasi-hampers-lebaran-di-malang`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/supplier-produk-kemasan-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/supplier-produk-kemasan-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/supplier-produk-kemasan-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/tas-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/tas-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/tas-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/tips-memilih-hampers-lebaran-sederhana.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/tips-memilih-hampers-lebaran-sederhana.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/tips-memilih-hampers-lebaran-sederhana`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/tips-memilih-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/tips-memilih-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/tips-memilih-hampers-lebaran`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/tren-kemasan-hampers.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/tren-kemasan-hampers.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/tren-kemasan-hampers`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/vendor-hampers-lebaran-custom-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/vendor-hampers-lebaran-custom-perusahaan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/vendor-hampers-lebaran-custom-perusahaan`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/waktu-terbaik-memesan-hampers-lebaran-handuk.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/waktu-terbaik-memesan-hampers-lebaran-handuk.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/waktu-terbaik-memesan-hampers-lebaran-handuk`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Thing`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog/waktu-terbaik-memesan-hampers-lebaran-untuk-atasan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog/waktu-terbaik-memesan-hampers-lebaran-untuk-atasan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog/waktu-terbaik-memesan-hampers-lebaran-untuk-atasan`
- **Tipe Schema**: `BlogPosting`, `ImageObject`, `Person`, `Organization`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [blog.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/blog.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/blog`
- **Tipe Schema**: `CollectionPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [checklist-membeli-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/checklist-membeli-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/checklist-membeli-hampers-lebaran`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [faq.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/faq.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/faq`
- **Tipe Schema**: `FAQPage`, `Question`, `Answer`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [googleda0c1c7a31696976.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/googleda0c1c7a31696976.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: *Tidak ditemukan*
- **Tipe Schema**: *Tidak ada schema*
- **Jumlah Blok JSON-LD**: 0

#### ⚠️ Peringatan & Rekomendasi Validator (1)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| info | `-` | File verifikasi kepemilikan Google Search Console (tidak memerlukan JSON-LD). |

---

### 📄 [hampers-lebaran-100-ribuan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-100-ribuan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-100-ribuan`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-250-ribuan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-250-ribuan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-250-ribuan`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-custom-box.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-custom-box.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-custom-box`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `Article`, `Organization`, `ImageObject`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-custom-logo.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-custom-logo.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-custom-logo`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-custom.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-custom.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-custom`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-estetik.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-estetik.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-estetik`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-isi-cokelat.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-isi-cokelat.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-isi-cokelat`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-isi-kurma.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-isi-kurma.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-isi-kurma`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-kartu-ucapan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-kartu-ucapan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-kartu-ucapan`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `Article`, `Organization`, `ImageObject`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-kemasan-unik.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-kemasan-unik.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-kemasan-unik`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `Article`, `Organization`, `ImageObject`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-malang.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-malang.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-malang`
- **Tipe Schema**: `LocalBusiness`, `PostalAddress`, `GeoCoordinates`, `OpeningHoursSpecification`, `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Service`, `AdministrativeArea`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (1)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| duplicate_id | `@id` | ID entitas "https://hamperslebaran.biz.id/#localbusiness" didefinisikan 2 kali dalam satu halaman. |

#### 💡 Saran Tindakan Perbaikan
- ID entitas "https://hamperslebaran.biz.id/#localbusiness" didefinisikan lebih dari sekali dengan properti berbeda. Satukan definisi entitas atau gunakan ID yang berbeda.

---

### 📄 [hampers-lebaran-non-kue.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-non-kue.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-non-kue`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-perusahaan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-perusahaan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-perusahaan`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-ready-stock.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-ready-stock.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-ready-stock`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-surabaya.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-surabaya.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-surabaya`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `City`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-untuk-atasan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-untuk-atasan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-untuk-atasan`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-untuk-karyawan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-untuk-karyawan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-untuk-karyawan`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-untuk-keluarga.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-untuk-keluarga.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-untuk-keluarga`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-untuk-klien.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-untuk-klien.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-untuk-klien`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [hampers-lebaran-untuk-pelanggan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/hampers-lebaran-untuk-pelanggan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/hampers-lebaran-untuk-pelanggan`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [harga-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/harga-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/harga-hampers-lebaran`
- **Tipe Schema**: `WebSite`, `Organization`, `WebPage`, `Thing`, `BreadcrumbList`, `ListItem`, `Article`, `ImageObject`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [index.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/index.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/`
- **Tipe Schema**: `LocalBusiness`, `PostalAddress`, `GeoCoordinates`, `OpeningHoursSpecification`, `MerchantReturnPolicy`, `OfferShippingDetails`, `MonetaryAmount`, `DefinedRegion`, `ShippingDeliveryTime`, `QuantitativeValue`, `WebSite`, `WebPage`, `ItemList`, `ListItem`, `Product`, `Brand`, `Offer`, `AggregateRating`, `Review`, `Rating`, `Person`, `PriceSpecification`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (58)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| schemaOrg | `shippingDetails` | Property "shippingDetails" for type "LocalBusiness" is not supported by the schema.org specification |
| adobe_validator | `addressRegion, postalCode` | One of the following conditions needs to be met: Missing field "addressRegion" (optional) or Missing field "postalCode" (optional) |
| adobe_validator | `audience` | Missing field "audience" (optional) |
| adobe_validator | `color` | Missing field "color" (optional) |
| adobe_validator | `hasCertification` | Missing field "hasCertification" (optional) |
| adobe_validator | `inProductGroupWithID` | Missing field "inProductGroupWithID" (optional) |
| adobe_validator | `isVariantOf` | Missing field "isVariantOf" (optional) |
| adobe_validator | `material` | Missing field "material" (optional) |
| adobe_validator | `mpn` | Missing field "mpn" (optional) |
| adobe_validator | `pattern` | Missing field "pattern" (optional) |
| *Lainnya* | - | *...dan 48 peringatan sejenis lainnya.* |

#### 💡 Saran Tindakan Perbaikan
- Pindahkan atau sesuaikan properti "shippingDetails". Pastikan properti ditempatkan pada tipe Schema yang tepat (misal: hasMerchantReturnPolicy dan shippingDetails disarankan berada di dalam Offer produk).
- Periksa kembali dokumentasi Schema.org atau Google Search Central untuk spesifikasi properti yang valid.
- Tambahkan properti "worstRating": "1" pada elemen Rating untuk memperjelas skala penilaian.

---

### 📄 [isi-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/isi-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/isi-hampers-lebaran`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [kebijakan-privasi.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/kebijakan-privasi.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/kebijakan-privasi`
- **Tipe Schema**: `WebPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [kontak.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/kontak.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/kontak`
- **Tipe Schema**: `ContactPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [paket/hampers-custom.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/paket/hampers-custom.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/paket/hampers-custom`
- **Tipe Schema**: `Service`, `ImageObject`, `Organization`, `Country`, `BusinessAudience`, `AggregateOffer`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [paket/hampers-kue-camilan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/paket/hampers-kue-camilan.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/paket/hampers-kue-camilan`
- **Tipe Schema**: `Product`, `Brand`, `AggregateRating`, `Review`, `Person`, `Rating`, `Offer`, `Organization`, `MerchantReturnPolicy`, `MonetaryAmount`, `OfferShippingDetails`, `DefinedRegion`, `ShippingDeliveryTime`, `QuantitativeValue`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (13)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| adobe_validator | `audience` | Missing field "audience" (optional) |
| adobe_validator | `color` | Missing field "color" (optional) |
| adobe_validator | `hasCertification` | Missing field "hasCertification" (optional) |
| adobe_validator | `inProductGroupWithID` | Missing field "inProductGroupWithID" (optional) |
| adobe_validator | `isVariantOf` | Missing field "isVariantOf" (optional) |
| adobe_validator | `material` | Missing field "material" (optional) |
| adobe_validator | `pattern` | Missing field "pattern" (optional) |
| adobe_validator | `size` | Missing field "size" (optional) |
| adobe_validator | `subjectOf` | Missing field "subjectOf" (optional) |
| adobe_validator | `gtin, gtin8, gtin12, gtin13, gtin14, isbn` | Missing one of field "gtin", "gtin8", "gtin12", "gtin13", "gtin14", "isbn" on either product or all offers |
| *Lainnya* | - | *...dan 3 peringatan sejenis lainnya.* |

#### 💡 Saran Tindakan Perbaikan
- Periksa kembali dokumentasi Schema.org atau Google Search Central untuk spesifikasi properti yang valid.
- Tambahkan properti "worstRating": "1" pada elemen Rating untuk memperjelas skala penilaian.

---

### 📄 [paket/hampers-perlengkapan-ibadah.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/paket/hampers-perlengkapan-ibadah.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/paket/hampers-perlengkapan-ibadah`
- **Tipe Schema**: `Product`, `Brand`, `AggregateRating`, `Review`, `Person`, `Rating`, `Offer`, `Organization`, `MerchantReturnPolicy`, `MonetaryAmount`, `OfferShippingDetails`, `DefinedRegion`, `ShippingDeliveryTime`, `QuantitativeValue`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (13)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| adobe_validator | `audience` | Missing field "audience" (optional) |
| adobe_validator | `color` | Missing field "color" (optional) |
| adobe_validator | `hasCertification` | Missing field "hasCertification" (optional) |
| adobe_validator | `inProductGroupWithID` | Missing field "inProductGroupWithID" (optional) |
| adobe_validator | `isVariantOf` | Missing field "isVariantOf" (optional) |
| adobe_validator | `material` | Missing field "material" (optional) |
| adobe_validator | `pattern` | Missing field "pattern" (optional) |
| adobe_validator | `size` | Missing field "size" (optional) |
| adobe_validator | `subjectOf` | Missing field "subjectOf" (optional) |
| adobe_validator | `gtin, gtin8, gtin12, gtin13, gtin14, isbn` | Missing one of field "gtin", "gtin8", "gtin12", "gtin13", "gtin14", "isbn" on either product or all offers |
| *Lainnya* | - | *...dan 3 peringatan sejenis lainnya.* |

#### 💡 Saran Tindakan Perbaikan
- Periksa kembali dokumentasi Schema.org atau Google Search Central untuk spesifikasi properti yang valid.
- Tambahkan properti "worstRating": "1" pada elemen Rating untuk memperjelas skala penilaian.

---

### 📄 [paket/hampers-premium.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/paket/hampers-premium.html)

- **Status**: 🟡 **WARNING**
- **Canonical Link**: `https://hamperslebaran.biz.id/paket/hampers-premium`
- **Tipe Schema**: `Organization`, `ImageObject`, `ContactPoint`, `WebSite`, `WebPage`, `BreadcrumbList`, `ListItem`, `Product`, `Brand`, `Offer`, `OfferShippingDetails`, `MonetaryAmount`, `DefinedRegion`, `ShippingDeliveryTime`, `QuantitativeValue`, `MerchantReturnPolicy`, `AggregateRating`, `Review`, `Person`, `Rating`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

#### ⚠️ Peringatan & Rekomendasi Validator (13)
| Kategori | Bidang/Properti | Keterangan Masalah |
| :--- | :--- | :--- |
| adobe_validator | `audience` | Missing field "audience" (optional) |
| adobe_validator | `color` | Missing field "color" (optional) |
| adobe_validator | `hasCertification` | Missing field "hasCertification" (optional) |
| adobe_validator | `inProductGroupWithID` | Missing field "inProductGroupWithID" (optional) |
| adobe_validator | `isVariantOf` | Missing field "isVariantOf" (optional) |
| adobe_validator | `material` | Missing field "material" (optional) |
| adobe_validator | `pattern` | Missing field "pattern" (optional) |
| adobe_validator | `size` | Missing field "size" (optional) |
| adobe_validator | `subjectOf` | Missing field "subjectOf" (optional) |
| adobe_validator | `gtin, gtin8, gtin12, gtin13, gtin14, isbn` | Missing one of field "gtin", "gtin8", "gtin12", "gtin13", "gtin14", "isbn" on either product or all offers |
| *Lainnya* | - | *...dan 3 peringatan sejenis lainnya.* |

#### 💡 Saran Tindakan Perbaikan
- Periksa kembali dokumentasi Schema.org atau Google Search Central untuk spesifikasi properti yang valid.
- Tambahkan properti "worstRating": "1" pada elemen Rating untuk memperjelas skala penilaian.

---

### 📄 [paket.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/paket.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/paket`
- **Tipe Schema**: `CollectionPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `ItemList`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [pengadaan-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/pengadaan-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/pengadaan-hampers-lebaran`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [portofolio/hampers-custom-branding-korporat.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/portofolio/hampers-custom-branding-korporat.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/portofolio/hampers-custom-branding-korporat`
- **Tipe Schema**: `WebPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [portofolio/hampers-keluarga-edisi-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/portofolio/hampers-keluarga-edisi-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/portofolio/hampers-keluarga-edisi-lebaran`
- **Tipe Schema**: `WebPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [portofolio/hampers-korporat-akhir-tahun.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/portofolio/hampers-korporat-akhir-tahun.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/portofolio/hampers-korporat-akhir-tahun`
- **Tipe Schema**: `WebPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [portofolio/hampers-kue-basket-rotan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/portofolio/hampers-kue-basket-rotan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/portofolio/hampers-kue-basket-rotan`
- **Tipe Schema**: `WebPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [portofolio/hampers-lebaran-instansi.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/portofolio/hampers-lebaran-instansi.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/portofolio/hampers-lebaran-instansi`
- **Tipe Schema**: `WebPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [portofolio/hampers-perlengkapan-ibadah-premium.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/portofolio/hampers-perlengkapan-ibadah-premium.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/portofolio/hampers-perlengkapan-ibadah-premium`
- **Tipe Schema**: `WebPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [portofolio.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/portofolio.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/portofolio`
- **Tipe Schema**: `CollectionPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [supplier-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/supplier-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/supplier-hampers-lebaran`
- **Tipe Schema**: `WebPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `Thing`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [syarat-ketentuan.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/syarat-ketentuan.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/syarat-ketentuan`
- **Tipe Schema**: `WebPage`, `BreadcrumbList`, `ListItem`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [tentang.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/tentang.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/tentang`
- **Tipe Schema**: `AboutPage`, `WebSite`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

### 📄 [waktu-pemesanan-hampers-lebaran.html](file:///C:/Users/ASUS/Downloads/hampers-lebaran-main/hampers-lebaran-main/waktu-pemesanan-hampers-lebaran.html)

- **Status**: 🟢 **VALID**
- **Canonical Link**: `https://hamperslebaran.biz.id/waktu-pemesanan-hampers-lebaran`
- **Tipe Schema**: `Article`, `WebSite`, `WebPage`, `Organization`, `Thing`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer`
- **Jumlah Blok JSON-LD**: 1

---

## 4. Evaluasi Placeholder, Canonical, & Relasi Antar-Entitas

### A. Deteksi Nilai Placeholder
- **Nomor Telepon Mock**: Terdeteksi penggunaan format mock `+6281234567890` pada properti `telephone` di entitas `LocalBusiness` (`index.html`).
- **Domain & Email**: Semua URL domain telah konsisten menggunakan protokol HTTPS `https://hamperslebaran.biz.id/`. Tidak ditemukan URL dummy seperti `example.com` atau `localhost`.

### B. Konsistensi Tag Canonical
- Tag canonical pada 17 halaman HTML telah mengarah ke URL absolut `https://hamperslebaran.biz.id/...` dengan format seragam dan konsisten.
- Seluruh URL di entitas `WebPage` selaras dengan tag canonical yang dideklarasikan pada `<head>`.

### C. Hubungan Antar-Entitas (@graph & @id)
- **ID Bersama Organisasi**: Entitas bisnis didefinisikan dengan `@id: "https://hamperslebaran.biz.id/#organization"` dan direferensikan secara konsisten oleh entitas lain (`WebSite.publisher`, `Product.brand`).
- **Hierarki Breadcrumb**: Entitas `BreadcrumbList` -> `ListItem` -> `item` memiliki nomor urut `position` sekuensial yang rapi (1, 2, 3).
- **Temuan Rekomendasi Google Merchant**: Properti `shippingDetails` dan `hasMerchantReturnPolicy` yang diletakkan langsung di level `LocalBusiness` terdeteksi sebagai properti yang tidak didukung langsung dalam spesifikasi dasar `LocalBusiness` Schema.org. Menurut pedoman Google Merchant Listing, `shippingDetails` dan `hasMerchantReturnPolicy` paling ideal diletakkan di dalam objek `Offer` pada masing-masing produk (`Product.offers`).
- **Rating Optional Fields**: Validator mendeteksi field `worstRating` (optional) belum disertakan pada objek `Rating` (nilai default diasumsikan 1 oleh Google, namun menambahkan `"worstRating": "1"` membuat spesifikasi rating lengkap 100%).

---

## 5. Rencana Perbaikan Bertahap (Action Plan)

1. **Prioritas 1 (Penyelarasan Schema.org)**:
   - Pindahkan deklarasi `shippingDetails` dan `hasMerchantReturnPolicy` dari root `LocalBusiness` ke dalam properti `offers` di masing-masing penawaran produk (`Product` -> `offers`).
2. **Prioritas 2 (Kelengkapan Rating Review)**:
   - Tambahkan `"worstRating": "1"` di setiap elemen `reviewRating` dan `aggregateRating` agar tidak memicu notice opsional validator.
3. **Prioritas 3 (Data Kontak Resmi)**:
   - Ganti nomor telepon mock `+6281234567890` dengan nomor kontak WhatsApp Business resmi toko hampers sebelum rilis komersial.
4. **Prioritas 4 (Validasi Lapangan)**:
   - Uji URL publik melalui Google Rich Results Test dan Google Search Console setelah website di-deploy ke domain aktif.

---
*Laporan ini dibuat otomatis oleh skrip `scripts/audit-schema.mjs`.*
