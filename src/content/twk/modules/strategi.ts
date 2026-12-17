import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'twk-strategi',
  intro: [
    'TWK berisi 30 soal yang menguji lima materi kisi-kisi SKD 2024 (Kepmen PANRB 321/2024): nasionalisme, integritas, bela negara, pilar negara, dan bahasa negara. Jawaban benar bernilai 5, sedangkan jawaban salah atau kosong bernilai 0. Ambang batasnya 65, jadi kamu butuh minimal 13 jawaban benar.',
    'Sebagian besar soal berbentuk kasus HOTS: ada cerita singkat, lalu kamu diminta memilih sikap yang paling mencerminkan suatu nilai. Opsinya sengaja dibuat mirip dan semuanya terdengar baik, sehingga hafalan saja tidak cukup. Kamu perlu pola eliminasi yang sama untuk setiap soal.',
    'Pola intinya tiga langkah: (1) baca kalimat tanya untuk menentukan nilai yang diuji; (2) coret opsi yang pasif, ekstrem, egois, atau menambah informasi di luar teks; (3) dari opsi yang tersisa, pilih yang paling konstitusional dan menuntaskan akar masalah. Latih pola ini sampai otomatis agar setiap soal selesai dalam waktu kurang dari satu menit.',
  ],
  tricks: [
    {
      id: 'twk-strategi:kalimat-tanya',
      title: 'Mulai dari kalimat tanya',
      summary: 'Baca kalimat tanya di akhir soal lebih dulu supaya kamu tahu nilai apa yang diuji sebelum membaca cerita.',
      points: [
        'Lompat ke kalimat terakhir dan tandai kata kuncinya: "nasionalisme", "integritas", "bela negara", "sila", "pasal", "kalimat efektif", dan sejenisnya.',
        'Perhatikan arah pertanyaan. "Paling tepat" atau "paling mencerminkan" berarti cari satu yang terbaik; "kecuali" atau "tidak sesuai" berarti cari satu yang salah.',
        'Baru baca cerita dengan kacamata nilai itu: siapa pelakunya, apa masalah intinya, dan apa batas kewenangannya.',
        'Peta cepat: integritas = jujur dan antisuap; nasionalisme = kepentingan bangsa dan persatuan; bela negara = kontribusi nyata menjaga negara; pilar negara = Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.',
      ],
      formula: 'Kalimat tanya → nilai yang diuji → cerita → opsi',
      example: '"Sikap yang paling mencerminkan integritas adalah …" → cari opsi yang jujur, menolak suap, dan taat aturan, bukan sekadar yang ramah.',
      pitfall: 'Memilih opsi yang baik secara umum tetapi menjawab nilai lain, misalnya "rajin bekerja" untuk soal tentang menolak suap.',
    },
    {
      id: 'twk-strategi:coret-pasif-ekstrem',
      title: 'Coret yang pasif, ekstrem, dan egois',
      summary: 'Hampir setiap soal kasus menyisipkan opsi yang berdiam diri, opsi yang berlebihan atau melanggar hukum, dan opsi yang mementingkan diri. Ketiganya bisa langsung dicoret.',
      points: [
        'Pasif: "membiarkan", "menunggu perintah", "tidak ikut campur", "menyerahkan sepenuhnya kepada pihak lain".',
        'Ekstrem atau anarkis: main hakim sendiri, merusak, menghasut, mempermalukan orang di media sosial, atau memutus hubungan.',
        'Egois: mendahulukan keuntungan pribadi, keluarga, daerah, atau golongan.',
        'Biasanya dua sampai tiga opsi gugur di langkah ini, sehingga yang perlu dibandingkan tinggal sedikit.',
      ],
      example: '"Membiarkan warga menyelesaikan masalahnya sendiri" (pasif) dan "mengusir kelompok yang berbeda" (ekstrem) langsung dicoret.',
      pitfall: 'Tegas tidak sama dengan ekstrem. Menolak dengan sopan atau melapor kepada pihak berwenang adalah sikap tegas yang sah.',
    },
    {
      id: 'twk-strategi:info-di-luar-teks',
      title: 'Jangan menambah cerita',
      summary: 'Opsi yang memakai fakta, tokoh, atau dugaan yang tidak disebut dalam soal hampir pasti salah, karena jawaban harus bisa dibuktikan dari teks.',
      points: [
        'Tanyakan: apakah isi opsi ini ada di cerita? Jika kamu harus menebak motif atau kejadian lain, coret.',
        'Waspadai opsi yang menuduh pihak tertentu atau menganggap seseorang pasti bersalah tanpa dasar dari soal.',
        'Pada soal bacaan, jawaban harus didukung kalimat dalam paragraf, bukan oleh pengetahuan umummu.',
      ],
      example: 'Soal tentang pemindahan pasar tidak menyebut adanya keuntungan pejabat. Opsi "menuduh pejabat mendapat keuntungan dari pengembang" menambah info di luar teks.',
      pitfall: 'Opsi berisi pernyataan yang benar secara umum tetapi tidak menjawab kasus tetap salah.',
    },
    {
      id: 'twk-strategi:paling-konstitusional',
      title: 'Pilih yang paling konstitusional dan tuntas',
      summary: 'Jika tersisa dua opsi yang sama-sama baik, pilih yang paling sesuai hukum dan prosedur resmi serta menyelesaikan akar masalah, bukan hanya gejalanya.',
      points: [
        'Uji sah: tindakan lewat jalur resmi dan sesuai kewenangan, misalnya melapor ke instansi berwenang, bermusyawarah, atau menyampaikan keberatan secara tertulis.',
        'Uji tuntas: masalah berhenti di sumbernya, bukan sekadar ditunda, ditutupi, atau diganti dengan uang.',
        'Uji nilai: paling sejalan dengan Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.',
        'Jika masih seimbang, pilih yang cakupannya lebih luas: kepentingan umum di atas kepentingan kelompok.',
      ],
      formula: 'Sah + tuntas + sesuai nilai = jawaban',
      example: 'Saat warga hendak merusak pabrik yang mencemari sungai, "menenangkan warga" saja belum tuntas; "mengumpulkan bukti lalu melapor ke instansi berwenang" menghentikan sumber masalahnya.',
      pitfall: 'Opsi yang paling mulia belum tentu paling sah, misalnya menyumbangkan hadiah yang seharusnya dilaporkan.',
    },
    {
      id: 'twk-strategi:bukan-logika-tkp',
      title: 'TWK bukan TKP',
      summary: 'Di TWK hanya satu opsi yang bernilai 5, sisanya 0. Opsi yang sopan atau "lumayan baik" tetap bernilai 0 jika bukan yang paling tepat.',
      points: [
        'Di TKP opsi terbaik kedua masih mendapat poin; di TWK opsi terbaik kedua mendapat 0.',
        'Ukur opsi dengan nilai atau aturan yang ditanyakan, bukan dengan seberapa santun kalimatnya.',
        'Untuk soal pengetahuan (pasal, tanggal, kata baku), tidak ada jawaban setengah benar: cocokkan dengan fakta yang kamu hafal.',
        'Jika dua opsi terasa sama baik, cari kata yang membuat salah satunya melanggar aturan atau tidak tuntas.',
      ],
      example: '"Menegur rekan dengan sopan" terdengar baik, tetapi jika teguran sudah pernah diberikan dan pelanggaran berlanjut, jawabannya melapor lewat jalur resmi.',
      pitfall: 'Memilih opsi yang paling halus karena terbiasa dengan pola TKP.',
    },
    {
      id: 'twk-strategi:jangan-kosong',
      title: 'Jangan ada yang kosong',
      summary: 'Jawaban salah dan kosong sama-sama bernilai 0, jadi menebak setelah eliminasi selalu lebih menguntungkan daripada mengosongkan soal.',
      points: [
        'Patok sekitar satu menit per soal. Jika buntu, pilih jawaban sementara, beri tanda ragu-ragu, lalu lanjut.',
        'Coret dulu opsi yang pasti salah. Menebak dari dua opsi memberi peluang 50%, dari lima opsi hanya 20%.',
        'Sisakan beberapa menit di akhir untuk kembali ke soal bertanda ragu-ragu.',
        'Sebelum waktu habis, pastikan tidak ada satu nomor pun yang kosong.',
      ],
      formula: 'Peluang tebakan benar = 1 / jumlah opsi tersisa',
      pitfall: 'Mengosongkan soal karena takut salah. Di SKD tidak ada pengurangan nilai, jadi soal kosong pasti bernilai 0.',
    },
  ],
  examples: [
    {
      id: 'twk-strategi-contoh-1',
      title: 'Tiga langkah pada kasus pencemaran sungai',
      question: {
        kind: 'mcq',
        stem: 'Sebuah pabrik diketahui membuang limbah ke sungai yang dipakai warga untuk mandi dan mencuci. Warga mulai marah, dan sebagian berencana merusak pagar pabrik. Sebagai warga yang memahami bahwa Indonesia adalah negara hukum, tindakan Anda yang paling tepat adalah …',
        options: [
          'Ikut merusak pagar pabrik bersama warga agar pemiliknya jera dan segera berhenti membuang limbah.',
          'Menunggu pemerintah desa bertindak karena pengawasan limbah bukan urusan warga.',
          'Mengumpulkan bukti pencemaran lalu melaporkannya ke instansi lingkungan hidup yang berwenang.',
          'Menyebarkan foto pemilik pabrik di media sosial disertai ajakan memboikot semua produknya.',
          'Meminta pabrik memberikan uang kompensasi kepada warga yang tinggal paling dekat dengan sungai.',
        ],
        answer: 2,
      },
      steps: [
        {
          text: 'Baca kalimat tanya dulu: yang diuji adalah sikap warga di negara hukum (Pasal 1 ayat (3) UUD 1945). Jawabannya harus menghentikan pencemaran lewat jalur hukum, bukan lewat amarah.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Coret A dan D karena ekstrem: merusak barang milik orang lain serta mempermalukan pemilik pabrik sambil menghasut boikot. Coret juga B karena pasif: menunggu dan menganggap masalah itu bukan urusan warga.',
          trickId: 'twk-strategi:coret-pasif-ekstrem',
          eliminate: [0, 1, 3],
        },
        {
          text: 'Tersisa C dan E. E memberi uang kepada sebagian warga, tetapi limbah tetap dibuang ke sungai, jadi tidak tuntas. C memakai bukti dan jalur resmi sehingga sumber pencemaran bisa dihentikan. Jawabannya C.',
          trickId: 'twk-strategi:paling-konstitusional',
          eliminate: [4],
          answer: 2,
        },
      ],
      takeaway: 'Di negara hukum, kemarahan warga disalurkan lewat bukti dan laporan resmi, bukan lewat kekerasan atau uang damai.',
    },
    {
      id: 'twk-strategi-contoh-2',
      title: 'Opsi yang sopan belum tentu benar',
      question: {
        kind: 'mcq',
        stem: 'Pemerintah kabupaten memutuskan memindahkan pasar tradisional ke lokasi baru untuk mengurangi kemacetan. Sebagian pedagang keberatan karena khawatir pembeli berkurang. Sebagai ketua paguyuban pedagang, sikap Anda yang paling mencerminkan warga negara yang baik adalah …',
        options: [
          'Menuduh pejabat kabupaten mendapat keuntungan dari pengembang lokasi baru dan menyebarkannya kepada pedagang.',
          'Mengikuti keputusan itu tanpa menyampaikan pendapat apa pun karena urusan pasar sepenuhnya wewenang pemerintah.',
          'Meminta jaminan kios di posisi terbaik khusus bagi anggota paguyuban sebagai syarat bersedia pindah.',
          'Mengajak pedagang tetap berjualan di lokasi lama sampai pemerintah membatalkan keputusannya.',
          'Menyampaikan keberatan dan usulan pedagang secara tertulis dalam forum dialog resmi dengan pemerintah.',
        ],
        answer: 4,
      },
      steps: [
        {
          text: 'Kalimat tanya meminta sikap warga negara yang baik saat tidak setuju dengan kebijakan. Kuncinya: kemerdekaan mengeluarkan pikiran dengan lisan dan tulisan (Pasal 28 UUD 1945) dipakai lewat jalur yang sah.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Coret A: soal sama sekali tidak menyebut keuntungan pejabat dari pengembang. Opsi yang menambah cerita, apalagi berupa tuduhan, pasti salah.',
          trickId: 'twk-strategi:info-di-luar-teks',
          eliminate: [0],
        },
        {
          text: 'Coret C karena egois (memperjuangkan kios terbaik hanya untuk kelompok sendiri) dan D karena ekstrem (membangkang keputusan resmi secara sepihak).',
          trickId: 'twk-strategi:coret-pasif-ekstrem',
          eliminate: [2, 3],
        },
        {
          text: 'B terdengar santun karena patuh, tetapi kekhawatiran pedagang tidak pernah tersampaikan sehingga masalahnya tidak tuntas. Di TWK, opsi yang "lumayan baik" tetap bernilai 0.',
          trickId: 'twk-strategi:bukan-logika-tkp',
          eliminate: [1],
        },
        {
          text: 'E memakai hak berpendapat secara sah dan membuka jalan keluar bersama pemerintah. Jawabannya E.',
          trickId: 'twk-strategi:paling-konstitusional',
          answer: 4,
        },
      ],
      takeaway: 'Tidak setuju dengan kebijakan itu sah; sampaikan lewat jalur resmi, bukan dengan diam, menuduh, atau membangkang.',
    },
    {
      id: 'twk-strategi-contoh-3',
      title: 'Soal "kecuali" dan menebak setelah eliminasi',
      question: {
        kind: 'mcq',
        stem: 'Menurut Pasal 28I ayat (1) UUD NRI 1945, hak-hak berikut termasuk hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun, kecuali …',
        options: [
          'hak untuk hidup',
          'hak untuk berserikat dan berkumpul',
          'hak untuk diakui sebagai pribadi di hadapan hukum',
          'hak beragama',
          'hak untuk tidak diperbudak',
        ],
        answer: 1,
      },
      steps: [
        {
          text: 'Ada kata "kecuali", jadi yang dicari adalah hak yang TIDAK ada dalam daftar Pasal 28I ayat (1). Balik cara mencoretmu: opsi yang ada di daftar justru dicoret.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Hak untuk hidup, hak untuk diakui sebagai pribadi di hadapan hukum, dan hak untuk tidak diperbudak pasti ada dalam daftar itu. Coret A, C, dan E.',
          trickId: 'pilar-negara:pasal-kunci',
          eliminate: [0, 2, 4],
        },
        {
          text: 'Jika kamu ragu antara B dan D, jangan kosongkan soal: menebak dari dua opsi sudah memberi peluang 50%. Petunjuknya, hak beragama termasuk daftar Pasal 28I ayat (1), sedangkan hak berserikat dan berkumpul dijamin Pasal 28 dan 28E tetapi tidak masuk daftar itu, sehingga dapat dibatasi dengan undang-undang (Pasal 28J). Jawabannya B.',
          trickId: 'twk-strategi:jangan-kosong',
          eliminate: [3],
          answer: 1,
        },
      ],
      takeaway: 'Pada soal "kecuali", balik logika mencoretmu, lalu tetap jawab walaupun hanya tersisa dua kemungkinan.',
    },
  ],
  videos: [
    {
      title: 'Cara mengerjakan soal TWK dengan mudah',
      channel: 'Ferry Irwandi',
      url: 'https://www.youtube.com/watch?v=a8qD-gRDudo',
    },
    {
      title: 'Soal TWK CPNS 2024 berdasarkan pengalaman peserta',
      channel: 'VIRACUN',
      url: 'https://www.youtube.com/watch?v=tU9nqoEdgPg',
    },
  ],
}

export default mod
