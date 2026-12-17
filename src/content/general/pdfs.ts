import type { ModuleId } from '../../lib/types'

export interface PdfLink {
  title: string
  /** Path relative to PDF_ROOT (the local Belajar_CPNS folder). */
  path: string
  note?: string
}

const T23 = 'Soal_CPNS_2023'
const MATERI = `${T23}/Materi SKD CPNS`
const TWK = `${MATERI}/MATERI TWK`
const TIU = `${MATERI}/MATERI TIU`
const TKP = `${MATERI}/MATERI TKP`
const LS1 = `${T23}/LATIHAN SOAL CPNS 1`
const B24 = 'Bank_Soal_CPNS_2024'

/** Curated local practice files per module (shown only when running locally). */
export const PDF_LINKS: Partial<Record<ModuleId, PdfLink[]>> = {
  'twk-strategi': [
    { title: 'Ringkasan Materi TWK SKD 2024', path: `${LS1}/Salinan File 2 - Ringkasan Materi TWK SKD CPNS 2024.pdf` },
    { title: 'Materi TWK SKD 2024 (versi lengkap)', path: `${LS1}/Salinan File 5 - Materi TWK SKD CPNS 2024 Versi Lengkap.pdf` },
    { title: 'Tryout TWK 2024 + pembahasan (JadiASN)', path: `${B24}/01_Latihan_Soal_2024/Soal TWK CPNS 2024 + Pembahasan - Tryout JadiASN.pdf` },
  ],
  nasionalisme: [{ title: 'TWK Nasionalisme', path: `${TWK}/TWK Nasionalisme.pdf` }],
  integritas: [
    { title: 'TWK Integritas', path: `${TWK}/TWK Integritas.pdf` },
    { title: 'Materi TWK Integritas', path: `${TWK}/Materi TWK Integritas.pdf` },
  ],
  'bela-negara': [
    { title: 'TWK Bela Negara', path: `${TWK}/TWK Bela Negara.pdf` },
    { title: 'Modul Bela Negara', path: `${TWK}/MODUL BELA NEGARA.pdf` },
    { title: 'TWK Sub Bela Negara', path: `${TWK}/TWK SUB BELA NEGARA.pdf` },
  ],
  'pilar-negara': [
    { title: 'Tabel Praktis UUD 1945', path: `${TWK}/Tabel Praktis UUD 1945.pdf` },
    { title: 'Hafalan UUD 1945 Amandemen', path: `${TWK}/Materi - Hafalan UUD 1945 Amandemen.pdf` },
    { title: 'TWK Pilar Kebangsaan', path: `${TWK}/TWK Pilar Kebangsaan.pdf` },
    { title: 'Empat Pilar Berbangsa dan Bernegara', path: `${TWK}/EMPAT PILAR Berbangsa dan Bernegara (TWK).pdf` },
  ],
  'bahasa-negara': [
    { title: 'Bahasa Indonesia (materi TWK)', path: `${TWK}/BAHASA INDONESIA.pdf` },
    { title: 'Bahasa Indonesia (latihan)', path: `${TWK}/Bahasa Indonesia(1).pdf` },
  ],
  'tiu-strategi': [
    { title: 'Materi TIU SKD 2024 (versi lengkap)', path: `${LS1}/Salinan File 6 - Materi TIU SKD CPNS 2024 ( Versi Lengkap ).pdf` },
    { title: 'Rumus Serba Cepat', path: `${TIU}/RUMUS SERBA CEPAT.pdf`, note: 'Cara biasa vs cara cepat' },
  ],
  analogi: [{ title: 'TIU Verbal', path: `${TIU}/TIU VERBAL.pdf` }],
  silogisme: [
    { title: 'Penalaran Silogisme dan Analitik', path: `${TIU}/MATERI TIU penalaran SILOGISME dan ANALITIK.pdf` },
    { title: 'Penalaran Logis', path: `${TIU}/PENALARAN LOGIS.pdf` },
  ],
  analitis: [
    { title: 'TIU Sub Analitis', path: `${TIU}/TIU SUB ANALITIS.pdf` },
    { title: 'Penalaran Silogisme dan Analitik', path: `${TIU}/MATERI TIU penalaran SILOGISME dan ANALITIK.pdf` },
  ],
  berhitung: [
    { title: 'Rumus Serba Cepat', path: `${TIU}/RUMUS SERBA CEPAT.pdf` },
    { title: 'Aritmatika', path: `${TIU}/ARITMATIKA.pdf` },
    { title: 'TIU Sub Prosentase', path: `${TIU}/TIU SUB PROSENTASE.pdf` },
  ],
  deret: [
    { title: 'Baris Deret TIU', path: `${TIU}/BARIS DERET TIU.pdf` },
    { title: 'TIU Sub Deret Angka dan Huruf', path: `${TIU}/TIU SUB DERET ANGKA DAN HURUF.pdf` },
  ],
  'perbandingan-kuantitatif': [
    { title: 'Perbandingan', path: `${TIU}/PERBANDINGAN.pdf` },
    { title: 'Perbandingan TIU', path: `${TIU}/PERBANDINGAN TIU.pdf` },
    { title: 'TIU Sub Perbandingan', path: `${TIU}/TIU SUB PERBANDING.pdf` },
  ],
  'soal-cerita': [
    { title: 'Soal Cerita', path: `${TIU}/SOAL CERITA.pdf` },
    { title: 'Jarak, Waktu, Kecepatan', path: `${TIU}/TIU SUB JARAK, WAKTU, KECEPATAN.pdf` },
    { title: 'Aritmatika Sosial', path: `${TIU}/TIU SUB ARITMATIKA SOSIAL.pdf` },
  ],
  'figural-analogi': [
    { title: 'Figural', path: `${TIU}/FIGURAL.pdf` },
    { title: 'Soal Figural 1', path: `${B24}/03_Bank_Soal_Full_AkademiCPNS/SOAL FIGURAL 1.pdf` },
  ],
  'figural-ketidaksamaan': [
    { title: 'Figural Pencerminan', path: `${B24}/03_Bank_Soal_Full_AkademiCPNS/FIGURAL PENCERMINAN.pdf` },
    { title: 'Soal Figural 2', path: `${B24}/03_Bank_Soal_Full_AkademiCPNS/SOAL FIGURAL 2.pdf` },
  ],
  'figural-serial': [
    { title: 'TIU Sub Deret Gambar', path: `${TIU}/TIU SUB DERET GAMBAR.pdf` },
    { title: 'Soal Figural 3', path: `${B24}/03_Bank_Soal_Full_AkademiCPNS/SOAL FIGURAL 3.pdf` },
  ],
  'tkp-pola-5-poin': [
    { title: 'Bongkar Semua Soal TKP', path: `${TKP}/BONGKAR SEMUA SOAL TKP.pdf` },
    { title: 'Materi TKP SKD 2024 (versi lengkap)', path: `${LS1}/Salinan File 7 - Materi TKP SKD CPNS 2024 Versi Lengkap.pdf` },
  ],
  'pelayanan-publik': [{ title: 'TKP Pelayanan Publik', path: `${TKP}/TKP Pelayanan Publik.pdf` }],
  'jejaring-kerja': [{ title: 'TKP Jejaring Kerja', path: `${TKP}/TKP Jejaring Kerja.pdf` }],
  'sosial-budaya': [{ title: 'TKP Sosial Budaya', path: `${TKP}/TKP Sosial Budaya.pdf` }],
  tik: [{ title: 'TKP TIK', path: `${TKP}/TKP TIK.pdf` }],
  profesionalisme: [{ title: 'TKP Profesionalisme', path: `${TKP}/TKP Profesionalisme.pdf` }],
  'anti-radikalisme': [
    { title: 'TKP Anti Radikalisme', path: `${TKP}/TKP Anti Radikalisme.pdf` },
    { title: 'TWK Sub Anti Radikalisme', path: `${TWK}/TWK SUB ANTI RADIKALISME.pdf` },
  ],
}

