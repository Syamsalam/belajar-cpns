import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'analogi',
  intro: [
    'Analogi verbal menguji kemampuanmu menangkap hubungan antara dua kata, lalu menemukan pasangan lain yang hubungannya sama. Bentuk soalnya biasanya "A : B = C : ...." dengan pilihan satu kata, atau "A : B = ...." dengan pilihan berupa pasangan kata.',
    'Kuncinya bukan arti setiap kata, melainkan hubungannya. Ubah hubungan itu menjadi satu kalimat penghubung, lalu uji kalimat yang sama pada setiap opsi dengan urutan dan kategori yang sama. Jika lebih dari satu opsi lolos, perketat kalimatnya.',
  ],
  tricks: [
    {
      id: 'analogi:kalimat-penghubung',
      title: 'Buat kalimat penghubung',
      summary: 'Ubah pasangan kata di soal menjadi satu kalimat pendek yang memuat kedua kata. Kalimat itu menjadi alat uji untuk setiap opsi.',
      points: [
        'Pola kalimat: [kata pertama] + kata hubung + [kata kedua], misalnya "Pisau adalah alat untuk memotong".',
        'Pakai kata hubung yang spesifik: "alat untuk", "bagian dari", "bekerja di", "satuan dari", "menyebabkan", "dibuat dari", "jenis dari".',
        'Masukkan setiap opsi ke kalimat yang sama. Opsi yang membuat kalimat janggal langsung dicoret.',
      ],
      example: 'PISAU : MEMOTONG → "Pisau adalah alat untuk memotong". SENDOK : MENYUAP lolos, sedangkan SENDOK : PIRING tidak.',
      pitfall: 'Kalimat yang terlalu umum, seperti "berhubungan dengan", membuat hampir semua opsi tampak cocok.',
    },
    {
      id: 'analogi:jenis-hubungan',
      title: 'Kenali jenis hubungan',
      summary: 'Soal analogi hampir selalu memakai belasan pola hubungan yang sama. Jika polanya cepat dikenali, kalimat penghubungnya langsung terbentuk.',
      points: [
        'Makna: sinonim (CERDAS : PANDAI) dan antonim (PASANG : SURUT).',
        'Fungsi dan pelaku: alat–fungsi (SAPU : MEMBERSIHKAN), pelaku–alat (PENJAHIT : JARUM), pelaku–tempat (PILOT : KOKPIT).',
        'Struktur: bagian–keseluruhan (DAUN : POHON) dan anggota–golongan (MELATI : BUNGA).',
        'Proses: sebab–akibat (HUJAN DERAS : BANJIR), bahan–produk (KAPAS : BENANG), dan proses–hasil (MENULIS : TULISAN).',
        'Ukuran: satuan–besaran (METER : PANJANG) dan tingkatan atau intensitas (BUKIT : GUNUNG).',
      ],
      pitfall: 'Satu pasangan bisa punya lebih dari satu hubungan. Pilih hubungan yang paling khas bagi kedua kata itu.',
    },
    {
      id: 'analogi:urutan-kategori',
      title: 'Samakan urutan & kategori',
      summary: 'Pasangan jawaban harus mengikuti urutan yang sama (misalnya pelaku dulu, baru alat) dan kategori yang sama (benda–kerja, sifat–sifat, orang–tempat).',
      points: [
        'Jika soal berpola PELAKU : ALAT, opsi ALAT : PELAKU salah walaupun hubungannya benar.',
        'Cek kelas kata: pasangan kata benda : kata kerja tidak sama dengan kata benda : kata benda.',
        'Cek kategori bila hubungan menuntutnya: orang atau benda, satuan atau besaran, bahan atau produk.',
      ],
      example: 'PENJAHIT : JARUM sejalan dengan PELUKIS : KUAS, bukan dengan KUAS : PELUKIS.',
      pitfall: 'Pengecoh paling sering berupa pasangan yang hubungannya benar tetapi urutannya dibalik.',
    },
    {
      id: 'analogi:perketat-hubungan',
      title: 'Perketat hubungan',
      summary: 'Jika dua opsi atau lebih lolos kalimat penghubung, tambahkan detail pada kalimat itu sampai hanya satu opsi yang cocok.',
      points: [
        'Tambahkan kata "utama" atau "khusus", misalnya "alat utama yang dipegang pelaku untuk bekerja".',
        'Tambahkan arah atau tingkat: "satu tingkat lebih kuat", "jenjang tepat berikutnya".',
        'Tambahkan sifat benda: buatan atau alami, habis dipakai atau dipakai berulang, hidup atau mati.',
      ],
      example: 'MATA : MELIHAT → "bagian tubuh untuk melihat" masih meloloskan TANGAN : MENULIS. Diperketat menjadi "indra untuk melihat", hanya TELINGA : MENDENGAR yang lolos.',
      pitfall: 'Memilih opsi pertama yang "lumayan cocok" tanpa membandingkannya dengan opsi lain.',
    },
  ],
  examples: [
    {
      id: 'analogi-contoh-1',
      title: 'Pelaku dan alat kerjanya',
      question: {
        kind: 'mcq',
        stem: 'NELAYAN : JALA = PETANI : ....',
        options: ['Sawah', 'Padi', 'Cangkul', 'Pupuk', 'Kerbau'],
        answer: 2,
      },
      steps: [
        {
          text: 'Buat kalimat penghubung: "jala adalah alat yang dipakai nelayan untuk bekerja". Jadi, yang dicari adalah alat yang dipakai petani untuk bekerja.',
          trickId: 'analogi:kalimat-penghubung',
        },
        {
          text: 'Kenali jenis hubungan pada opsi: sawah adalah TEMPAT petani bekerja dan padi adalah HASIL kerjanya, bukan alat. Coret A dan B.',
          trickId: 'analogi:jenis-hubungan',
          eliminate: [0, 1],
        },
        {
          text: 'Masih tersisa cangkul, pupuk, dan kerbau. Perketat kalimatnya: "alat buatan yang dipegang pelaku dan dipakai berulang kali", seperti jala. Pupuk habis terpakai (bahan) dan kerbau adalah hewan, bukan alat buatan. Coret D dan E.',
          trickId: 'analogi:perketat-hubungan',
          eliminate: [3, 4],
        },
        {
          text: 'Cangkul adalah alat kerja petani, sejajar dengan jala bagi nelayan. Jawabannya C.',
          answer: 2,
        },
      ],
      takeaway: 'Kalimat yang diperketat ("alat buatan yang dipegang") menyingkirkan opsi yang hanya "berkaitan".',
    },
    {
      id: 'analogi-contoh-2',
      title: 'Pasangan terbalik dan orang yang tidak bekerja',
      question: {
        kind: 'mcq',
        stem: 'Pasangan kata yang memiliki hubungan sama dengan KOKI : DAPUR adalah ....',
        options: ['Pasien : Rumah sakit', 'Bengkel : Montir', 'Pelukis : Kuas', 'Montir : Bengkel', 'Pembeli : Pasar'],
        answer: 3,
      },
      steps: [
        {
          text: 'Kalimat penghubungnya: "koki adalah orang yang bekerja di dapur" (pelaku : tempat kerja).',
          trickId: 'analogi:kalimat-penghubung',
        },
        {
          text: 'Pelukis : Kuas adalah pelaku : alat, jenis hubungannya berbeda. Coret C.',
          trickId: 'analogi:jenis-hubungan',
          eliminate: [2],
        },
        {
          text: 'Bengkel : Montir memuat hubungan yang benar, tetapi urutannya tempat : pelaku, terbalik dari soal. Coret B.',
          trickId: 'analogi:urutan-kategori',
          eliminate: [1],
        },
        {
          text: 'Pasien dan pembeli memang berada di rumah sakit dan pasar, tetapi tidak BEKERJA di sana. Dengan kalimat "orang yang bekerja di ....", hanya Montir : Bengkel yang lolos. Jawabannya D.',
          trickId: 'analogi:perketat-hubungan',
          eliminate: [0, 4],
          answer: 3,
        },
      ],
      takeaway: 'Cek urutan setiap pasangan: hubungan yang benar dengan urutan terbalik tetap salah.',
    },
    {
      id: 'analogi-contoh-3',
      title: 'Tingkatan pada skala yang sama',
      question: {
        kind: 'mcq',
        stem: 'HANGAT : PANAS = SEJUK : ....',
        options: ['Segar', 'Lembap', 'Hangat', 'Angin', 'Dingin'],
        answer: 4,
      },
      steps: [
        {
          text: 'Hangat dan panas berada pada skala suhu yang sama; panas adalah tingkat yang lebih kuat daripada hangat (tingkatan atau intensitas).',
          trickId: 'analogi:jenis-hubungan',
        },
        {
          text: 'Pasangan soal berupa kata sifat tentang suhu. Angin adalah kata benda, sedangkan segar dan lembap memang kata sifat tetapi bukan ukuran suhu. Coret A, B, dan D.',
          trickId: 'analogi:urutan-kategori',
          eliminate: [0, 1, 3],
        },
        {
          text: 'Tersisa hangat dan dingin. Perketat: "tingkat yang lebih kuat ke ARAH YANG SAMA". Sejuk adalah rasa agak dingin, jadi tingkat yang lebih kuat adalah dingin; hangat justru berada di sisi skala yang lain. Jawabannya E.',
          trickId: 'analogi:perketat-hubungan',
          eliminate: [2],
          answer: 4,
        },
      ],
      takeaway: 'Pada soal tingkatan, pastikan arahnya sama: dari lemah ke kuat pada sisi skala yang sama.',
    },
  ],
  videos: [
    {
      title: 'Mengerjakan soal CPNS TWK dan TIU secara langsung, termasuk analogi',
      channel: 'Ferry Irwandi',
      url: 'https://www.youtube.com/watch?v=sj_EVCRLQkE',
    },
  ],
}

export default mod
