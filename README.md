
# NBE Global Company Profile

> **STATUS: DEMO**

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
## Status Proyek

Proyek ini masih berupa **demo** dan sedang dalam tahap pengembangan. Beberapa bagian mungkin masih menggunakan data contoh dan belum siap digunakan sebagai website produksi.

Pengembangan proyek ini dapat dilanjutkan kembali pada waktu yang akan datang ketika diperlukan. Fitur, konten, integrasi, dan detail visual masih dapat berubah selama proses pengembangan.
This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.
## Fitur Demo

- Landing page company profile yang responsif
- Dukungan bahasa Inggris dan Indonesia pada konten utama
- Section produk dan metrik perusahaan
- Informasi quality assurance dan proses ekspor
- Estimator sederhana untuk kebutuhan produk
- Form request for quotation (RFQ)
- Animasi reveal saat section masuk ke viewport

## Teknologi

- [Next.js](https://nextjs.org/) 16
- React 19
- Tailwind CSS 4
- React Icons

## Menjalankan Secara Lokal

Pastikan Node.js sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Perintah Tersedia

```bash
npm run dev      # Menjalankan development server
npm run lint     # Memeriksa masalah linting
npm run build    # Membuat build production
npm run start    # Menjalankan build production
```

## Struktur Utama

```text
src/
	app/                 # Entry page, layout, dan global styles
	components/home/     # Komponen setiap section landing page
	lib/                 # Utilitas dan konfigurasi i18n
public/                # Asset statis
```

## Catatan Pengembangan Lanjutan

Beberapa pekerjaan yang dapat dilakukan pada tahap berikutnya:

- Mengganti data demo dengan konten final perusahaan
- Menghubungkan form RFQ dengan backend atau layanan email
- Menambahkan validasi form dan notifikasi pengiriman
- Menambahkan asset produk dan dokumentasi ekspor yang sebenarnya
- Melakukan pengujian lint, build, dan responsivitas secara menyeluruh

## Disclaimer

Proyek ini dibuat sebagai demo/prototipe untuk kebutuhan eksplorasi desain dan pengembangan. Jangan menggunakan data, form, atau informasi pada proyek ini sebagai representasi final tanpa verifikasi dan persetujuan lebih lanjut.
## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
