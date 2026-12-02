# Pedoman Pembuatan & Pemeliharaan Artikel Blog (`blog/*.html`)

Aturan ini wajib dipatuhi setiap kali membuat artikel baru atau memperbarui artikel di folder `blog/`.

## 1. Anti-Kanibalisasi & Penentuan Judul
- **Cek artikel existing terlebih dahulu**: Sebelum menentukan topik, slug, `<title>`, dan `<h1>`, periksa seluruh file di `blog/*.html` (jalankan `node scripts/check-blog-standards.mjs`).
- **Dilarang bentrok atau kanibalisasi antar-artikel blog**:
  - Tidak boleh ada dua artikel blog yang memiliki `<title>`, `<h1>`, `headline`, atau target kata kunci utama yang sama/tumpang tindih.
  - Setiap artikel harus memiliki *search intent* dan sudut pembahasan yang unik (contoh: panduan kurasi, daftar ide bernomor, perbandingan alokasi budget, kriteria pemilihan vendor/produsen, alur/checklist pemesanan, atau panduan teknis material/kemasan).
  - Sinkronkan `<title>`, `meta[property="og:title"]`, `meta[name="twitter:title"]`, `<h1>`, dan JSON-LD `headline` secara konsisten (HTML entitas `&amp;` pada tag HTML, karakter `&` polos pada string JSON-LD).
  - **Dilarang menggunakan tanda titik dua (`:`) pada judul artikel** (`<title>`, `meta[property="og:title"]`, `meta[name="twitter:title"]`, `<h1>`, breadcrumb `aria-current="page"`, JSON-LD `headline` & `BreadcrumbList` posisi 3, `.hl-related-card__title`, dan kartu `.hl-card__title` di `blog.html`). Gunakan kata penghubung alami seperti *untuk*, *dengan*, *dari*, atau *dan* agar judul tetap mengalir tanpa tanda titik dua.

## 2. Struktur Konten, SEO/AEO/GEO & Penulis
- **Penulis resmi**: Gunakan **Laudya Regina Julia** (`Content Writer & Konsultan Hampers Lebaran`) dengan foto `../assets/images/foto-regina.webp` pada `.hl-author-byline` (di atas `<article>`) dan `.hl-author-bio` (di luar `</article>`).
- **Kotak Ringkasan**: Jika menyertakan kotak/heading ringkasan di awal artikel, beri judul **`Ringkasan`** (jangan gunakan kata `Ringkasan Inti`).
- **Tautan internal wajib di dalam `<article class="hl-article-body">`**:
  - Tautkan halaman utama situs secara natural: `../index.html`, `../tentang.html`, `../paket.html`, `../portofolio.html`, `../blog.html`, `../faq.html`, dan `../kontak.html`.
  - Sertakan minimal 1 tautan ke artikel blog lain yang relevan di dalam badan `<article>`.
- **Structured Data (JSON-LD)**: Wajib memuat `BlogPosting`, `BreadcrumbList`, dan `FAQPage` yang valid sesuai `node scripts/audit-schema.mjs`.

## 3. Penataan Bagian Bawah Artikel
- Letakkan seluruh elemen di bawah ini **di luar `</article>`** (tetap di dalam kolom utama `.col-lg-8`):
  1. Kotak CTA WhatsApp (`.hl-info-box`).
  2. Bagian artikel terkait (`.row.g-3` berisi 3 kartu `.col-sm-6.col-lg-4` dengan class `.hl-related-card`):
     - Heading `<h2>` memakai ikon SVG dokumen hijau `stroke="var(--hl-accent, #37594f)"` (jangan pakai emoji buku `📚`).
     - Meta `.hl-related-card__cat` wajib berformat **`<Kategori> &nbsp;&middot;&nbsp; <DD Bulan YYYY>`** sesuai kategori & tanggal artikel tujuan (jangan pakai label `Cluster 1/2/3`, `Pilar`, atau `&bull;`).
     - Tombol CTA `.hl-related-card__cta` seragam bertuliskan **`Baca artikel &rarr;`**.
     - Gambar thumbnail wajib memakai `loading="lazy"`.
  3. Blok bio penulis `.hl-author-bio` (`Laudya Regina Julia`).

## 4. Indeks, Sitemap & Verifikasi Akhir
- Daftarkan setiap artikel blog baru ke `blog.html` dan `sitemap.xml` beserta thumbnail `.webp` di `assets/images/`.
- Pastikan logo navbar/footer tetap berbentuk persegi melengkung (`border-radius: 10px`) dan teks aksen brand `.hl-brand-accent` berwarna hijau (`var(--hl-accent)`).
- Setelah selesai mengedit atau menambah artikel, wajib menjalankan kedua pemeriksaan berikut hingga 0 error:
  - `node scripts/check-blog-standards.mjs`
  - `node scripts/audit-schema.mjs`
