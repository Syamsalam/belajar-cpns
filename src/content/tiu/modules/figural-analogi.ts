import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'figural-analogi',
  intro: [
    'Soal analogi gambar menampilkan pasangan gambar A : B, lalu gambar C : ?. Tugasmu menemukan perubahan yang membuat A menjadi B, kemudian menerapkan perubahan yang sama pada C untuk memilih gambar yang hilang.',
    'Perubahan yang paling sering dipakai adalah rotasi (45°, 90°, atau 180°), pencerminan, perubahan arsiran, perubahan ukuran, serta penambahan atau pengurangan elemen. Satu soal bisa memadukan dua perubahan sekaligus, jadi periksa atributnya satu per satu.',
  ],
  tricks: [
    {
      id: 'figural-analogi:cari-transformasi',
      title: 'Temukan transformasi A → B',
      summary: 'Bandingkan A dan B atribut demi atribut, tulis perubahannya dengan kata singkat, lalu terapkan daftar perubahan yang sama pada C.',
      points: [
        'Daftar cek: bentuk, jumlah elemen, posisi, arah (rotasi), cermin, arsiran, dan ukuran.',
        'Tulis aturannya singkat di kertas buram, misalnya "putar 90° searah jarum jam + arsiran jadi penuh".',
        'Untuk rotasi, lacak satu titik khas (ujung panah, kaki huruf F, bendera) dan lihat ke mana titik itu berpindah.',
        'Rotasi 180° membalik atas-bawah SEKALIGUS kiri-kanan, sedangkan cermin hanya membalik satu arah (kiri-kanan atau atas-bawah).',
        'Bayangkan hasil perubahan pada C sebelum melihat opsi, lalu cari opsi yang sama persis.',
      ],
      example: 'A: panah ke atas, kosong → B: panah ke kanan, terarsir. Aturannya "putar 90° searah jarum jam + arsir". C: segitiga menunjuk ke kiri, kosong → jawabannya segitiga menunjuk ke atas, terarsir.',
      pitfall: 'Menyalin bentuk hasil B ke jawaban. Yang dipindahkan ke C adalah ATURAN perubahannya, bukan gambarnya.',
    },
    {
      id: 'figural-analogi:satu-atribut',
      title: 'Satu atribut per langkah',
      summary: 'Jangan menilai opsi secara utuh. Periksa satu atribut pada kelima opsi, coret yang salah, lalu lanjut ke atribut berikutnya.',
      points: [
        'Mulai dari atribut yang paling mudah dilihat: arsiran atau warna, lalu jumlah elemen, lalu bentuk.',
        'Sisakan arah rotasi dan cermin untuk tahap terakhir karena paling membutuhkan ketelitian.',
        'Setiap atribut biasanya mencoret satu atau dua opsi. Jika semua opsi lolos, atribut itu bukan pembeda; pindah ke atribut lain.',
      ],
      pitfall: 'Memilih opsi yang "terlihat mirip". Pengecoh sering hanya berbeda arah putar atau berupa hasil cermin.',
    },
  ],
  examples: [
    {
      id: 'figural-analogi-contoh-1',
      title: 'Perubahan tunggal: rotasi 90°',
      generated: { topic: 'figural-analogi', seed: 3 },
      takeaway: 'Tentukan aturan A → B lebih dulu, lalu cek opsi satu atribut demi satu atribut.',
    },
    {
      id: 'figural-analogi-contoh-2',
      title: 'Cermin, bukan rotasi',
      generated: { topic: 'figural-analogi', seed: 10 },
      takeaway: 'Bayangkan hasil perubahan pada C sebelum melihat opsi agar tidak terkecoh pengecoh yang mirip.',
    },
    {
      id: 'figural-analogi-contoh-3',
      title: 'Perubahan ganda: rotasi lalu arsiran dibalik',
      generated: { topic: 'figural-analogi', seed: 4 },
      takeaway: 'Jika ada dua perubahan, cek keduanya; opsi yang hanya memenuhi satu perubahan adalah jebakan.',
    },
  ],
  videos: [
    {
      title: 'Pembahasan soal figural TIU CPNS 2024',
      channel: 'Privat Al Faiz',
      url: 'https://www.youtube.com/watch?v=NowDnswfRvk',
    },
    {
      title: 'Latihan soal figural asli terbaru beserta pembahasannya',
      channel: 'Sang Tutor',
      url: 'https://www.youtube.com/watch?v=jUp-QMT4BRI',
    },
  ],
}

export default mod
