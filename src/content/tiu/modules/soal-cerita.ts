import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'soal-cerita',
  intro: [
    'Soal cerita termasuk kemampuan numerik dalam kisi-kisi TIU SKD 2024 (Kepmen PANRB Nomor 321 Tahun 2024). Situasinya sehari-hari: pekerjaan proyek, perjalanan, belanja dengan diskon, umur, nilai rata-rata, dan tabungan. Tantangannya bukan hitungan yang sulit, melainkan menerjemahkan cerita ke rumus yang tepat dengan cepat.',
    'Kenali tipe soal dari kata kuncinya, lalu pakai rumus cepat alih-alih menyusun persamaan dari nol: "bersama-sama" → kerja bersama, "pekerja ditambah" → berbalik nilai, "berpapasan" atau "menyusul" → kecepatan, "pulang-pergi" → rata-rata kecepatan, "diskon lagi" → diskon bertingkat.',
    'Pembuat soal hampir selalu menyediakan jawaban dari cara yang keliru, misalnya diskon yang dijumlahkan langsung, rata-rata biasa untuk kecepatan, atau jumlah total padahal yang ditanya tambahan. Setelah mendapat jawaban, baca lagi kalimat tanyanya dan uji jawabanmu ke soal.',
  ],
  tricks: [
    {
      id: 'soal-cerita:kerja-bersama',
      title: 'Kerja bersama',
      summary:
        'Jika A menyelesaikan pekerjaan dalam a satuan waktu dan B dalam b satuan waktu, bersama-sama mereka butuh ab/(a + b). Yang dijumlahkan adalah kecepatan kerjanya, bukan waktunya.',
      points: [
        'Kecepatan kerja = 1/waktu, sehingga bersama-sama: 1/t = 1/a + 1/b.',
        'Tiga orang: 1/t = 1/a + 1/b + 1/c.',
        'Ada pihak yang merusak, misalnya keran pembuang: kurangkan kecepatannya, t = ab/(b − a) dengan a waktu mengisi dan b waktu membuang (b > a).',
        'Waktu bersama selalu lebih singkat daripada waktu orang tercepat; pakai fakta ini untuk mencoret opsi.',
      ],
      formula: 't = (a × b) / (a + b)',
      example: 'Keran A mengisi bak dalam 20 menit dan keran B dalam 30 menit → bersama: 600/50 = 12 menit.',
      pitfall:
        'Jangan merata-ratakan waktu ((20 + 30)/2 = 25 menit). Dua keran bersama pasti lebih cepat daripada keran tercepat (20 menit).',
    },
    {
      id: 'soal-cerita:berbalik-nilai',
      title: 'Berbalik nilai: pekerja × hari tetap',
      summary:
        'Besar pekerjaan = pekerja × hari (satuan hari-orang) dan nilainya tetap. Jika pekerja bertambah, waktunya berkurang, dan sebaliknya.',
      points: [
        'Rumus dasar: p₁ × h₁ = p₂ × h₂.',
        'Baca kalimat tanya: TOTAL pekerja atau TAMBAHAN pekerja? Tambahan = total baru − pekerja awal.',
        'Kasus berhenti: p pekerja, rencana a hari, berhenti c hari setelah bekerja b hari. Sisa pekerjaan p × (a − b) harus selesai dalam (a − b − c) hari, sehingga tambahan = p × c / (a − b − c).',
        'Pola yang sama berlaku untuk kecepatan × waktu = jarak yang tetap.',
      ],
      formula: 'p₁ × h₁ = p₂ × h₂   |   tambahan = p × c / (a − b − c)',
      example: '12 pekerja selesai dalam 20 hari (240 hari-orang). Agar selesai dalam 15 hari: 240 : 15 = 16 pekerja, jadi tambahannya 4.',
      pitfall: 'Jumlah total (16) hampir selalu ada di opsi sebagai jebakan ketika yang ditanya tambahan (4).',
    },
    {
      id: 'soal-cerita:kecepatan',
      title: 'Berpapasan dan menyusul',
      summary:
        'Dua kendaraan yang saling mendekat dari arah berlawanan: kecepatannya dijumlahkan. Kendaraan yang mengejar dari arah yang sama: kecepatannya dikurangkan.',
      points: [
        'Berpapasan (berangkat bersamaan): t = s / (v₁ + v₂).',
        'Jika berangkat tidak bersamaan, hitung dulu jarak yang sudah ditempuh kendaraan pertama, lalu pakai sisa jaraknya.',
        'Menyusul: t = selisih jarak / (v₂ − v₁), dihitung sejak kendaraan yang menyusul berangkat.',
        'Samakan satuan (km/jam dengan jam, m/menit dengan menit), lalu jam bertemu = jam acuan + t.',
      ],
      formula: 'berpapasan: t = s / (v₁ + v₂)   |   menyusul: t = selisih jarak / (v₂ − v₁)',
      example:
        'Andi berangkat pukul 07.00 dengan kecepatan 40 km/jam; Budi menyusul pukul 08.00 dengan 60 km/jam. Selisih jaraknya 40 km, jadi t = 40 : 20 = 2 jam dan Budi menyusul Andi pukul 10.00.',
      pitfall: 'Waktu menyusul dihitung sejak yang menyusul berangkat: 2 jam ditambahkan ke 08.00, bukan ke 07.00.',
    },
    {
      id: 'soal-cerita:rata-rata-kecepatan',
      title: 'Rata-rata kecepatan pulang-pergi',
      summary:
        'Jika jarak pergi dan pulang sama, rata-rata kecepatannya 2v₁v₂/(v₁ + v₂), bukan (v₁ + v₂)/2, karena perjalanan yang lambat memakan waktu lebih lama.',
      points: [
        'Definisi: rata-rata kecepatan = total jarak : total waktu.',
        'Jarak pergi = jarak pulang → pakai 2v₁v₂/(v₁ + v₂).',
        'Hasilnya selalu di bawah rata-rata biasa; opsi (v₁ + v₂)/2 adalah jebakan.',
        'Jika jarak tiap bagian berbeda, kembali ke definisi: total jarak : total waktu.',
      ],
      formula: 'v rata-rata = 2 × v₁ × v₂ / (v₁ + v₂)',
      example: 'Pergi 30 km/jam, pulang 60 km/jam → 2 × 30 × 60 / 90 = 40 km/jam (bukan 45).',
      pitfall: 'Rata-rata biasa (45 km/jam pada contoh di atas) hampir selalu muncul di opsi sebagai jebakan.',
    },
    {
      id: 'soal-cerita:diskon-bertingkat',
      title: 'Diskon bertingkat',
      summary:
        'Diskon kedua dihitung dari harga setelah diskon pertama, sehingga diskon a% lalu b% setara dengan a + b − ab/100, bukan a + b.',
      points: [
        'Diskon total = a + b − (a × b)/100.',
        'Harga akhir = harga awal × (100 − a)% × (100 − b)%.',
        'Urutan diskon tidak berpengaruh: 30% lalu 10% sama dengan 10% lalu 30%.',
        'Promo "50% + 20%" berarti diskon total 60%, bukan 70%.',
      ],
      formula: 'diskon total = a + b − ab/100',
      example: 'Diskon 25% lalu 20% → 25 + 20 − 5 = 40%; harga Rp200.000 menjadi Rp120.000.',
      pitfall: 'Menjumlahkan diskon secara langsung (25% + 20% = 45%) adalah jebakan paling umum.',
    },
    {
      id: 'soal-cerita:perbandingan-bertingkat',
      title: 'Perbandingan bertingkat',
      summary:
        'Jika dua perbandingan berbagi satu suku (A : B dan B : C), samakan nilai suku penghubung itu dengan KPK sebelum menggabungkannya.',
      points: [
        'Cari suku yang muncul di kedua perbandingan (suku penghubung).',
        'Kalikan tiap perbandingan agar suku penghubungnya sama dengan KPK kedua angkanya.',
        'Gabungkan menjadi A : B : C, lalu hitung nilai satu bagian = total : jumlah bagian.',
        'Jika yang diketahui selisih, satu bagian = selisih nilai : selisih bagian.',
      ],
      formula: 'A : B = m : n dan B : C = p : q → samakan B dengan KPK(n, p)',
      example:
        'A : B = 3 : 4 dan B : C = 6 : 5. KPK(4, 6) = 12, jadi A : B : C = 9 : 12 : 10. Jika totalnya 62, satu bagian = 62 : 31 = 2, sehingga A = 18.',
      pitfall:
        'Menulis langsung 3 : 4 : 5 keliru karena B bernilai 4 bagian di perbandingan pertama, tetapi 6 bagian di perbandingan kedua.',
    },
    {
      id: 'soal-cerita:umur',
      title: 'Soal umur: selisih tetap',
      summary:
        'Selisih umur dua orang tidak pernah berubah, sedangkan perbandingannya berubah seiring waktu. Jadikan selisih umur sebagai jembatan antarwaktu.',
      points: [
        'Buat tabel dengan kolom "dulu", "sekarang", dan "nanti" untuk setiap orang.',
        'Semua orang bertambah umur dengan jumlah tahun yang sama.',
        'Jika perbandingan umur m : n (n > m) dan selisih umurnya d, satu bagian = d : (n − m).',
        'Back-solving sangat cepat: masukkan opsi ke soal dan cek semua syaratnya.',
      ],
      formula: 'satu bagian = selisih umur : selisih bagian',
      example:
        'Ayah 28 tahun lebih tua daripada anaknya, dan perbandingan umur mereka sekarang 9 : 2. Satu bagian = 28 : 7 = 4, jadi anak berumur 8 tahun dan ayah 36 tahun.',
      pitfall: 'Perbandingan umur berubah setiap tahun. Jangan memakai perbandingan "sekarang" untuk umur "5 tahun lagi".',
    },
    {
      id: 'soal-cerita:rata-rata-gabungan',
      title: 'Rata-rata gabungan lewat total',
      summary:
        'Rata-rata dua kelompok yang banyak datanya berbeda tidak bisa dirata-ratakan langsung. Ubah ke total (rata-rata × banyak data), jumlahkan, lalu bagi.',
      points: [
        'Total = rata-rata × banyak data.',
        'Rata-rata gabungan = (n₁ × r₁ + n₂ × r₂) / (n₁ + n₂).',
        'Ada data masuk atau keluar: hitung total baru, lalu bagi dengan banyak data yang baru.',
        'Hasil gabungan selalu di antara kedua rata-rata dan lebih dekat ke kelompok yang datanya lebih banyak.',
      ],
      formula: 'rata-rata gabungan = (n₁ × r₁ + n₂ × r₂) / (n₁ + n₂)',
      example: '30 siswa dengan rata-rata 70 dan 20 siswa dengan rata-rata 80 → (2.100 + 1.600) : 50 = 74.',
      pitfall: 'Jawaban (70 + 80)/2 = 75 adalah jebakan karena banyak siswa kedua kelompok tidak sama.',
    },
    {
      id: 'soal-cerita:untung-rugi',
      title: 'Untung dan rugi dari harga beli',
      summary:
        'Persentase untung atau rugi selalu dihitung terhadap harga beli (modal), bukan terhadap harga jual atau harga label.',
      points: [
        'Persen untung = (jual − beli) : beli × 100%.',
        'Untung p% → jual = beli × (100 + p)%; rugi p% → jual = beli × (100 − p)%.',
        'Mencari harga beli dari harga jual: beli = jual : (100 + p)%; pakai tabel persen–pecahan (125% = 5/4, 120% = 6/5).',
        'Perhatikan satuan grosir: 1 lusin = 12, 1 kodi = 20, 1 gros = 144.',
      ],
      formula: '% untung = (jual − beli) / beli × 100%',
      example: 'Beli Rp80.000, jual Rp100.000 → untung Rp20.000 = 20.000/80.000 = 25%.',
      pitfall:
        'Membagi dengan harga jual (20.000/100.000 = 20%) memberi persentase yang lebih kecil dan biasanya disediakan sebagai jebakan.',
    },
    {
      id: 'soal-cerita:bunga-tunggal',
      title: 'Bunga tunggal',
      summary:
        'Bunga tunggal dihitung dari modal awal saja, sehingga besarnya sama setiap periode: bunga = modal × persen × waktu.',
      points: [
        'Bunga = M × p% × t, dengan t dalam tahun jika p adalah bunga per tahun.',
        'Waktu dalam bulan: t = banyak bulan / 12.',
        'Saldo akhir = modal + bunga; bedakan apakah yang ditanya bunga atau saldo.',
        'Mencari lama menabung: t = bunga : (M × p%).',
      ],
      formula: 'B = M × p% × t   |   saldo = M + B',
      example: 'Rp2.000.000 dengan bunga 6% per tahun selama 8 bulan → 2.000.000 × 6% × 8/12 = Rp80.000.',
      pitfall: 'Ubah bulan ke tahun (8 bulan = 8/12 tahun). Mengalikan langsung dengan 8 memberi Rp960.000, jauh terlalu besar.',
    },
  ],
  examples: [
    {
      id: 'soal-cerita-contoh-1',
      title: 'Diskon bertingkat lalu persen untung',
      question: {
        kind: 'mcq',
        stem: 'Sebuah toko membeli jaket seharga Rp150.000 per buah dan memasang label harga Rp400.000. Saat promo akhir tahun, jaket dijual dengan diskon 50% + 10% (diskon 10% dihitung dari harga setelah diskon 50%). Persentase keuntungan toko untuk setiap jaket adalah ....',
        options: ['6⅔%', '7,5%', '16⅔%', '20%', '33⅓%'],
        answer: 3,
      },
      steps: [
        {
          text: 'Diskon 50% + 10% bukan 60%. Diskon totalnya 50 + 10 − (50 × 10)/100 = 55%, sehingga harga jual = 45% × Rp400.000 = Rp180.000. Coret A (6⅔%): angka itu muncul jika diskon dijumlahkan menjadi 60% (harga jual Rp160.000).',
          trickId: 'soal-cerita:diskon-bertingkat',
          eliminate: [0],
        },
        {
          text: 'Untung = Rp180.000 − Rp150.000 = Rp30.000. Persentase untung dibagi harga beli, bukan harga label atau harga jual. Coret B (7,5% = 30.000 : 400.000) dan C (16⅔% = 30.000 : 180.000).',
          trickId: 'soal-cerita:untung-rugi',
          eliminate: [1, 2],
        },
        {
          text: 'Persen untung = 30.000 : 150.000 × 100% = 20%. Opsi E (33⅓%) muncul jika diskon 10% terlupa (harga jual Rp200.000). Jawabannya D.',
          trickId: 'soal-cerita:untung-rugi',
          eliminate: [4],
          answer: 3,
        },
      ],
      takeaway: 'Diskon bertingkat tidak dijumlahkan langsung, dan persen untung selalu dibagi harga beli.',
    },
    {
      id: 'soal-cerita-contoh-2',
      title: 'Proyek terhenti: berapa pekerja tambahan?',
      question: {
        kind: 'mcq',
        stem: 'Sebuah proyek direncanakan selesai dalam 40 hari oleh 36 pekerja. Setelah berjalan 16 hari, pekerjaan terhenti selama 6 hari karena cuaca buruk. Agar proyek tetap selesai tepat waktu, banyak pekerja tambahan yang diperlukan adalah ....',
        options: ['6 orang', '9 orang', '12 orang', '44 orang', '48 orang'],
        answer: 2,
      },
      steps: [
        {
          text: 'Kata kuncinya "tambahan": yang dicari selisih antara pekerja yang dibutuhkan dan pekerja awal, bukan jumlah totalnya. Besar pekerjaan dalam hari-orang: 36 × 40 = 1.440.',
          trickId: 'soal-cerita:berbalik-nilai',
        },
        {
          text: 'Selama 16 hari sudah selesai 36 × 16 = 576 hari-orang, jadi sisanya 864. Sisa waktu kerjanya bukan 24 hari, melainkan 40 − 16 − 6 = 18 hari. Coret B (9 orang): angka itu muncul jika 6 hari berhenti dibagi ke 24 hari sisa rencana (36 × 6 : 24).',
          trickId: 'soal-cerita:berbalik-nilai',
          eliminate: [1],
        },
        {
          text: 'Pekerja yang dibutuhkan = 864 : 18 = 48 orang. Itu jumlah total, jadi tambahannya 48 − 36 = 12 orang. Coret E (48 orang, jebakan total) dan D (44 orang, muncul jika pekerjaan yang sudah selesai lupa dikurangkan: 1.440 : 18 − 36).',
          trickId: 'soal-cerita:berbalik-nilai',
          eliminate: [3, 4],
        },
        {
          text: 'Cek dengan rumus cepat: tambahan = p × c / (a − b − c) = 36 × 6 / 18 = 12 orang. Coret A (6 orang), yang hanya menyalin lama berhenti; jawabannya C.',
          trickId: 'soal-cerita:berbalik-nilai',
          eliminate: [0],
          answer: 2,
        },
      ],
      takeaway: 'Pekerja × hari selalu tetap: hitung sisa pekerjaan dan sisa hari, lalu baca lagi apakah yang ditanya total atau tambahan.',
    },
    {
      id: 'soal-cerita-contoh-3',
      title: 'Pulang-pergi: bukan rata-rata biasa',
      question: {
        kind: 'mcq',
        stem: 'Pak Dimas berkendara dari kota P ke kota Q dengan kecepatan rata-rata 60 km/jam, lalu kembali melalui jalan yang sama dengan kecepatan rata-rata 40 km/jam. Jika seluruh perjalanan pergi-pulang memakan waktu 5 jam, jarak kota P ke kota Q adalah ....',
        options: ['100 km', '120 km', '125 km', '240 km', '250 km'],
        answer: 1,
      },
      steps: [
        {
          text: 'Jarak pergi sama dengan jarak pulang, jadi rata-rata kecepatannya 2 × 60 × 40 / (60 + 40) = 4.800 / 100 = 48 km/jam, bukan (60 + 40)/2 = 50 km/jam.',
          trickId: 'soal-cerita:rata-rata-kecepatan',
        },
        {
          text: 'Total jarak pergi-pulang = 48 × 5 = 240 km. Coret C (125 km) dan E (250 km); keduanya berasal dari rata-rata 50 km/jam yang keliru.',
          trickId: 'soal-cerita:rata-rata-kecepatan',
          eliminate: [2, 4],
        },
        {
          text: 'Yang ditanya jarak P ke Q, yaitu satu arah: 240 : 2 = 120 km. Coret D (240 km) karena itu jarak pergi-pulang.',
          eliminate: [3],
        },
        {
          text: 'Cek ke soal: 120 : 60 = 2 jam dan 120 : 40 = 3 jam, totalnya 5 jam, cocok. Opsi A (100 km) hanya memakai kecepatan pulang (40 × 5 : 2). Coret A; jawabannya B.',
          trickId: 'tiu-strategi:back-solving',
          eliminate: [0],
          answer: 1,
        },
      ],
      takeaway: 'Untuk pulang-pergi pakai 2v₁v₂/(v₁ + v₂), lalu cek apakah yang ditanya jarak satu arah atau jarak total.',
    },
  ],
  videos: [
    {
      title: 'Pembahasan soal TIU numerik CPNS 2024',
      channel: 'VIRACUN',
      url: 'https://www.youtube.com/watch?v=hMZMXXJ3OG4',
    },
    {
      title: 'Rumus cepat TIU',
      channel: 'Privat Al Faiz',
      url: 'https://www.youtube.com/watch?v=YxgpFkMhgmE',
    },
  ],
}

export default mod
