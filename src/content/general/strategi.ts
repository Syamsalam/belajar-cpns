export interface StrategySection {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  table?: { head: string[]; rows: string[][] }
}

export const STRATEGI: StrategySection[] = [
  {
    id: 'aturan',
    title: 'Aturan main SKD 2024',
    paragraphs: [
      'SKD dikerjakan dengan sistem CAT: 110 soal dalam 100 menit, rata-rata sekitar 54 detik per soal. Kamu harus melewati ambang batas KETIGA subtes sekaligus — gagal di satu subtes berarti tidak lulus SKD meskipun total nilainya tinggi.',
    ],
    table: {
      head: ['Subtes', 'Soal', 'Penilaian', 'Nilai maks.', 'Ambang batas', 'Artinya'],
      rows: [
        ['TWK', '30', 'Benar 5, salah/kosong 0', '150', '65', 'Minimal 13 benar'],
        ['TIU', '35', 'Benar 5, salah/kosong 0', '175', '80', 'Minimal 16 benar'],
        ['TKP', '45', 'Tiap opsi 1–5, kosong 0', '225', '166', 'Rata-rata ±3,69 per soal'],
      ],
    },
    bullets: [
      'Sumber: Keputusan Menteri PANRB Nomor 321 Tahun 2024 tentang Nilai Ambang Batas SKD Pengadaan PNS T.A. 2024.',
      'Lulusan cumlaude dan diaspora: nilai kumulatif minimal 311 dengan TIU minimal 85.',
      'Penyandang disabilitas, putra/putri Papua, dan putra/putri daerah tertinggal: nilai kumulatif minimal 286 dengan TIU minimal 60.',
      'Ketentuan bisa berubah setiap tahun — selalu cek pengumuman resmi tahun berjalan.',
    ],
  },
  {
    id: 'urutan',
    title: 'Urutan mengerjakan',
    paragraphs: [
      'Di CAT kamu bebas melompat ke nomor mana pun. Banyak peserta memakai urutan TKP → TIU → TWK: TKP dikerjakan saat pikiran masih segar karena bobotnya paling besar dan ambang batasnya paling tinggi, TIU di tengah saat daya hitung masih baik, dan TWK di akhir dengan batas waktu ketat agar tidak terjebak berpikir terlalu lama.',
      'Kalau kamu lebih cepat membaca daripada berhitung, urutan TKP → TWK → TIU juga baik. Yang penting: tentukan urutanmu sejak latihan dan gunakan terus saat tryout.',
    ],
  },
  {
    id: 'waktu',
    title: 'Pembagian waktu 100 menit',
    table: {
      head: ['Skema', 'TKP (45)', 'TIU (35)', 'TWK (30)', 'Review'],
      rows: [
        ['A — TKP → TIU → TWK', '35 menit', '35 menit', '25 menit', '5 menit'],
        ['B — patokan longgar', '30–35 menit', '40–45 menit', '20–25 menit', '5–8 menit'],
      ],
    },
    bullets: [
      'Patokan bukan target kaku: jika satu soal sudah 1,5–2 kali waktu normal dan masih buntu, isi jawaban sementara, tandai ragu-ragu, lalu lanjut.',
      'Lihat jam di menit ke-35 dan ke-70 untuk memastikan kamu masih sesuai jadwal.',
    ],
  },
  {
    id: 'putaran',
    title: 'Kerjakan dalam tiga putaran',
    bullets: [
      'Putaran 1 — cepat & pasti: sapu semua soal yang langsung terlihat jawabannya untuk mengamankan skor dasar.',
      'Putaran 2 — soal yang ditandai: kembali ke soal panjang/hitungan dengan gambaran sisa waktu yang jelas.',
      'Putaran 3 — review & tebakan cerdas: eliminasi opsi yang pasti salah, lalu pilih dari sisanya. Jangan membuka ulang soal yang sudah mantap.',
    ],
  },
  {
    id: 'jangan-kosong',
    title: 'Jangan pernah mengosongkan jawaban',
    paragraphs: [
      'SKD tidak memakai nilai minus. Di TWK/TIU, tebakan setelah eliminasi tetap punya peluang benar; di TKP, opsi terburuk pun masih bernilai 1, sedangkan soal kosong bernilai 0. Lima menit terakhir khusus untuk memastikan tidak ada nomor yang kosong.',
    ],
  },
  {
    id: 'cara-belajar',
    title: 'Cara memakai aplikasi ini',
    bullets: [
      'Belajar per modul: baca trik → coba jawab contoh → buka penerapan langkah demi langkah → latihan 5 soal dengan umpan balik langsung.',
      'Mulai dari modul strategi tiap subtes, lalu modul materi yang paling lemah.',
      'Tryout lengkap minimal sekali seminggu dengan urutan dan pembagian waktu yang sama.',
      'Setelah tryout, buka analisis: tiga topik terlemah langsung ditautkan ke modulnya. Ulangi siklus belajar → tryout → analisis.',
      'Soal TIU dibuat otomatis sehingga setiap latihan dan tryout acak selalu berisi soal baru.',
    ],
  },
  {
    id: 'hari-h',
    title: 'H-1 dan hari ujian',
    bullets: [
      'H-1: jangan memulai materi baru; cukup mengulang ringkasan trik dan beristirahat cukup.',
      'Coba juga simulasi CAT resmi BKN di https://cat.bkn.go.id/simulasi agar terbiasa dengan tampilannya.',
      'Datang lebih awal, siapkan dokumen yang diminta panitia, dan baca petunjuk di layar sebelum mulai.',
      'Saat ujian: tarik napas, ikuti urutan dan pembagian waktu yang sudah kamu latih.',
    ],
  },
]
