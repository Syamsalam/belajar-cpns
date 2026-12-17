import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'jejaring-kerja',
  intro: [
    'Menurut Kepmen PANRB Nomor 321 Tahun 2024, aspek jejaring kerja mengukur kemampuan membangun dan membina hubungan, bekerja sama, berbagi informasi, dan berkolaborasi secara efektif. Situasinya bisa terjadi di dalam tim, antarunit, antarinstansi, atau dengan mitra di luar pemerintahan.',
    'Skornya tetap 1–5 per opsi, dengan soal kosong bernilai 0. Opsi bernilai tinggi biasanya berkomunikasi langsung dengan pihak terkait, menyepakati peran yang jelas, dan menjaga hubungan tetap baik. Opsi bernilai rendah mengerjakan semuanya sendiri, langsung mengadu ke atasan, atau menghindari orang yang sulit diajak bekerja sama.',
    'Pola pikir intinya: hasil kerja terbaik lahir dari kerja sama. Selesaikan gesekan lewat dialog, tawarkan bantuan, dan libatkan atasan setelah upaya langsung tidak berhasil atau bila masalahnya memang di luar wewenangmu.',
  ],
  tricks: [
    {
      id: 'jejaring-kerja:komunikasi-langsung',
      title: 'Bicara langsung dulu',
      summary: 'Ketika pekerjaanmu terhambat oleh pihak lain, bicarakan langsung dengan orangnya sebelum membawa masalah ke atasan.',
      points: [
        'Tanyakan kendalanya dengan nada mencari solusi, bukan menyalahkan.',
        'Sepakati langkah dan waktu yang jelas, lalu tawarkan bantuan bila perlu.',
        'Libatkan atasan bila pembicaraan langsung tidak membuahkan hasil atau masalahnya di luar wewenangmu.',
      ],
      example: 'Rekan satu tim sering mengubah dokumen bersama tanpa memberi tahu: membicarakannya langsung dan menyepakati cara mencatat perubahan bernilai lebih tinggi daripada mengadu ke atasan.',
      pitfall: 'Mengira melapor ke atasan selalu paling aman. Mengadu sebelum mencoba berbicara langsung biasanya hanya bernilai 2–3.',
    },
    {
      id: 'jejaring-kerja:kolaborasi-peran',
      title: 'Kolaborasi dengan peran yang jelas',
      summary: 'Kerja sama berjalan efektif bila tujuan, pembagian peran, dan manfaat bagi setiap pihak disepakati sejak awal.',
      points: [
        'Ajak pihak lain menyepakati tujuan bersama, pembagian tugas, dan jadwal.',
        'Cari kerja sama yang saling menguntungkan, bukan sekadar meminta bantuan sepihak.',
        'Bila melibatkan instansi atau mitra luar, tempuh jalur resmi, lalu evaluasi hasilnya bersama.',
      ],
      example: 'Tugas lintas seksi: membagi bagian sesuai keahlian dan menyepakati tenggat bernilai lebih tinggi daripada mengerjakan semuanya sendiri agar cepat selesai.',
      pitfall: 'Mengerjakan semuanya sendiri terlihat bertanggung jawab, tetapi justru mengabaikan kerja sama tim dan biasanya bernilai rendah.',
    },
    {
      id: 'jejaring-kerja:relasi-baru',
      title: 'Bangun relasi baru, rawat yang lama',
      summary: 'Pegawai yang baik aktif memperluas jejaring, baik di lingkungan kerja baru maupun dengan mitra luar, sambil menjaga hubungan yang sudah ada.',
      points: [
        'Di tempat baru, perkenalkan diri dan pelajari peran setiap orang lebih dulu.',
        'Relasi bertahan karena saling berbagi informasi dan bantuan, bukan hanya dihubungi saat butuh.',
        'Ikuti forum, pelatihan, atau komunitas profesi untuk memperluas jejaring yang bermanfaat bagi pekerjaan.',
      ],
      example: 'Pindah ke unit baru: berkenalan dan menawarkan bantuan bernilai lebih tinggi daripada menunggu rekan lain menyapa lebih dulu.',
      pitfall: 'Hanya akrab dengan rekan yang sudah dikenal. Jejaring yang sempit membatasi kerja sama.',
    },
    {
      id: 'jejaring-kerja:konflik-tim',
      title: 'Tengahi konflik secara objektif',
      summary: 'Saat terjadi gesekan dalam tim, dengarkan semua pihak, fokus pada masalah dan tujuan bersama, lalu sepakati jalan keluarnya.',
      points: [
        'Pertemukan pihak yang berselisih dan dengarkan kedua sisi tanpa memihak.',
        'Arahkan pembicaraan ke masalah dan target tim, bukan ke pribadi.',
        'Sepakati langkah perbaikan, lalu pantau pelaksanaannya.',
      ],
      example: 'Dua rekan berebut jadwal pemakaian ruang rapat: mempertemukan keduanya dan menyusun jadwal bergilir yang disepakati bernilai lebih tinggi daripada memihak rekan yang lebih dekat denganmu.',
      pitfall: 'Diam "demi suasana kondusif" atau langsung memihak salah satu pihak; keduanya membuat konflik berlarut.',
    },
  ],
  examples: [
    {
      id: 'jejaring-kerja-contoh-1',
      title: 'Data dari bidang lain terlambat',
      question: {
        kind: 'tkp',
        stem: 'Anda staf di dinas sosial yang sedang menyusun usulan penerima bantuan. Data verifikasi lapangan dari bidang lain seharusnya Anda terima tiga hari lalu, tetapi belum juga dikirim, padahal usulan harus diajukan pekan depan. Apa yang Anda lakukan?',
        options: [
          'Menghubungi langsung petugas bidang tersebut, menanyakan kendalanya, dan menyepakati tenggat baru.',
          'Menghubungi langsung petugas bidang tersebut, menanyakan kendalanya, dan menyepakati tenggat baru, lalu memantau hingga data diterima.',
          'Mengirim surel pengingat resmi kepada bidang tersebut, lalu menunggu balasannya sambil mengerjakan bagian usulan yang lain lebih dulu agar waktu tidak terbuang.',
          'Menunggu data itu datang dengan sendirinya karena pengirimannya bukan tanggung jawab Anda.',
          'Melaporkan keterlambatan itu kepada atasan agar bidang tersebut ditegur dan segera mengirimkan datanya.',
        ],
        scores: [4, 5, 3, 1, 2],
        optionNotes: [
          'Komunikasi langsung dan solutif, tetapi tanpa pemantauan lanjutan.',
          'Komunikasi langsung, mencari solusi bersama, dan dipantau sampai tuntas.',
          'Sesuai prosedur, tetapi pasif menunggu balasan tanpa mencari tahu kendalanya.',
          'Pasif dan mengabaikan dampaknya pada usulan bantuan warga.',
          'Mengadu ke atasan sebelum mencoba berbicara langsung; hubungan antarbidang bisa renggang.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: pekerjaanmu terhambat oleh bidang lain, sedangkan tenggat tinggal sepekan. Yang diuji adalah cara membangun kerja sama antarbidang, bukan mencari siapa yang salah.',
          trickId: 'jejaring-kerja:komunikasi-langsung',
        },
        {
          text: 'Coret D (skor 1) yang pasif "menunggu" data datang sendiri, dan E (skor 2) yang langsung mengadu ke atasan sebelum mencoba berbicara dengan petugasnya.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [3, 4],
        },
        {
          text: 'C tampak resmi, tetapi setelah mengirim surel ia kembali menunggu. Kendala bidang lain tidak diketahui sehingga data bisa terus terlambat (skor 3).',
          trickId: 'tkp-pola-5-poin:proaktif',
          eliminate: [2],
        },
        {
          text: 'A dan B sama-sama berbicara langsung dan menyepakati tenggat baru. B menambahkan pemantauan sampai data benar-benar diterima. B bernilai 5, A bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [0],
          revealScores: true,
        },
      ],
      takeaway: 'Hambatan dari unit lain diselesaikan dengan bicara langsung dan kesepakatan baru, bukan dengan mengadu atau menunggu.',
    },
    {
      id: 'jejaring-kerja-contoh-2',
      title: 'Pelatihan sepi peminat, mitra belum dilibatkan',
      question: {
        kind: 'tkp',
        stem: 'Anda instruktur di balai latihan kerja yang ditugasi menyelenggarakan pelatihan menjahit bagi warga. Sepekan sebelum pelaksanaan, pendaftar baru sepertiga dari kuota. Di wilayah itu ada karang taruna dan kelompok usaha kecil yang belum pernah diajak bekerja sama. Tindakan Anda ...',
        options: [
          'Memperbanyak pengumuman pelatihan melalui papan informasi dan media sosial balai, lalu menunggu tambahan pendaftar.',
          'Menjalankan pelatihan dengan peserta seadanya karena jumlah pendaftar bukan tanggung jawab Anda.',
          'Mendatangi karang taruna dan kelompok usaha tersebut untuk meminta bantuan menyebarkan informasi pelatihan kepada anggotanya.',
          'Mengajak karang taruna dan kelompok usaha tersebut menjaring peserta dengan peran yang disepakati dan manfaat bagi kedua pihak, lalu mengevaluasi hasilnya.',
          'Meminta atasan mencarikan mitra yang dapat mengirimkan peserta karena hal itu di luar tugas pengajaran.',
        ],
        scores: [3, 1, 4, 5, 2],
        optionNotes: [
          'Upaya standar lewat jalur biasa, lalu pasif menunggu hasil.',
          'Mengabaikan masalah; tujuan pelatihan bagi warga tidak tercapai.',
          'Proaktif membuka relasi baru, tetapi kerja samanya sepihak dan tanpa evaluasi.',
          'Membangun kolaborasi yang saling menguntungkan dengan peran jelas dan evaluasi.',
          'Melempar tugas kepada atasan dengan dalih bukan bagian dari pekerjaan.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: pendaftar jauh dari kuota, waktu tinggal sepekan, dan ada mitra potensial yang belum pernah dilibatkan. Soal ini menguji kemampuan membangun jejaring baru.',
          trickId: 'jejaring-kerja:relasi-baru',
        },
        {
          text: 'Coret B (skor 1) karena mengabaikan masalah, dan E (skor 2) karena melempar tugas kepada atasan dengan alasan "di luar tugas".',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [1, 4],
        },
        {
          text: 'A hanya memakai jalur yang biasa, lalu "menunggu" hasilnya. Mitra yang tersedia tidak dimanfaatkan (skor 3).',
          trickId: 'tkp-pola-5-poin:proaktif',
          eliminate: [0],
        },
        {
          text: 'C dan D sama-sama mendatangi mitra baru. C hanya meminta bantuan sepihak, sedangkan D menyepakati peran, memberi manfaat bagi kedua pihak, dan mengevaluasi hasilnya. D bernilai 5, C bernilai 4.',
          trickId: 'jejaring-kerja:kolaborasi-peran',
          eliminate: [2],
          revealScores: true,
        },
      ],
      takeaway: 'Kerja sama yang bernilai tinggi bersifat dua arah: peran jelas, manfaat bersama, dan dievaluasi.',
    },
    {
      id: 'jejaring-kerja-contoh-3',
      title: 'Dua staf berselisih, laporan tertunda',
      question: {
        kind: 'tkp',
        stem: 'Anda kepala seksi di sebuah kantor pajak. Dua staf Anda tidak saling bertegur sapa setelah berdebat soal cara mengolah data, sehingga laporan bulanan yang harus mereka susun bersama mulai tertunda. Sikap Anda ...',
        options: [
          'Mempertemukan keduanya untuk mendengarkan alasan masing-masing secara objektif, menyepakati cara kerja bersama, lalu memantau penyelesaian laporan.',
          'Menegur keduanya di depan rekan-rekan lain agar menjadi pelajaran bagi seluruh anggota seksi.',
          'Memilih tidak ikut campur karena perselisihan itu urusan pribadi mereka berdua, asalkan laporan tetap selesai.',
          'Mendengarkan alasan keduanya secara terpisah, lalu menetapkan cara pengolahan data yang harus dipakai dan meminta keduanya segera melanjutkan laporan bersama.',
          'Mengambil alih penyusunan laporan agar tenggat tetap aman, sambil berharap hubungan keduanya membaik dengan sendirinya seiring berjalannya waktu.',
        ],
        scores: [5, 2, 1, 4, 3],
        optionNotes: [
          'Objektif, memulihkan kerja sama lewat kesepakatan bersama, dan ada pemantauan.',
          'Mempermalukan staf di depan umum sehingga konflik bisa makin tajam.',
          'Membiarkan konflik padahal kinerja tim sudah terganggu.',
          'Adil dan tegas, tetapi hubungan keduanya belum dipulihkan dan tanpa pemantauan.',
          'Tenggat aman, tetapi konflik dibiarkan dan beban kerja menumpuk pada Anda.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: konflik dua staf sudah menghambat laporan tim. Sebagai kepala seksi, kamu wajib menengahi, tetapi harus objektif dan menjaga hubungan.',
          trickId: 'jejaring-kerja:konflik-tim',
        },
        {
          text: 'Coret C (skor 1) karena "tidak ikut campur" membiarkan konflik berlarut, dan B (skor 2) karena teguran di depan rekan lain mempermalukan dan memperuncing masalah.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [2, 1],
        },
        {
          text: 'E membuat tenggat aman, tetapi konfliknya dibiarkan "membaik dengan sendirinya". Akar masalahnya tidak tersentuh (skor 3).',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [4],
        },
        {
          text: 'D adil karena mendengar keduanya dan opsinya paling panjang, tetapi keputusannya sepihak dan hubungan mereka belum pulih. A mempertemukan keduanya, menyepakati cara kerja bersama, dan memantau hasilnya. A bernilai 5, D bernilai 4.',
          trickId: 'tkp-pola-5-poin:semua-pihak',
          eliminate: [3],
          revealScores: true,
        },
      ],
      takeaway: 'Konflik tim diselesaikan dengan mempertemukan, mendengar, dan menyepakati, bukan dengan diam atau mengambil alih pekerjaan.',
    },
  ],
  videos: [
    { title: '15 latihan soal TKP HOTS beserta pembahasannya', channel: 'Fandi AP', url: 'https://www.youtube.com/watch?v=vMX5GNBEbuw' },
    { title: 'Fokus TKP: materi dan konsep dasar', channel: 'Dhedi R Ghazali', url: 'https://www.youtube.com/watch?v=Gm9m3DJbCPM' },
  ],
}

export default mod
