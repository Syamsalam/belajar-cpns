import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'figural-serial',
  intro: [
    'Soal serial gambar menampilkan beberapa gambar berurutan yang berubah mengikuti aturan tetap. Kamu diminta menentukan gambar berikutnya atau gambar yang hilang di tengah deret.',
    'Aturannya biasanya berupa rotasi dengan sudut tetap, perpindahan elemen kecil, arsiran yang berselang-seling, atau jumlah elemen yang bertambah dan berkurang secara teratur. Perlakukan setiap atribut seperti deret angka: temukan polanya satu per satu, lalu lanjutkan satu langkah.',
  ],
  tricks: [
    {
      id: 'figural-serial:pola-rotasi',
      title: 'Besar & arah rotasi',
      summary: 'Tentukan berapa derajat gambar berputar setiap langkah dan ke arah mana, lalu lanjutkan perputaran itu satu langkah lagi.',
      points: [
        'Lacak satu bagian khas (ujung panah, sudut terarsir) dari gambar 1 ke gambar 2, lalu pastikan perputaran yang sama berlaku dari gambar 2 ke gambar 3.',
        'Sudut yang paling umum: 45° (seperdelapan putaran) dan 90° (seperempat putaran).',
        'Searah jarum jam: atas → kanan → bawah → kiri. Berlawanan arah jarum jam: atas → kiri → bawah → kanan.',
        'Sudut rotasi bisa bertambah (45°, 90°, 135°, ...); catat besar sudut setiap langkah seperti deret angka.',
        'Tentukan arah akhir sebelum melihat opsi, misalnya "panah menunjuk ke kiri bawah".',
      ],
      pitfall: 'Bentuk simetris (persegi, bintang) bisa tampak tidak berputar. Lacak elemen penanda, bukan garis luar bentuknya.',
    },
    {
      id: 'figural-serial:pola-posisi',
      title: 'Lacak perpindahan posisi',
      summary: 'Elemen kecil seperti titik atau lingkaran kecil sering berpindah sudut atau sisi dengan langkah tetap. Catat posisinya di setiap gambar sebagai angka.',
      points: [
        'Beri nomor posisi searah jarum jam, misalnya kiri atas = 1, kanan atas = 2, kanan bawah = 3, kiri bawah = 4.',
        'Tulis urutan posisinya (1, 2, 3, ...) lalu lanjutkan seperti deret; setelah 4 kembali ke 1.',
        'Jika ada dua elemen yang bergerak, lacak masing-masing secara terpisah karena arah dan langkahnya bisa berbeda.',
      ],
      pitfall: 'Memperhatikan bentuk besar yang diam, padahal yang berubah adalah posisi elemen kecil.',
    },
    {
      id: 'figural-serial:pola-arsiran',
      title: 'Arsiran berselang-seling',
      summary: 'Warna atau arsiran sering bergantian dengan siklus tetap, misalnya kosong–penuh–kosong–penuh atau kosong–garis–penuh lalu berulang.',
      points: [
        'Tulis arsiran setiap gambar dengan kode huruf: K (kosong), G (arsir garis), P (penuh), S (setengah).',
        'Cari panjang siklusnya (biasanya 2 atau 3), lalu lanjutkan kodenya.',
        'Arsiran bisa bergerak bersama rotasi: bagian yang terarsir berpindah satu sektor setiap langkah.',
      ],
      pitfall: 'Menyimpulkan pola dari dua gambar saja. Siklus tiga langkah baru terlihat setelah tiga atau empat gambar.',
    },
    {
      id: 'figural-serial:pola-jumlah',
      title: 'Jumlah elemen bertambah atau berkurang',
      summary: 'Hitung elemen pada setiap gambar. Jumlahnya sering membentuk deret sederhana, misalnya 1, 2, 3, 4 atau 5, 4, 3, 2.',
      points: [
        'Tulis jumlah elemen di bawah setiap gambar, lalu cari selisihnya seperti deret angka.',
        'Hitung juga sisi bangun: segitiga (3), persegi (4), segi lima (5), dan segi enam (6) sering muncul berurutan.',
        'Jika jumlahnya tetap, pindah ke atribut lain: posisi, arsiran, atau rotasi.',
      ],
      pitfall: 'Hanya menghitung bangun besar dan lupa elemen kecil di dalam atau di sekitarnya.',
    },
  ],
  examples: [
    {
      id: 'figural-serial-contoh-1',
      title: 'Rotasi tetap: lacak satu ujung bangun',
      generated: { topic: 'figural-serial', seed: 6 },
      takeaway: 'Tentukan besar dan arah putaran dari dua gambar pertama, cek di gambar berikutnya, lalu putar satu langkah lagi.',
    },
    {
      id: 'figural-serial-contoh-2',
      title: 'Dua atribut sekaligus: titik berpindah dan arsiran berselang-seling',
      generated: { topic: 'figural-serial', seed: 1 },
      takeaway: 'Pecah gambar menjadi atribut (posisi titik, arsiran), cari pola masing-masing, lalu gabungkan.',
    },
    {
      id: 'figural-serial-contoh-3',
      title: 'Jumlah elemen bertambah',
      generated: { topic: 'figural-serial', seed: 4 },
      takeaway: 'Hitung elemen setiap gambar seperti deret angka, lalu periksa atribut lain yang ikut berubah.',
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
