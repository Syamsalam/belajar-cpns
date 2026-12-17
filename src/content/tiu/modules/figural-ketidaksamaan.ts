import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'figural-ketidaksamaan',
  intro: [
    'Soal ketidaksamaan gambar menampilkan lima gambar: empat mengikuti aturan yang sama dan satu berbeda. Kamu diminta memilih gambar yang berbeda itu.',
    'Aturan yang paling sering dipakai: empat gambar adalah rotasi dari satu bentuk yang sama dan satu gambar adalah hasil pencerminan, atau empat gambar memiliki jumlah elemen atau sisi yang sama dan satu tidak. Cari dulu ciri yang dimiliki mayoritas gambar, baru tentukan yang menyimpang.',
  ],
  tricks: [
    {
      id: 'figural-ketidaksamaan:cermin-vs-rotasi',
      title: 'Cermin vs rotasi',
      summary: 'Jika kelima gambar tampak sebagai bentuk yang sama dengan arah berbeda, biasanya empat adalah hasil rotasi dan satu hasil cermin. Gambar cermin itulah jawabannya.',
      points: [
        'Jadikan bagian yang asimetris (huruf F, L, bendera, panah berekor) sebagai patokan.',
        'Putar gambar dalam bayangan sampai batang utamanya tegak, lalu lihat apakah cabangnya mengarah ke kanan atau ke kiri. Hasil rotasi selalu searah, hasil cermin berlawanan.',
        'Tes urutan: dari satu bagian khas, sebutkan bagian-bagian lain searah jarum jam. Rotasi mempertahankan urutan itu, sedangkan cermin membaliknya.',
        'Bandingkan secara berpasangan: temukan dua gambar yang jelas searah, lalu cek sisanya satu per satu terhadap pasangan itu.',
      ],
      pitfall: 'Mengira rotasi 180° sebagai cermin. Gambar yang dibalik atas-bawah sekaligus kiri-kanan masih bentuk yang sama (hasil rotasi).',
    },
    {
      id: 'figural-ketidaksamaan:hitung-elemen',
      title: 'Hitung elemen & sisi',
      summary: 'Jika bentuk-bentuknya berbeda, hitung jumlah elemen, sisi, titik, atau bagian terarsir pada setiap gambar. Gambar dengan jumlah yang menyimpang adalah jawabannya.',
      points: [
        'Hitung hal yang bisa dihitung: banyak bangun, sisi, sudut, titik, garis, atau bagian terarsir.',
        'Hitung dengan arah tetap (kiri ke kanan, atas ke bawah) agar tidak ada elemen yang terlewat atau terhitung dua kali.',
        'Cek juga hubungan antarbagian, misalnya jumlah sisi bangun luar sama dengan banyak titik di dalamnya.',
        'Jika semua hitungan sama, kembali ke tes cermin-rotasi atau periksa arsirannya.',
      ],
      pitfall: 'Terkecoh oleh elemen yang bertumpuk atau sangat kecil sehingga hitungan meleset satu.',
    },
  ],
  examples: [
    {
      id: 'figural-ketidaksamaan-contoh-1',
      title: 'Empat rotasi, satu cermin',
      generated: { topic: 'figural-ketidaksamaan', seed: 4 },
      takeaway: 'Putar satu gambar patokan di kepala; gambar yang tetap tidak cocok setelah diputar adalah pencerminan.',
    },
    {
      id: 'figural-ketidaksamaan-contoh-2',
      title: 'Bentuk acak, jumlah yang berbeda',
      generated: { topic: 'figural-ketidaksamaan', seed: 8 },
      takeaway: 'Jika bentuk dan warna tampak acak, cari ciri lain yang konsisten, misalnya jumlah elemen.',
    },
  ],
  videos: [
    {
      title: 'Trik menjawab soal TIU figural dengan cepat',
      channel: 'PING LIE',
      url: 'https://www.youtube.com/watch?v=7gVhxJw8hoU',
    },
    {
      title: 'Pembahasan TIU figural model 9 kotak',
      channel: 'Privat Al Faiz',
      url: 'https://www.youtube.com/watch?v=2eQQXwEHtwQ',
    },
  ],
}

export default mod
