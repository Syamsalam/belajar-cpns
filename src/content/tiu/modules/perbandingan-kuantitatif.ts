import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'perbandingan-kuantitatif',
  intro: [
    'Perbandingan kuantitatif termasuk kemampuan numerik dalam kisi-kisi TIU SKD 2024 (Kepmen PANRB Nomor 321 Tahun 2024). Kamu diberi dua besaran, x dan y, lalu diminta memilih hubungan yang tepat: x > y, x < y, x = y, relasi lain (misalnya x = 2y), atau "hubungan x dan y tidak dapat ditentukan".',
    'Yang dicari hanya hubungan, bukan nilai pastinya. Karena itu, soal ini bisa diselesaikan dalam waktu singkat: sederhanakan kedua sisi, coret bagian yang sama, atau perkirakan. Hitungan penuh baru diperlukan jika kedua nilai sangat berdekatan.',
    'Pegangan cepat: jika x dan y berupa bilangan pasti, hubungannya selalu dapat ditentukan. Pilihan "tidak dapat ditentukan" hanya mungkin benar jika ada variabel atau informasi yang kurang, dan hasil uji nilainya berubah-ubah.',
  ],
  tricks: [
    {
      id: 'perbandingan-kuantitatif:sederhanakan-dulu',
      title: 'Sederhanakan dulu, hitung belakangan',
      summary:
        'Kamu hanya perlu tahu mana yang lebih besar, bukan nilai pastinya. Samakan bentuk, coret bagian yang sama di kedua sisi, atau bulatkan untuk perkiraan.',
      points: [
        'Ubah x dan y ke bentuk yang sama: pecahan berpenyebut sama, desimal, atau persen.',
        'Menambah, mengurangi, atau membagi kedua sisi dengan bilangan positif yang sama tidak mengubah hubungan.',
        'Bandingkan pecahan dengan perkalian silang: a/b dan c/d (b, d positif) cukup dibandingkan lewat a × d dan c × b.',
        'Jika x dan y bilangan pasti, coret opsi "tidak dapat ditentukan" sejak awal.',
      ],
      formula: 'a/b ? c/d  →  bandingkan a × d ? c × b   (b, d > 0)',
      example: 'x = 7/9 dan y = 9/11: 7 × 11 = 77 < 9 × 9 = 81, jadi x < y.',
      pitfall:
        'Mengalikan atau membagi kedua sisi dengan bilangan negatif membalik tanda ketidaksamaan. Pastikan pengalinya positif sebelum mencoret.',
    },
    {
      id: 'perbandingan-kuantitatif:uji-nilai',
      title: 'Uji nilai: positif, negatif, nol, pecahan',
      summary:
        'Jika x atau y memuat variabel, hubungannya harus berlaku untuk semua nilai yang diizinkan. Uji beberapa jenis bilangan; jika hasilnya berubah, jawabannya "tidak dapat ditentukan".',
      points: [
        'Baca syarat variabelnya dulu (bulat? positif? di antara 0 dan 1?), lalu uji hanya nilai yang diizinkan.',
        'Uji empat jenis nilai: positif lebih dari 1 (misalnya 2), negatif (misalnya −1), nol, dan pecahan di antara 0 dan 1 (misalnya ½).',
        'Satu nilai yang membalik hubungan sudah cukup untuk memilih "tidak dapat ditentukan".',
        'Persamaan kuadrat seperti p² = 16 punya dua nilai (4 dan −4); bandingkan keduanya.',
      ],
      formula: 'hubungan berubah untuk nilai yang berbeda → tidak dapat ditentukan',
      example: 'x = 1/a dan y = a (a ≠ 0): a = 2 memberi x < y, tetapi a = ½ memberi x > y, jadi hubungannya tidak dapat ditentukan.',
      pitfall:
        'Jangan hanya mencoba 2 dan 3. Bilangan bulat positif sering memberi hubungan yang sama, padahal nol, negatif, atau pecahan bisa membaliknya.',
    },
    {
      id: 'perbandingan-kuantitatif:tukar-persen',
      title: 'Tukar persen',
      summary:
        'a% × b selalu sama dengan b% × a karena keduanya bernilai a × b : 100. Jika angka di x dan y hanya bertukar tempat, jawabannya langsung x = y.',
      points: [
        'Kenali polanya: angka persen di x menjadi angka pengali di y, dan sebaliknya.',
        'Jika polanya persis, tidak perlu menghitung sama sekali.',
        'Jika polanya hampir sama, tukar salah satu sisi agar pengalinya sama, lalu bandingkan persennya saja.',
        'Ubah pecahan atau desimal ke persen dulu (½ = 50%, 0,25 = 25%) agar polanya terlihat.',
      ],
      formula: 'a% × b = b% × a',
      example: 'x = 48% dari 25 dan y = 25% dari 48 → x = y (keduanya 12).',
      pitfall:
        'Pembuat soal sering mengubah satu angka sedikit (75% dari 36 menjadi 75% dari 38). Periksa setiap angka sebelum memilih x = y.',
    },
  ],
  examples: [
    {
      id: 'perbandingan-kuantitatif-contoh-1',
      title: 'Bilangan pasti: sederhanakan tanpa hitung penuh',
      question: {
        kind: 'mcq',
        stem: 'Jika x = 499 × 501 dan y = 498 × 502, hubungan yang tepat antara x dan y adalah ....',
        options: ['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
        answer: 0,
      },
      steps: [
        {
          text: 'x dan y tidak memuat variabel, jadi hubungannya pasti dapat ditentukan; coret E. Keduanya juga sekitar 500 × 500 = 250.000, sehingga x = 2y mustahil; coret D.',
          trickId: 'perbandingan-kuantitatif:sederhanakan-dulu',
          eliminate: [4, 3],
        },
        {
          text: 'Jangan kalikan bersusun. 499 dan 501 mengapit 500 dengan jarak 1, sedangkan 498 dan 502 mengapit 500 dengan jarak 2. Jadi x = 500² − 1² dan y = 500² − 2².',
          trickId: 'berhitung:selisih-kuadrat',
        },
        {
          text: 'Bagian 500² sama di kedua sisi, jadi cukup bandingkan yang dikurangkan: x dikurangi 1, sedangkan y dikurangi 4. Maka x lebih besar (x = 249.999, y = 249.996). Coret B dan C; jawabannya A.',
          trickId: 'perbandingan-kuantitatif:sederhanakan-dulu',
          eliminate: [1, 2],
          answer: 0,
        },
      ],
      takeaway: 'Yang dicari hubungan, bukan nilai: coret bagian yang sama di kedua sisi, lalu bandingkan sisanya.',
    },
    {
      id: 'perbandingan-kuantitatif-contoh-2',
      title: 'Ada variabel: hubungan yang berbalik',
      question: {
        kind: 'mcq',
        stem: 'Diketahui a bilangan real, x = a², dan y = a. Hubungan yang tepat antara x dan y adalah ....',
        options: ['x > y', 'x < y', 'x = y', 'x = 2y', 'Hubungan x dan y tidak dapat ditentukan'],
        answer: 4,
      },
      steps: [
        {
          text: 'Ada variabel, jadi uji beberapa nilai a. Mulai dari a = 2: x = 4 dan y = 2, sehingga x > y. Hasil ini sudah membantah x < y dan x = y; coret B dan C. Untuk a = 2, x = 2y kebetulan benar, jadi D belum bisa dicoret.',
          trickId: 'perbandingan-kuantitatif:uji-nilai',
          eliminate: [1, 2],
        },
        {
          text: 'Uji bilangan negatif, a = −1: x = 1 dan y = −1, lagi-lagi x > y. Namun, x = 2y gagal di sini (1 ≠ −2); coret D. Jangan buru-buru memilih A hanya karena dua uji memberi hasil yang sama.',
          trickId: 'perbandingan-kuantitatif:uji-nilai',
          eliminate: [3],
        },
        {
          text: 'Uji nol dan pecahan. Untuk a = 0, x = y = 0. Untuk a = ½, x = ¼ dan y = ½, sehingga x < y. Hubungannya berubah-ubah, jadi x > y tidak selalu benar. Coret A; jawabannya E.',
          trickId: 'perbandingan-kuantitatif:uji-nilai',
          eliminate: [0],
          answer: 4,
        },
      ],
      takeaway: 'Jika ada variabel, uji positif, negatif, nol, dan pecahan; satu hasil yang berbeda sudah cukup untuk memilih "tidak dapat ditentukan".',
    },
    {
      id: 'perbandingan-kuantitatif-contoh-3',
      title: 'Tukar persen untuk menyamakan pengali',
      question: {
        kind: 'mcq',
        stem: 'Jika x = 36% dari 75 dan y = 75% dari 38, hubungan yang tepat antara x dan y adalah ....',
        options: ['x > y', 'x < y', 'x = y', 'y = 2x', 'Hubungan x dan y tidak dapat ditentukan'],
        answer: 1,
      },
      steps: [
        {
          text: 'x dan y bilangan pasti, jadi coret E. Perkiraan kasar: 36% dari 75 mendekati sepertiga dari 75 (kira-kira 25), sedangkan 75% dari 38 mendekati tiga perempat dari 40 (kira-kira 30). Keduanya berdekatan, jadi y = 2x tidak mungkin; coret D.',
          trickId: 'perbandingan-kuantitatif:sederhanakan-dulu',
          eliminate: [4, 3],
        },
        {
          text: 'Sekilas soal ini mirip pola tukar persen (36% dari 75 dan 75% dari 36) yang hasilnya pasti sama. Namun, angka di y adalah 38, bukan 36. Tukar persen pada y: 75% dari 38 = 38% dari 75. Karena 38% dari 75 tidak sama dengan 36% dari 75, coret C.',
          trickId: 'perbandingan-kuantitatif:tukar-persen',
          eliminate: [2],
        },
        {
          text: 'Sekarang pengali kedua sisi sama (75), jadi cukup bandingkan persennya: 36% < 38%, sehingga x < y (x = 27, y = 28,5). Coret A; jawabannya B.',
          trickId: 'perbandingan-kuantitatif:sederhanakan-dulu',
          eliminate: [0],
          answer: 1,
        },
      ],
      takeaway: 'Tukar persen menyamakan pengali kedua sisi; jika angkanya persis bertukar, x = y, tetapi periksa setiap angka.',
    },
  ],
  videos: [
    {
      title: 'Trik cepat mengerjakan soal TIU CPNS 2024',
      channel: 'Mantappu Academy (Jerome Polin)',
      url: 'https://www.youtube.com/watch?v=pyKW6jQFYQ8',
    },
    {
      title: 'Trik super cepat soal TIU CPNS 2024',
      channel: 'Edu-Vid',
      url: 'https://www.youtube.com/watch?v=41PfUoIWjjI',
    },
  ],
}

export default mod
