# osiverbwi.github.io — Portofolio Multidisiplin HALIMIK

Website portofolio resmi **HALIMIK (`osiverbwi`)** dengan gaya desain **Modern Editorial Minimalist**, dibangun menggunakan **React + Vite + Tailwind CSS + Framer Motion + HashRouter** dan dukungan pilihan bahasa **Indonesia (`ID`)**, **English (`EN`)**, dan **Mandarin (`中文`)**.

## Teknologi

- React 18 + TypeScript
- Vite 5 (`base: '/'` untuk `https://osiverbwi.github.io/`)
- Tailwind CSS
- Framer Motion
- React Router (`HashRouter`)

## Cara Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Cara Memperbarui Isi Konten

Seluruh data portofolio dipisahkan dari komponen antarmuka agar mudah dirawat di folder `src/data/`:

- `src/data/profile.ts` — Ringkasan profil, lokasi, dan tautan publik
- `src/data/expertise.ts` — 4 pilar keahlian
- `src/data/projects.ts` — Daftar proyek, studi kasus, dan placeholder aset gambar
- `src/data/experience.ts` — Riwayat kerja
- `src/data/education.ts` — Pendidikan
- `src/data/credentials.ts` — Sertifikasi & nomor kredensial
- `src/data/recognition.ts` — Penghargaan & pencapaian

## Cara Menambahkan Gambar Asli

1. Simpan gambar proyek (PNG/JPG/WebP) ke dalam folder `public/assets/`.
2. Tambahkan properti `src: '/assets/nama-gambar.webp'` pada item aset yang sesuai di `src/data/projects.ts`.

## Catatan Privasi & Deploy GitHub Pages

- File CV PDF, folder `private/`, dan nomor telepon pribadi tidak dipublikasikan.
- Workflow GitHub Actions sudah disiapkan di `.github/workflows/deploy.yml`. Saat siap mempublikasikan ke GitHub Pages, pastikan menu **Settings → Pages → Source** di GitHub disetel ke **GitHub Actions**.
