import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'tiu-strategi',
  intro: [
    'TIU berisi 35 soal yang menguji kemampuan verbal (analogi, silogisme, analitis), numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), dan figural (analogi, ketidaksamaan, serial gambar) sesuai kisi-kisi SKD 2024. Jawaban benar bernilai 5, sedangkan jawaban salah atau kosong bernilai 0. Ambang batasnya 80, jadi kamu perlu minimal 16 jawaban benar.',
    'Yang paling sering menggagalkan peserta bukan soal yang terlalu sulit, melainkan waktu yang habis di satu-dua soal. SKD memberi 100 menit untuk 110 soal, sehingga rata-rata hanya tersedia sekitar 54 detik per soal.',
    'Strateginya: kerjakan dulu soal yang cepat dan pasti, batasi waktu per soal, manfaatkan opsi jawaban sebagai alat (cek perkiraan dan back-solving), dan pindahkan hitungan dari kepala ke kertas buram.',
  ],
  tricks: [
    {
      id: 'tiu-strategi:sapu-cepat',
      title: 'Sapu soal cepat dulu',
      summary: 'Putaran pertama hanya untuk soal yang bisa kamu selesaikan dengan cepat dan yakin. Soal yang panjang diberi tanda, bukan dikerjakan sampai tuntas.',
      points: [
        'Putaran 1: kerjakan soal pendek dan pasti, seperti analogi, silogisme dua premis, deret sederhana, dan hitungan langsung.',
        'Soal yang butuh banyak langkah (analitis panjang, soal cerita bertingkat, figural rumit) diberi jawaban sementara dan tanda ragu-ragu.',
        'Putaran 2: kembali ke soal bertanda. Putaran 3: tinjau ulang dan pastikan tidak ada nomor yang kosong.',
        'Navigasi CAT bebas maju-mundur, jadi kamu tidak wajib mengerjakan sesuai urutan nomor.',
      ],
      pitfall: 'Mengerjakan nomor demi nomor tanpa melompat, sehingga waktu habis di soal sulit sementara soal mudah di belakang belum sempat dibaca.',
    },
    {
      id: 'tiu-strategi:batas-waktu',
      title: 'Batas ±60 detik per soal',
      summary: 'Jika setelah sekitar satu menit jalan keluarnya belum terlihat, isi jawaban sementara, beri tanda ragu-ragu, lalu pindah ke soal berikutnya.',
      formula: '100 menit × 60 detik : 110 soal ≈ 54 detik per soal',
      points: [
        'Jika dalam 20–30 detik pertama kamu belum tahu cara memulainya, simpan soal itu untuk putaran kedua.',
        'Sebelum pindah, coret opsi yang jelas salah lalu pilih salah satu sisanya. Tidak ada nilai minus, jadi jangan biarkan jawaban kosong.',
        'Pantau jam di layar secara berkala, misalnya setiap 10 soal, agar tahu apakah kamu masih sesuai rencana.',
      ],
      pitfall: 'Berpikir "sedikit lagi ketemu". Empat menit untuk satu soal sulit sama dengan kehilangan waktu untuk empat soal mudah.',
    },
    {
      id: 'tiu-strategi:cek-perkiraan',
      title: 'Cek angka satuan & perkiraan',
      summary: 'Sebelum menghitung penuh, tentukan angka satuan dan perkiraan besar hasilnya. Sering kali hanya satu opsi yang lolos kedua saringan ini.',
      points: [
        'Angka satuan hasil kali hanya ditentukan oleh angka satuan setiap faktor; misalnya …7 × …3 pasti berakhiran 1.',
        'Bulatkan bilangan ke puluhan atau ratusan terdekat untuk mendapat kisaran hasil, lalu tentukan apakah hasil sebenarnya sedikit di atas atau di bawahnya.',
        'Ganjil-genap, tanda positif-negatif, dan banyak digit juga bisa menggugurkan opsi.',
        'Jika masih tersisa dua opsi, hitung hanya bagian yang membedakan keduanya.',
      ],
      example: '48 × 52 pasti berakhiran 6 dan sedikit di bawah 50 × 50 = 2.500, jadi jawabannya 2.496, bukan 2.596 atau 2.494.',
      pitfall: 'Pengecoh sering dibuat dengan besar yang mirip. Jika angka satuannya juga sama, lakukan satu langkah hitung tambahan.',
    },
    {
      id: 'tiu-strategi:back-solving',
      title: 'Back-solving: uji opsi ke soal',
      summary: 'Jika menyusun persamaan terasa lama, masukkan opsi jawaban ke syarat soal. Opsi yang memenuhi semua syarat itulah jawabannya.',
      points: [
        'Cocok untuk soal umur, perbandingan, uang atau jumlah benda, dan bilangan yang harus memenuhi beberapa syarat.',
        'Jika opsi berurutan, mulai dari opsi tengah (C). Hasilnya menunjukkan apakah jawaban harus lebih besar atau lebih kecil.',
        'Uji syarat yang paling mudah dicek lebih dulu agar banyak opsi gugur sekaligus.',
        'Pastikan opsi yang dipilih memenuhi SEMUA syarat, bukan hanya satu.',
      ],
      example: 'Dua bilangan berjumlah 40 dan selisihnya 8. Uji opsi 24: pasangannya 40 − 24 = 16, dan 24 − 16 = 8. Cocok.',
      pitfall: 'Berhenti pada opsi pertama yang cocok dengan satu syarat, padahal syarat lain belum dicek.',
    },
    {
      id: 'tiu-strategi:kertas-buram',
      title: 'Pakai kertas buram',
      summary: 'Tulis selisih deret, diagram silogisme, dan kotak posisi di kertas buram. Menghitung di kepala memang terasa cepat, tetapi rawan salah dan sulit diperiksa ulang.',
      points: [
        'Deret: tulis selisih di bawah setiap pasangan suku.',
        'Silogisme: gambar lingkaran himpunan atau panah p → q.',
        'Analitis: gambar kotak posisi lalu isi mulai dari syarat yang pasti.',
        'Beri nomor soal di samping coretan agar mudah dilanjutkan pada putaran kedua.',
      ],
      pitfall: 'Hitungan yang hanya ada di kepala harus diulang dari awal ketika kamu kembali ke soal itu.',
    },
  ],
  examples: [
    {
      id: 'tiu-strategi-contoh-1',
      title: 'Saring opsi dengan angka satuan dan perkiraan',
      question: {
        kind: 'mcq',
        stem: 'Hasil dari 298 × 47 adalah ....',
        options: ['13.006', '14.004', '14.006', '14.012', '14.106'],
        answer: 2,
      },
      steps: [
        {
          text: 'Jangan langsung menghitung bersusun. Cek angka satuan dulu: 8 × 7 = 56, jadi hasilnya pasti berakhiran 6. Opsi B (berakhiran 4) dan D (berakhiran 2) gugur.',
          trickId: 'tiu-strategi:cek-perkiraan',
          eliminate: [1, 3],
        },
        {
          text: 'Cek perkiraan: 298 sedikit di bawah 300, dan 300 × 47 = 14.100. Selisihnya hanya 2 × 47 = 94, jadi hasilnya sedikit di bawah 14.100 tetapi masih di atas 14.000. Opsi A (13.006) terlalu kecil dan E (14.106) melebihi 14.100.',
          trickId: 'tiu-strategi:cek-perkiraan',
          eliminate: [0, 4],
        },
        {
          text: 'Tinggal C. Jika waktu cukup, konfirmasi cepat: 14.100 − 94 = 14.006. Jawabannya C.',
          answer: 2,
        },
      ],
      takeaway: 'Saring dengan angka satuan dan perkiraan dulu; hitungan penuh hanya untuk opsi yang tersisa.',
    },
    {
      id: 'tiu-strategi-contoh-2',
      title: 'Back-solving pada soal jumlah roda',
      question: {
        kind: 'mcq',
        stem: 'Di sebuah tempat parkir terdapat 32 kendaraan yang terdiri atas sepeda motor dan mobil. Setiap sepeda motor beroda dua dan setiap mobil beroda empat. Jika jumlah seluruh roda 100, banyak mobil di tempat parkir itu adalah ....',
        options: ['12', '14', '16', '18', '20'],
        answer: 3,
      },
      steps: [
        {
          text: 'Menyusun persamaan dua variabel memakan waktu. Opsinya berurutan, jadi uji opsi tengah lebih dulu: C, yaitu 16 mobil.',
          trickId: 'tiu-strategi:back-solving',
        },
        {
          text: 'Buat tabel kecil di kertas buram: mobil 16, motor 32 − 16 = 16, roda 16 × 4 + 16 × 2 = 64 + 32 = 96. Hasilnya kurang dari 100, jadi mobilnya harus lebih banyak. Coret A, B, dan C sekaligus.',
          trickId: 'tiu-strategi:kertas-buram',
          eliminate: [0, 1, 2],
        },
        {
          text: 'Setiap satu motor diganti mobil, roda bertambah 2. Kekurangan 4 roda berarti 2 kali penggantian, jadi mobil = 18. Cek D: 18 × 4 + 14 × 2 = 72 + 28 = 100. Cocok, sedangkan E (20 mobil) menghasilkan 104 roda. Jawabannya D.',
          trickId: 'tiu-strategi:back-solving',
          eliminate: [4],
          answer: 3,
        },
      ],
      takeaway: 'Uji opsi tengah dulu; hasilnya menunjukkan arah opsi berikutnya sehingga cukup dua kali uji.',
    },
  ],
  videos: [
    {
      title: 'Trik cepat mengerjakan soal TIU CPNS 2024',
      channel: 'Mantappu Academy (Jerome Polin)',
      url: 'https://www.youtube.com/watch?v=pyKW6jQFYQ8',
    },
    {
      title: 'Trik super cepat menjawab soal TIU CPNS 2024',
      channel: 'Edu-Vid',
      url: 'https://www.youtube.com/watch?v=41PfUoIWjjI',
    },
    {
      title: 'Pembahasan soal TIU CPNS 2024 dengan trik cepat',
      channel: 'Privat Al Faiz',
      url: 'https://www.youtube.com/watch?v=qmkv1L77MJU',
    },
  ],
}

export default mod
