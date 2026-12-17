import type { ModuleId, SubtesId, TopicId } from '../lib/types'

export interface ModuleMeta {
  id: ModuleId
  subtes: SubtesId
  title: string
  /** One sentence: what is tested / what you will learn. */
  summary: string
  group: 'Strategi' | 'Verbal' | 'Numerik' | 'Figural' | 'Materi' | 'Aspek'
  /** Topics used for "Latihan mandiri" in this module. */
  practiceTopics: TopicId[]
}

export const MODULES: ModuleMeta[] = [
  // ---------------- TWK ----------------
  {
    id: 'twk-strategi',
    subtes: 'twk',
    title: 'Strategi Menjawab TWK HOTS',
    summary: 'Pola umum soal kasus TWK: baca kalimat tanya, coret opsi jebakan, pilih yang paling konstitusional.',
    group: 'Strategi',
    practiceTopics: ['nasionalisme', 'integritas', 'bela-negara', 'pilar-negara', 'bahasa-negara'],
  },
  {
    id: 'nasionalisme',
    subtes: 'twk',
    title: 'Nasionalisme',
    summary: 'Mendahulukan kepentingan nasional, persatuan dalam keberagaman, dan semangat kebangsaan.',
    group: 'Materi',
    practiceTopics: ['nasionalisme'],
  },
  {
    id: 'integritas',
    subtes: 'twk',
    title: 'Integritas',
    summary: 'Kejujuran, anti-korupsi, gratifikasi, konflik kepentingan, dan konsistensi pada aturan.',
    group: 'Materi',
    practiceTopics: ['integritas'],
  },
  {
    id: 'bela-negara',
    subtes: 'twk',
    title: 'Bela Negara',
    summary: 'Dasar hukum, lima nilai dasar bela negara, dan wujud bela negara sesuai profesi.',
    group: 'Materi',
    practiceTopics: ['bela-negara'],
  },
  {
    id: 'pilar-negara',
    subtes: 'twk',
    title: 'Pilar Negara',
    summary: 'Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika, pasal kunci, dan hierarki peraturan.',
    group: 'Materi',
    practiceTopics: ['pilar-negara'],
  },
  {
    id: 'bahasa-negara',
    subtes: 'twk',
    title: 'Bahasa Negara',
    summary: 'Kalimat efektif, ide pokok, kata baku, ejaan, dan kedudukan bahasa Indonesia.',
    group: 'Materi',
    practiceTopics: ['bahasa-negara'],
  },
  // ---------------- TIU ----------------
  {
    id: 'tiu-strategi',
    subtes: 'tiu',
    title: 'Strategi Mengerjakan TIU',
    summary: 'Sapu soal cepat dulu, batas waktu per soal, cek satuan & perkiraan, dan back-solving.',
    group: 'Strategi',
    practiceTopics: ['silogisme', 'berhitung', 'deret', 'perbandingan-kuantitatif', 'soal-cerita'],
  },
  {
    id: 'analogi',
    subtes: 'tiu',
    title: 'Analogi Verbal',
    summary: 'Menemukan hubungan dua kata lalu menerapkannya pada pasangan lain.',
    group: 'Verbal',
    practiceTopics: ['analogi'],
  },
  {
    id: 'silogisme',
    subtes: 'tiu',
    title: 'Silogisme',
    summary: 'Menarik kesimpulan yang pasti benar dari premis "semua", "sebagian", dan "jika–maka".',
    group: 'Verbal',
    practiceTopics: ['silogisme'],
  },
  {
    id: 'analitis',
    subtes: 'tiu',
    title: 'Penalaran Analitis',
    summary: 'Menyusun posisi/urutan dari beberapa syarat dengan cepat dan tanpa salah.',
    group: 'Verbal',
    practiceTopics: ['analitis'],
  },
  {
    id: 'berhitung',
    subtes: 'tiu',
    title: 'Berhitung Cepat',
    summary: 'Pecahan, persen, selisih kuadrat, dan trik menghitung tanpa bersusun.',
    group: 'Numerik',
    practiceTopics: ['berhitung'],
  },
  {
    id: 'deret',
    subtes: 'tiu',
    title: 'Deret Angka & Huruf',
    summary: 'Urutan pengecekan pola: selisih, bertingkat, kali, selang-seling, pangkat, huruf.',
    group: 'Numerik',
    practiceTopics: ['deret'],
  },
  {
    id: 'perbandingan-kuantitatif',
    subtes: 'tiu',
    title: 'Perbandingan Kuantitatif',
    summary: 'Membandingkan nilai x dan y secepat mungkin, termasuk kapan "tidak dapat ditentukan".',
    group: 'Numerik',
    practiceTopics: ['perbandingan-kuantitatif'],
  },
  {
    id: 'soal-cerita',
    subtes: 'tiu',
    title: 'Soal Cerita',
    summary: 'Rumus cepat kerja bersama, kecepatan, diskon, perbandingan, umur, rata-rata, dan bunga.',
    group: 'Numerik',
    practiceTopics: ['soal-cerita'],
  },
  {
    id: 'figural-analogi',
    subtes: 'tiu',
    title: 'Analogi Gambar',
    summary: 'Menemukan perubahan gambar A ke B lalu menerapkannya pada gambar C.',
    group: 'Figural',
    practiceTopics: ['figural-analogi'],
  },
  {
    id: 'figural-ketidaksamaan',
    subtes: 'tiu',
    title: 'Ketidaksamaan Gambar',
    summary: 'Mencari satu gambar yang berbeda: cermin vs rotasi, jumlah elemen.',
    group: 'Figural',
    practiceTopics: ['figural-ketidaksamaan'],
  },
  {
    id: 'figural-serial',
    subtes: 'tiu',
    title: 'Serial Gambar',
    summary: 'Melanjutkan pola gambar: rotasi, perpindahan, arsiran, dan jumlah elemen.',
    group: 'Figural',
    practiceTopics: ['figural-serial'],
  },
  // ---------------- TKP ----------------
  {
    id: 'tkp-pola-5-poin',
    subtes: 'tkp',
    title: 'Pola 5 Poin TKP',
    summary: 'Cara penilaian TKP, ciri opsi bernilai 5, kata jebakan, dan teknik eliminasi.',
    group: 'Strategi',
    practiceTopics: ['pelayanan-publik', 'jejaring-kerja', 'sosial-budaya', 'tik', 'profesionalisme', 'anti-radikalisme'],
  },
  {
    id: 'pelayanan-publik',
    subtes: 'tkp',
    title: 'Pelayanan Publik',
    summary: 'Melayani warga sesuai standar: ramah, adil, solutif, dan tetap sesuai prosedur.',
    group: 'Aspek',
    practiceTopics: ['pelayanan-publik'],
  },
  {
    id: 'jejaring-kerja',
    subtes: 'tkp',
    title: 'Jejaring Kerja',
    summary: 'Membangun dan menjaga kerja sama di dalam dan antarunit.',
    group: 'Aspek',
    practiceTopics: ['jejaring-kerja'],
  },
  {
    id: 'sosial-budaya',
    subtes: 'tkp',
    title: 'Sosial Budaya',
    summary: 'Beradaptasi dan bekerja efektif di masyarakat majemuk.',
    group: 'Aspek',
    practiceTopics: ['sosial-budaya'],
  },
  {
    id: 'tik',
    subtes: 'tkp',
    title: 'Teknologi Informasi & Komunikasi',
    summary: 'Memanfaatkan TIK untuk kinerja dan menjaga keamanan informasi.',
    group: 'Aspek',
    practiceTopics: ['tik'],
  },
  {
    id: 'profesionalisme',
    subtes: 'tkp',
    title: 'Profesionalisme',
    summary: 'Tanggung jawab, disiplin, kualitas kerja, dan mengakui kesalahan.',
    group: 'Aspek',
    practiceTopics: ['profesionalisme'],
  },
  {
    id: 'anti-radikalisme',
    subtes: 'tkp',
    title: 'Anti Radikalisme',
    summary: 'Setia pada Pancasila, menolak kekerasan, dan menyikapi paham radikal dengan tepat.',
    group: 'Aspek',
    practiceTopics: ['anti-radikalisme'],
  },
]

export const MODULE_BY_ID = Object.fromEntries(MODULES.map((m) => [m.id, m])) as Record<ModuleId, ModuleMeta>

export function modulesOf(subtes: SubtesId): ModuleMeta[] {
  return MODULES.filter((m) => m.subtes === subtes)
}

export function subtesOfTopic(topic: TopicId): SubtesId {
  return MODULE_BY_ID[topic].subtes
}

export function topicTitle(topic: TopicId): string {
  return MODULE_BY_ID[topic].title
}

/** Splits a trick id (`moduleId:slug`) into its parts. */
export function parseTrickId(trickId: string): { moduleId: ModuleId; slug: string } {
  const [moduleId, slug] = trickId.split(':')
  return { moduleId: moduleId as ModuleId, slug }
}
