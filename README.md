# Belajar SKD CPNS

Web app untuk belajar **SKD CPNS** per subtes (**TWK, TIU, TKP**). Setiap topik berisi tips & trik cepat, contoh soal, penerapan langkah demi langkah, dan latihan dengan umpan balik langsung. Ada juga **tryout gaya CAT BKN** lengkap dengan analisis kelemahan dan pembahasan.

🌐 **Versi online:** https://syamsalam.github.io/belajar-cpns/

## Fitur

- **Belajar per subtes:** 24 modul.
  - TWK: strategi + 5 materi.
  - TIU: strategi + 10 materi (verbal, numerik, figural).
  - TKP: Pola 5 Poin + 6 aspek.
  - Alur tiap modul: **Tips & Trik → Contoh Soal (coba dulu) → Penerapan bertahap → Latihan 5 soal**.
- **Bank soal orisinal:**
  - TWK 120 soal, TKP 180 soal, dan 48 soal analogi verbal.
  - Soal TIU lain dibuat oleh **generator otomatis**: deret, hitung cepat, perbandingan kuantitatif, soal cerita, silogisme, analitis, dan figural SVG. Setiap kali latihan, soalnya baru.
- **Tryout CAT:**
  - SKD lengkap (110 soal / 100 menit) atau per subtes.
  - Paket 1–4 yang tidak saling tumpang tindih, atau paket acak yang mengutamakan soal yang belum pernah dilihat.
  - Timer tetap berjalan meskipun halaman dimuat ulang.
  - Panel nomor, tanda ragu-ragu, dan pintasan keyboard (A–E, ← →, R).
- **Hasil & analisis:**
  - Nilai dibandingkan dengan ambang batas (65 / 80 / 166).
  - Tiga topik terlemah langsung ditautkan ke modulnya.
  - Pembahasan setiap soal dengan tautan ke trik yang dipakai.
- **Riwayat:**
  - Grafik perkembangan nilai.
  - Ekspor/impor JSON untuk memindahkan riwayat antara laptop dan HP.
- **Lainnya:**
  - Mode gelap.
  - Tampilan responsif untuk HP.
  - Tautan ke PDF latihan lokal (hanya saat dijalankan di laptop).

## Menjalankan di laptop

```bash
npm install
npm run dev        # buka http://localhost:5173/belajar-cpns/
```

### Tautan ke PDF lokal (opsional)

Salin `.env.example` menjadi `.env.local`, lalu isi `PDF_ROOT` dengan folder tempat PDF latihan diunduh:

```
PDF_ROOT=C:\path\ke\folder\Belajar_CPNS
```

- Saat `npm run dev` atau `npm run preview`, setiap modul menampilkan tautan ke PDF yang relevan.
- PDF **tidak pernah** ikut di-build atau dipublikasikan, karena isinya berhak cipta milik penerbit masing-masing.

## Skrip

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm test` | Vitest: validasi konten, generator, penilaian, dan sesi tryout |
| `npm run lint` | ESLint |
| `npm run build` | Typecheck lalu build produksi ke `dist/` |
| `npm run preview` | Menjalankan hasil build secara lokal |

## Struktur

```
src/
  content/     modul & bank soal per subtes (twk/tiu/tkp), meta, registry trik, validator
  generators/  generator soal TIU (deterministik per seed) + uji kebenaran jawaban
  tryout/      perakitan paket, latihan, perhitungan hasil
  store/       state tersimpan di localStorage (sesi, riwayat, progres, tema)
  components/  QuestionView, FigureSvg, WorkedExample, PracticeSession, dll.
  pages/       halaman aplikasi (HashRouter)
plugins/       plugin Vite untuk menyajikan PDF lokal saat dev/preview
docs/          panduan penulisan konten
```

### Menambah atau mengubah konten

1. Baca panduan di `docs/`.
2. ID trik hanya boleh memakai yang ada di `src/content/trickIds.ts`.
3. Validator `src/content/content.test.ts` memeriksa beberapa hal:
   - skema data,
   - jumlah soal per topik,
   - sebaran posisi kunci jawaban,
   - skor TKP harus berupa permutasi 1–5.

## Deploy

Setiap push ke `main` menjalankan workflow `.github/workflows/deploy.yml`: lint → test → build → GitHub Pages.

## Catatan

- Semua soal dan materi ditulis orisinal untuk latihan. Aplikasi ini bukan produk resmi BKN maupun Kementerian PANRB.
- Nilai ambang batas mengacu pada Kepmen PANRB No. 321 Tahun 2024.
- BKN tidak merilis kunci TKP. Skor TKP di sini mengikuti pola penilaian umum (Pola 5 Poin).
