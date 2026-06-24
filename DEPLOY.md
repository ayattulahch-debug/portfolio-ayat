# Portfolio Aji Ayattulah Chomaini - Deployment Documentation

## Status: LIVE ✅

**URL Production:** https://portfolio-main-qkf1450xg-ayattulah.vercel.app
**Alias:** https://portfolio-main-rosy-seven.vercel.app
**Repository:** https://github.com/ayattulahch-debug/portfolio-ayat

---

## Informasi Pribadi yang Digunakan

- **Nama:** Aji Ayattulah Chomaini
- **Pendidikan:** D3 Farmasi, Universitas Mulawarman (2012-2015)
- **Pekerjaan:** Laboran & Penanggung Jawab Gudang, Fakultas Farmasi
- **Email:** ayattulahch@gmail.com
- **WhatsApp:** 0822-1794-3322
- **Lokasi:** Samarinda, Kalimantan Timur, Indonesia
- **GitHub:** https://github.com/ayattulahch-debug
- **Foto:** https://raw.githubusercontent.com/ayattulahch-debug/gudang/main/WhatsApp%20Image%202026-06-24%20at%2009.29.34.jpeg

---

## Yang Sudah Dilakukan

### 1. Ganti Data Pribadi
Semua data Muhammad Fiaz (pemilik asli template) diganti dengan data Aji:
- Home page (hero, bio, traits, FAQ, testimoni, proyek)
- About page (timeline 6 pengalaman kerja)
- Contact page (email, WhatsApp)
- Footer (copyright, sosial media)
- Manifest PWA, layout metadata, OG images
- Bahasa Inggris dibiarkan untuk beberapa section (sesuai permintaan)

### 2. Hapus Sign-In Sepenuhnya
- ❌ Hapus `src/components/layout/sign-in-button.tsx`
- ❌ Hapus `src/lib/auth.ts` & `auth-client.ts`
- ❌ Hapus `src/app/api/auth/[...all]/route.ts`
- ❌ Hapus dependency `better-auth` dari `package.json`
- ❌ Hapus import & rendering `SignInButton` dari `navbar.tsx`
- ✅ 19 packages dihapus dari `node_modules`

### 3. Fix TypeScript
Mengubah signature `delay` callback di 12 file dari `(_: unknown, index: number) =>` menjadi `(index: number) =>` untuk kompatibilitas dengan animejs v4.

### 4. Build Script
Mengubah `build` script di `package.json` menjadi `next build --webpack` (Turbopack tidak support di Windows untuk SWC native).

---

## Cara Edit Setelah Deploy

### Opsi 1: Edit Lokal + Push (Recommended)

```bash
# 1. Edit file di folder project
cd "C:\Users\El syafier\Pictures\website statis\portfolio\portfolio-main"

# 2. Test lokal (opsional)
npm run dev
# Buka http://localhost:3000

# 3. Commit & push ke GitHub
git add .
git commit -m "Deskripsi perubahan"
git push origin main

# 4. Vercel otomatis redeploy (jika sudah connect)
# Atau manual via Vercel dashboard
```

### Opsi 2: Vercel CLI (Direct Deploy)

```bash
cd "C:\Users\El syafier\Pictures\website statis\portfolio\portfolio-main"
npx vercel --prod --yes --scope ayattulah
```

---

## File-File Penting yang Bisa Diedit

| File | Untuk Edit |
|------|-----------|
| `src/components/portfolio/home-page-client.tsx` | Hero, nama, bio, traits, FAQ, proyek |
| `src/components/pages/about-page-client.tsx` | About page, bio, pengalaman kerja |
| `src/components/pages/contact-page-client.tsx` | Kontak info, WhatsApp, email |
| `src/lib/site-config.ts` | URL, sosial media, konfigurasi situs |
| `src/app/about/page.tsx` | Timeline pengalaman kerja |
| `src/app/layout.tsx` | SEO metadata (title, description) |
| `src/components/layout/footer.tsx` | Footer, copyright |
| `src/components/layout/navbar.tsx` | Menu navigasi |
| `src/store/home-store.ts` | State filter (Semua/Farmasi/Web/Data/Admin) |

---

## Environment Variables (Opsional)

Jika ingin setup di Vercel dashboard:
- `NEXT_PUBLIC_SITE_URL` = URL Vercel Anda (untuk SEO)

---

## Catatan Penting

1. **Foto profil** saat ini menggunakan URL raw GitHub. Jika ingin self-host, simpan foto di `public/` dan ganti URL di:
   - `src/components/portfolio/home-page-client.tsx`
   - `src/components/pages/about-page-client.tsx`

2. **Bahasa Inggris** dibiarkan di beberapa section (testimoni default, FAQ standar) sesuai permintaan.

3. **SWC Warning** saat build di Windows - ini normal, Vercel build di Linux berjalan lancar.

4. **GitHub Stats & Blog** dihapus dari home page karena tidak ada akun GitHub/blog. Bisa ditambahkan nanti jika perlu.

5. **Vercel Scope:** Project ini di-deploy di scope `ayattulah` (akun Vercel Anda).

---

## Workflow Update Harian

1. **Edit file** → folder project lokal
2. **Test** → `npm run dev` (localhost:3000)
3. **Commit** → `git add . && git commit -m "..."`
4. **Push** → `git push origin main`
5. **Deploy** → otomatis via GitHub integration, atau manual `npx vercel --prod`

---

## Troubleshooting

### Build Gagal di Windows
Gunakan `npm run build` atau `npx next build --webpack` (bukan Turbopack).

### Node.js Tidak Terdeteksi
Tambah PATH manual: `set PATH=C:\Program Files\nodejs;%PATH%`

### Git Tidak Terdeteksi
Tambah PATH manual: `set PATH=C:\Program Files\Git\bin;%PATH%`

### PowerShell Execution Policy Error
Gunakan `cmd /c "perintah"` untuk bypass policy.

---

## Tech Stack

- **Framework:** Next.js 16.2.6 (App Router)
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS 4 + Panda CSS
- **State:** Zustand
- **UI:** Retro-modern components
- **Package Manager:** Bun (recommended) / npm
- **Deployment:** Vercel (gratis)
- **Repository:** GitHub

---

## Lisensi

Template asli oleh [Muhammad Fiaz](https://github.com/muhammad-fiaz/portfolio) (MIT License).
Konten dan data pribadi: © 2026 Aji Ayattulah Chomaini.
