import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'bela-negara',
  intro: [
    'Materi bela negara menguji pemahaman bahwa membela negara adalah hak sekaligus kewajiban setiap warga negara, dan wujudnya tidak selalu mengangkat senjata. Soalnya berupa pengetahuan (dasar hukum, nilai dasar, bentuk keikutsertaan, jenis ancaman) dan kasus tentang kontribusi nyata di tempat kerja atau di masyarakat.',
    'Pegang kerangkanya: dasar hukum Pasal 27 ayat (3) dan Pasal 30 ayat (1) UUD 1945; lima nilai dasar menurut UU 23/2019; bentuk keikutsertaan warga menurut UU 3/2002 Pasal 9 ayat (2); serta ancaman militer, nonmiliter, dan hibrida. Pada soal kasus, jawaban terbaik biasanya bela negara nonfisik yang sesuai profesi, nyata, dan ditempuh secara sah.',
  ],
  tricks: [
    {
      id: 'bela-negara:dasar-hukum',
      title: 'Pasal 27 ayat (3) dan Pasal 30 ayat (1)',
      summary: 'Bela negara adalah hak dan kewajiban setiap warga negara. Dasar konstitusionalnya Pasal 27 ayat (3) dan Pasal 30 ayat (1) UUD 1945.',
      points: [
        'Pasal 27 ayat (3): hak dan kewajiban warga negara untuk ikut serta dalam upaya pembelaan negara.',
        'Pasal 30 ayat (1): tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara.',
        'Pasal 30 ayat (2): sistem pertahanan dan keamanan rakyat semesta (Sishankamrata), dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung.',
        'UU 3/2002 Pasal 9 ayat (2): keikutsertaan warga negara melalui pendidikan kewarganegaraan, pelatihan dasar kemiliteran secara wajib, pengabdian sebagai prajurit TNI secara sukarela atau secara wajib, dan pengabdian sesuai dengan profesi.',
      ],
      formula: '27 (3) = upaya pembelaan negara · 30 (1) = usaha pertahanan dan keamanan · 30 (2) = Sishankamrata',
      pitfall: 'Bela negara bukan hanya tugas TNI dan Polri, dan bukan sekadar hak: setiap warga negara berhak sekaligus wajib.',
    },
    {
      id: 'bela-negara:lima-nilai-dasar',
      title: 'Lima nilai dasar bela negara',
      summary: 'UU 23/2019 Pasal 7 ayat (3) menetapkan lima nilai dasar bela negara. Soal sering meminta kamu menyebutkan nilai itu atau mencocokkannya dengan perilaku.',
      points: [
        'Cinta tanah air, misalnya bangga, menjaga, dan melestarikan alam serta budaya Indonesia.',
        'Sadar berbangsa dan bernegara, misalnya taat hukum dan menjalankan kewajiban sebagai warga negara.',
        'Setia pada Pancasila sebagai ideologi negara, misalnya menolak paham yang bertentangan dengan Pancasila.',
        'Rela berkorban untuk bangsa dan negara, misalnya menyisihkan waktu, tenaga, atau harta untuk kepentingan bersama.',
        'Kemampuan awal bela negara, misalnya menjaga kesehatan fisik dan mental, disiplin, dan terus mengembangkan diri.',
      ],
      formula: 'Cinta → Sadar → Setia → Rela → Mampu',
      pitfall: 'Hafalkan rumusan persisnya. Pengecoh biasanya menyelipkan nilai yang terdengar mirip tetapi tidak ada dalam daftar, misalnya "cinta damai".',
    },
    {
      id: 'bela-negara:sesuai-profesi',
      title: 'Bela negara lewat profesi',
      summary: 'Bela negara nonfisik berarti bekerja jujur dan sebaik-baiknya di bidang masing-masing, serta peduli pada lingkungan dan sesama.',
      points: [
        'Dasarnya: UU 3/2002 Pasal 9 ayat (2) menyebut pengabdian sesuai dengan profesi sebagai salah satu bentuk keikutsertaan bela negara.',
        'Contoh: guru mengajar sungguh-sungguh di daerah terpencil, ASN melayani tanpa pungutan liar, petani menjaga ketahanan pangan, atlet berprestasi membawa nama Indonesia.',
        'Ciri opsi yang benar: kontribusi nyata, sesuai keahlian dan kewenangan, berkelanjutan, dan untuk kepentingan umum.',
        'Coret opsi yang hanya simbolis (sekadar mengunggah foto bertema kebangsaan) atau di luar kewenangan (warga sipil berpatroli dengan senjata).',
      ],
      example: 'Petani yang menerapkan cara tanam ramah lingkungan lalu membagikan ilmunya kepada petani lain sedang membela negara sesuai profesinya.',
      pitfall: 'Bela negara tidak selalu fisik atau militer. Jika kasusnya tentang pekerjaan sehari-hari, pilih kontribusi sesuai profesi, bukan "ikut pelatihan militer".',
    },
    {
      id: 'bela-negara:ancaman-nonmiliter',
      title: 'Kenali jenis ancaman',
      summary: 'Ancaman terhadap negara terbagi menjadi militer, nonmiliter, dan hibrida. Soal sering menanyakan contoh ancaman nonmiliter dan cara warga menghadapinya.',
      points: [
        'Militer: ancaman yang menggunakan kekuatan bersenjata.',
        'Nonmiliter: narkoba, serangan siber, ideologi yang bertentangan dengan Pancasila, terorisme, pandemi, dan bencana.',
        'Hibrida: gabungan ancaman militer dan nonmiliter.',
        'Respons warga yang benar: mencegah, mengedukasi, dan melapor kepada pihak berwenang, bukan bertindak sendiri di luar kewenangan.',
      ],
      formula: 'Ancaman = militer · nonmiliter · hibrida (gabungan keduanya)',
      pitfall: 'Ancaman tidak selalu berupa serangan bersenjata; pandemi dan bencana pun termasuk ancaman nonmiliter.',
    },
  ],
  examples: [
    {
      id: 'bela-negara-contoh-1',
      title: 'Membedakan Pasal 27 dan Pasal 30',
      question: {
        kind: 'mcq',
        stem: 'Ketentuan UUD NRI 1945 yang menyatakan bahwa tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara terdapat dalam …',
        options: ['Pasal 30 ayat (1)', 'Pasal 27 ayat (3)', 'Pasal 27 ayat (1)', 'Pasal 28E', 'Pasal 30 ayat (2)'],
        answer: 0,
      },
      steps: [
        {
          text: 'Kunci soal ada pada frasa "usaha pertahanan dan keamanan negara" serta "berhak dan wajib". Cocokkan frasanya, bukan sekadar temanya.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Pasal 27 ayat (1) mengatur persamaan kedudukan di dalam hukum dan pemerintahan, sedangkan Pasal 28E mengatur kebebasan beragama, berserikat, berkumpul, dan mengeluarkan pendapat. Coret C dan D.',
          trickId: 'pilar-negara:pasal-kunci',
          eliminate: [2, 3],
        },
        {
          text: 'Pasal 30 ayat (2) mengatur Sishankamrata (TNI dan Polri sebagai kekuatan utama, rakyat sebagai kekuatan pendukung), bukan hak dan kewajiban warga. Coret E.',
          trickId: 'bela-negara:dasar-hukum',
          eliminate: [4],
        },
        {
          text: 'Pasal 27 ayat (3) memakai frasa "upaya pembelaan negara". Frasa "usaha pertahanan dan keamanan negara" ada di Pasal 30 ayat (1). Jawabannya A.',
          trickId: 'bela-negara:dasar-hukum',
          eliminate: [1],
          answer: 0,
        },
      ],
      takeaway: 'Pasal 27 ayat (3) = pembelaan negara; Pasal 30 ayat (1) = pertahanan dan keamanan. Keduanya dasar bela negara, tetapi frasanya berbeda.',
    },
    {
      id: 'bela-negara-contoh-2',
      title: 'ASN di kecamatan perbatasan',
      question: {
        kind: 'mcq',
        stem: 'Anda adalah ASN dinas kependudukan yang bertugas di kecamatan perbatasan. Banyak warga lansia di desa-desa terpencil belum memiliki dokumen kependudukan karena jarak ke kantor kecamatan jauh. Tindakan yang paling mencerminkan bela negara sesuai profesi Anda adalah …',
        options: [
          'Menawarkan pengantaran dokumen ke rumah warga dengan memungut biaya tambahan di luar ketentuan.',
          'Menunggu warga datang sendiri karena layanan sudah tersedia setiap hari di kantor kecamatan.',
          'Mengadakan layanan keliling ke desa-desa sesuai prosedur dinas agar lansia terlayani.',
          'Mengikuti pelatihan dasar kemiliteran agar siap ikut menjaga keamanan wilayah perbatasan negara.',
          'Mengunggah foto kondisi perbatasan ke media sosial dengan tagar cinta tanah air.',
        ],
        answer: 2,
      },
      steps: [
        {
          text: 'Yang diminta adalah bentuk bela negara yang sesuai profesi ASN pelayanan kependudukan, pada kasus lansia yang sulit menjangkau kantor.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Coret B karena pasif (menunggu). Coret A karena memungut biaya di luar ketentuan, sehingga melanggar integritas pelayanan.',
          trickId: 'twk-strategi:coret-pasif-ekstrem',
          eliminate: [0, 1],
        },
        {
          text: 'E hanya simbolis dan tidak membantu lansia. Pelatihan dasar kemiliteran (D) memang salah satu bentuk keikutsertaan bela negara menurut UU 3/2002, tetapi tidak sesuai profesi ASN kependudukan dan tidak menjawab masalah. Coret D dan E.',
          trickId: 'bela-negara:sesuai-profesi',
          eliminate: [3, 4],
        },
        {
          text: 'C memakai keahlian dan kewenangan ASN, mengikuti prosedur dinas, dan menuntaskan masalah karena lansia akhirnya mendapat dokumennya. Jawabannya C.',
          trickId: 'twk-strategi:paling-konstitusional',
          answer: 2,
        },
      ],
      takeaway: 'Bela negara sesuai profesi adalah kontribusi nyata lewat pekerjaan sendiri, sah, dan menyelesaikan masalah warga.',
    },
    {
      id: 'bela-negara-contoh-3',
      title: 'Celah keamanan di situs layanan publik',
      question: {
        kind: 'mcq',
        stem: 'Seorang mahasiswa teknologi informasi menemukan celah keamanan pada situs layanan publik milik pemerintah daerah. Celah itu dapat dimanfaatkan orang lain untuk mencuri data pribadi warga. Sikap yang paling tepat untuk menghadapi ancaman tersebut adalah …',
        options: [
          'Mengunduh sebagian data warga melalui celah itu sebagai bukti sebelum melapor.',
          'Mengumumkan celah itu di media sosial agar pemerintah daerah malu dan segera bertindak.',
          'Mengabaikannya karena keamanan situs sepenuhnya menjadi tanggung jawab pengelola.',
          'Menawarkan jasa perbaikan berbayar kepada pemerintah daerah dengan syarat celah itu dirahasiakan.',
          'Melaporkan celah itu secara tertutup kepada pengelola situs atau instansi yang berwenang.',
        ],
        answer: 4,
      },
      steps: [
        {
          text: 'Pencurian data lewat celah situs adalah serangan siber, salah satu ancaman nonmiliter. Yang diuji adalah cara warga menghadapi ancaman nonmiliter.',
          trickId: 'bela-negara:ancaman-nonmiliter',
        },
        {
          text: 'Coret C karena pasif dan B karena ekstrem: mengumumkan celah ke publik justru membuka peluang bagi pihak jahat.',
          trickId: 'twk-strategi:coret-pasif-ekstrem',
          eliminate: [1, 2],
        },
        {
          text: 'A tampak serius karena ingin bukti, tetapi mengambil data pribadi warga tanpa hak justru merugikan warga dan bukan jalur yang sah. D memanfaatkan temuan untuk keuntungan pribadi. Coret keduanya.',
          trickId: 'twk-strategi:paling-konstitusional',
          eliminate: [0, 3],
        },
        {
          text: 'E memakai keahlian teknologi informasi untuk melindungi data warga lewat jalur resmi, sebuah wujud bela negara sesuai keahlian. Jawabannya E.',
          trickId: 'bela-negara:sesuai-profesi',
          answer: 4,
        },
      ],
      takeaway: 'Ancaman siber dihadapi dengan melapor secara bertanggung jawab kepada pihak berwenang, bukan dengan membuka, memanfaatkan, atau mendiamkan celahnya.',
    },
  ],
  videos: [
    {
      title: 'Latihan soal TWK CPNS dan kedinasan, bagian 1',
      channel: 'Privat Al Faiz',
      url: 'https://www.youtube.com/watch?v=hAuJsVp5e1U',
    },
  ],
}

export default mod
