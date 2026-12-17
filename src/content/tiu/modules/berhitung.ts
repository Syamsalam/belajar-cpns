import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'berhitung',
  intro: [
    'Kisi-kisi SKD 2024 (Kepmen PANRB Nomor 321 Tahun 2024) memasukkan berhitung ke dalam kemampuan numerik TIU, bersama deret angka, perbandingan kuantitatif, dan soal cerita. Soalnya menguji operasi dasar tanpa kalkulator: pecahan, desimal, persen, pangkat, akar, serta perkalian dan pembagian bilangan besar.',
    'Rata-rata waktu SKD hanya sekitar 54 detik per soal, sedangkan TIU menuntut minimal 80 poin (16 jawaban benar). Hitungan bersusun yang panjang menghabiskan waktu dan rawan salah, jadi soal berhitung harus menjadi soal "tabungan" yang selesai kurang dari satu menit.',
    'Kuncinya: ubah bentuk dulu, hitung belakangan. Cari bentuk istimewa (selisih kuadrat, persen yang setara pecahan, persen yang bisa ditukar, faktor yang bisa dikompensasi), lalu saring opsi dengan angka satuan dan perkiraan. Sering kali jawabannya sudah terlihat sebelum hitungan selesai.',
  ],
  tricks: [
    {
      id: 'berhitung:selisih-kuadrat',
      title: 'Selisih kuadrat',
      summary:
        'Bentuk a² − b² tidak perlu dikuadratkan satu per satu: jumlahkan dan kurangkan kedua bilangan, lalu kalikan. Trik yang sama mempercepat perkalian dua bilangan yang mengapit kelipatan 10.',
      points: [
        'a² − b² = (a + b)(a − b): hitung jumlah dan selisihnya, lalu kalikan.',
        'Dua bilangan yang berjarak sama dari n: (n − k)(n + k) = n² − k².',
        'Pilih n berupa kelipatan 10 (atau 50, 100) agar n² mudah dihitung di kepala.',
        'Kuadrat bilangan dekat angka bulat: 99² = (99 − 1)(99 + 1) + 1² = 9.800 + 1 = 9.801.',
      ],
      formula: 'a² − b² = (a + b)(a − b)   |   (n − k)(n + k) = n² − k²',
      example: '73² − 27² = 100 × 46 = 4.600, dan 38 × 42 = 40² − 2² = 1.600 − 4 = 1.596.',
      pitfall:
        'Jangan menyamakan a² − b² dengan (a − b)²: 73² − 27² bukan 46² = 2.116. Pada perkalian yang mengapit, yang dikurangkan adalah k², bukan k.',
    },
    {
      id: 'berhitung:persen-pecahan',
      title: 'Tabel persen–pecahan',
      summary:
        'Persen "aneh" seperti 12,5% atau 66⅔% sebenarnya pecahan sederhana. Ubah ke pecahan agar perkalian berubah menjadi pembagian yang ringan.',
      points: [
        'Perdelapan: 12,5% = 1/8, 37,5% = 3/8, 62,5% = 5/8, 87,5% = 7/8.',
        'Perenam dan pertiga: 16⅔% = 1/6, 33⅓% = 1/3, 66⅔% = 2/3, 83⅓% = 5/6.',
        'Bentuk desimal dan persen di atas 100% sama saja: 0,375 = 3/8, 125% = 5/4, 150% = 3/2.',
        'Cara pakai: bagi dulu dengan penyebut, baru kalikan dengan pembilang, supaya angkanya tetap kecil.',
      ],
      formula: '1/8 = 12,5%   1/6 = 16⅔%   1/3 = 33⅓%   (n/8 = n × 12,5%; n/6 = n × 16⅔%)',
      example: '87,5% × 168 = 7/8 × 168 = 7 × 21 = 147.',
      pitfall:
        '16⅔% adalah 1/6, bukan 1/16, dan 83⅓% adalah 5/6, bukan 5/8. Hafalkan berpasangan: 1/6 dengan 5/6, 1/3 dengan 2/3.',
    },
    {
      id: 'berhitung:tukar-persen',
      title: 'Tukar persen',
      summary:
        'a% dari b sama dengan b% dari a karena keduanya bernilai a × b : 100. Tukarlah bila salah satu bentuk jauh lebih mudah dihitung.',
      points: [
        'Alasannya: a% × b = (a × b) : 100 = b% × a.',
        'Tukar bila angka pengalinya "ramah persen", misalnya 25, 50, 20, atau 12,5.',
        'Gabungkan dengan tabel persen–pecahan: 36% × 25 = 25% × 36 = 36 : 4 = 9.',
        'Berlaku juga untuk desimal: 0,48 × 25 sama dengan 0,25 × 48 = 12.',
      ],
      formula: 'a% × b = b% × a = (a × b) : 100',
      example: '18% dari 50 = 50% dari 18 = 9.',
      pitfall:
        'Trik ini hanya untuk bentuk perkalian. Pada "b naik a%", tukar persen hanya membantu menghitung kenaikannya (a% dari b); hasilnya tetap harus ditambahkan ke b.',
    },
    {
      id: 'berhitung:kompensasi-faktor',
      title: 'Kompensasi faktor',
      summary:
        'Hasil kali tetap jika satu faktor dikalikan dan faktor lain dibagi dengan angka yang sama. Hasil bagi tetap jika bilangan yang dibagi dan pembaginya dikalikan (atau dibagi) dengan angka yang sama.',
      points: [
        'Perkalian khusus: ×5 = ×10 : 2, ×25 = ×100 : 4, ×125 = ×1.000 : 8.',
        'Pembagian khusus: bagi 5 = ×2 : 10, bagi 25 = ×4 : 100, bagi 125 = ×8 : 1.000.',
        'Perkalian setara: 45 × 18 = 90 × 9 = 810 (45 dikalikan 2, 18 dibagi 2).',
        'Pembagian setara: 630 : 45 = 1.260 : 90 = 14 (keduanya dikalikan 2).',
      ],
      formula: 'a × b = (a × k) × (b : k)   |   a : b = (a × k) : (b × k)',
      example: '64 × 125 = 64 : 8 × 1.000 = 8.000, dan 3.600 : 25 = 3.600 × 4 : 100 = 144.',
      pitfall:
        'Pada perkalian, faktor yang satu dikalikan dan yang lain dibagi; pada pembagian, keduanya dikalikan. Jika tertukar, hasilnya meleset sebesar k² kali.',
    },
    {
      id: 'berhitung:angka-satuan',
      title: 'Cek angka satuan',
      summary:
        'Angka satuan hasil penjumlahan, pengurangan, dan perkalian hanya ditentukan oleh angka satuan bilangan-bilangannya. Hitung satuannya saja, lalu coret opsi yang tidak cocok.',
      points: [
        'Penjumlahan dan pengurangan: operasikan angka satuannya saja (…7 + …8 → satuan 5).',
        'Perkalian: kalikan angka satuannya (…7 × …8 → 56 → satuan 6).',
        'Pangkat: angka satuan berulang dengan siklus paling panjang 4, misalnya 2, 4, 8, 6 untuk pangkat dari 2.',
        'Jika dua opsi bersatuan sama, lanjutkan dengan perkiraan (bulatkan bilangannya) atau cek angka puluhannya.',
      ],
      formula: 'satuan(a × b) = satuan(satuan a × satuan b)',
      example: '247 × 38 pasti bersatuan 6 karena 7 × 8 = 56; hasil lengkapnya 9.386.',
      pitfall:
        'Untuk pembagian dan bilangan desimal, angka satuan tidak bisa langsung dipakai. Ubah dulu ke bentuk perkalian (misalnya bagi 25 = ×4 : 100) atau gunakan perkiraan.',
    },
  ],
  examples: [
    {
      id: 'berhitung-contoh-1',
      title: 'Selisih kuadrat dan angka satuan',
      question: {
        kind: 'mcq',
        stem: 'Hasil dari 76² − 24² + 58 × 62 adalah ....',
        options: ['6.300', '8.696', '8.796', '8.798', '8.804'],
        answer: 2,
      },
      steps: [
        {
          text: 'Bagian 76² − 24² berbentuk a² − b², jadi tidak perlu menguadratkan satu per satu: (76 + 24)(76 − 24) = 100 × 52 = 5.200. Karena 58 × 62 jelas lebih dari 3.000, hasil akhirnya pasti di atas 8.000. Coret A (6.300), jebakan bagi yang menghitung (76 − 24)² = 2.704.',
          trickId: 'berhitung:selisih-kuadrat',
          eliminate: [0],
        },
        {
          text: 'Sebelum menghitung 58 × 62, cek angka satuannya: 8 × 2 = 16, jadi bersatuan 6. Ditambah 5.200 yang bersatuan 0, hasil akhirnya juga bersatuan 6. Coret D (8.798) dan E (8.804).',
          trickId: 'berhitung:angka-satuan',
          eliminate: [3, 4],
        },
        {
          text: '58 dan 62 mengapit 60 dengan jarak 2, sehingga 58 × 62 = 60² − 2² = 3.600 − 4 = 3.596. Totalnya 5.200 + 3.596 = 8.796, jadi B (kurang 100) gugur dan jawabannya C. D dan E tadi berasal dari kekeliruan 3.600 − 2 dan 3.600 + 4.',
          trickId: 'berhitung:selisih-kuadrat',
          eliminate: [1],
          answer: 2,
        },
      ],
      takeaway: 'Cari bentuk a² − b² atau dua bilangan yang mengapit angka bulat, lalu saring opsi dengan angka satuan.',
    },
    {
      id: 'berhitung-contoh-2',
      title: 'Persen "aneh" dan tukar persen',
      question: {
        kind: 'mcq',
        stem: 'Nilai dari 62,5% × 96 + 44% × 25 adalah ....',
        options: ['47', '61,1', '70', '71', '91'],
        answer: 3,
      },
      steps: [
        {
          text: '62,5% = 5/8, jadi 62,5% × 96 = 96 : 8 × 5 = 12 × 5 = 60. Suku kedua positif dan kurang dari 25, sehingga totalnya di antara 60 dan 85. Coret A (47, hasil jika 62,5% dikira 3/8) dan E (91, hasil jika dikira 5/6).',
          trickId: 'berhitung:persen-pecahan',
          eliminate: [0, 4],
        },
        {
          text: '44% × 25 lebih mudah jika ditukar: 44% × 25 = 25% × 44 = 44 : 4 = 11. Hasilnya bilangan bulat, jadi totalnya juga bulat. Coret B (61,1), akibat salah letak koma menjadi 1,1.',
          trickId: 'berhitung:tukar-persen',
          eliminate: [1],
        },
        {
          text: 'Totalnya 60 + 11 = 71. Opsi C (70) adalah jebakan bagi yang membulatkan 44% menjadi 40%. Jawabannya D.',
          eliminate: [2],
          answer: 3,
        },
      ],
      takeaway: 'Ubah persen "aneh" ke pecahan, dan tukar persen bila pengalinya angka ramah seperti 25 atau 50.',
    },
    {
      id: 'berhitung-contoh-3',
      title: 'Kompensasi faktor pada ×125 dan pembagian',
      question: {
        kind: 'mcq',
        stem: 'Hasil dari 24 × 125 + 1.330 : 35 adalah ....',
        options: ['3.038', '3.040', '3.152', '6.038', '6.152'],
        answer: 0,
      },
      steps: [
        {
          text: '×125 sama dengan ×1.000 : 8. Jadi 24 × 125 = 24 : 8 × 1.000 = 3.000, dan hasil akhirnya hanya sedikit di atas 3.000. Coret D (6.038) dan E (6.152); keduanya muncul jika ×125 dikira ×1.000 : 4.',
          trickId: 'berhitung:kompensasi-faktor',
          eliminate: [3, 4],
        },
        {
          text: 'Untuk 1.330 : 35, kalikan bilangan yang dibagi dan pembaginya dengan 2 agar pembaginya 70: 1.330 : 35 = 2.660 : 70 = 266 : 7 = 38. Coret C (3.152): angka 152 muncul jika 1.330 dikalikan 2 tetapi pembaginya malah dibagi 2 (2.660 : 17,5).',
          trickId: 'berhitung:kompensasi-faktor',
          eliminate: [2],
        },
        {
          text: 'Hasil 3.000 + 38 harus bersatuan 8. Coret B (3.040), hasil membulatkan 38 menjadi 40. Jawabannya A (3.038).',
          trickId: 'berhitung:angka-satuan',
          eliminate: [1],
          answer: 0,
        },
      ],
      takeaway: '×5, ×25, ×125 menjadi ×10 : 2, ×100 : 4, ×1.000 : 8; pada pembagian, kalikan kedua bilangan dengan angka yang sama.',
    },
  ],
  videos: [
    {
      title: 'Trik hitung cepat pecahan, desimal, dan persen',
      channel: 'Edu-Vid',
      url: 'https://www.youtube.com/watch?v=7kM_d6rKZ1I',
    },
    {
      title: 'Soal TIU yang tidak perlu dihitung',
      channel: 'CITRA EDUKASI',
      url: 'https://www.youtube.com/watch?v=xu7i1zAstow',
    },
  ],
}

export default mod