/** Full practice sets to print or simulate offline. */
export const TRYOUT_PDFS: PdfLink[] = [
  ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) =>
    (['TWK', 'TIU', 'TKP'] as const).map((s) => ({ title: `TO ${n} — ${s} 2023`, path: `${MATERI}/TO 2023/TO ${n} CPNS ${s} 2023.pdf` })),
  ),
  { title: 'Latihan Soal CPNS 2024 HOTS (CatBKN)', path: `${B24}/01_Latihan_Soal_2024/LATIHAN SOAL CPNS 2024 (TWK TIU TKP) UNTUK PERSIAPAN - CATBKN.pdf` },
  { title: 'Latihan SKD 2024 — Paket A', path: `${B24}/01_Latihan_Soal_2024/Latihan SKD CPNS 2024 TWK-TIU-TKP (Tirto) - Paket A.pdf` },
  { title: 'Latihan SKD 2024 — Paket B', path: `${B24}/01_Latihan_Soal_2024/Latihan SKD CPNS 2024 TWK-TIU-TKP (Tirto) - Paket B.pdf` },
  { title: 'Latihan SKD 2024 — Paket C', path: `${B24}/01_Latihan_Soal_2024/Latihan SKD CPNS 2024 TWK-TIU-TKP (Tirto) - Paket C.pdf` },
  { title: 'Kepmen PANRB 321/2024 (resmi)', path: `${B24}/00_Resmi_KemenPANRB/Kepmen PANRB No 321 Tahun 2024 - Nilai Ambang Batas & Materi SKD CPNS 2024.pdf` },
]
