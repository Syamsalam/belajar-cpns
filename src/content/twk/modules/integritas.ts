import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'integritas',
  intro: [
    'Materi integritas menguji kesesuaian antara ucapan, tindakan, dan aturan: jujur, menolak suap dan gratifikasi, menghindari konflik kepentingan, serta tetap taat aturan walaupun tidak diawasi. Hampir semua soalnya berupa kasus di lingkungan kerja ASN atau pelayanan publik.',
    'Polanya stabil. Jawaban yang benar selalu menolak penyimpangan, memakai jalur resmi, dan tidak menawar aturan karena rasa kasihan, hubungan keluarga, atau tekanan atasan. Hafalkan satu angka penting: gratifikasi yang telanjur diterima dilaporkan ke KPK paling lambat 30 hari kerja (Pasal 12C UU 31/1999 jo. UU 20/2001). Nilai dasar ASN BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif) juga bisa menjadi pegangan.',
  ],
  tricks: [
    {
      id: 'integritas:gratifikasi',
      title: 'Tolak; jika telanjur menerima, segera lapor',
      summary: 'Pemberian yang berhubungan dengan jabatan harus ditolak. Jika telanjur diterima, segera laporkan melalui UPG instansi atau langsung ke KPK; batas pelaporan ke KPK paling lambat 30 hari kerja.',
      points: [
        'Pasal 12B UU 31/1999 jo. UU 20/2001: gratifikasi kepada pegawai negeri atau penyelenggara negara dianggap suap bila berhubungan dengan jabatannya dan berlawanan dengan kewajiban atau tugasnya.',
        'Pasal 12C: ketentuan itu tidak berlaku bila penerima melaporkannya ke KPK paling lambat 30 hari kerja sejak gratifikasi diterima.',
        'Urutan jawaban terbaik: tolak dengan sopan → bila tidak sempat ditolak (dititipkan atau dikirim), segera laporkan melalui UPG instansi atau langsung ke KPK.',
        'Coret opsi "disumbangkan", "dibagikan kepada rekan", atau "disimpan dulu": tidak ada yang menggantikan kewajiban melapor.',
      ],
      formula: 'Tolak → telanjur diterima? → segera lapor (UPG/KPK) → batas ke KPK: 30 hari kerja',
      example: 'Warga memberikan amplop setelah izinnya selesai diurus. Tolak dengan sopan dan jelaskan bahwa layanan itu memang tugasmu.',
      pitfall: '"Menyumbangkan hadiah ke panti asuhan" terdengar mulia, tetapi tidak menggugurkan kewajiban melapor.',
    },
    {
      id: 'integritas:konflik-kepentingan',
      title: 'Ada hubungan keluarga? Nyatakan dan mundur',
      summary: 'Jika tugasmu menyangkut keluarga, kerabat, atau teman dekat, nyatakan konflik kepentingan itu kepada atasan atau ketua tim, lalu mundur dari proses penilaian atau pengambilan keputusan.',
      points: [
        'Tanda konflik kepentingan: kamu menilai, memilih, atau memutus sesuatu yang melibatkan pihak yang punya hubungan pribadi denganmu.',
        'Jawaban benar: terbuka kepada atasan atau panitia, lalu menyerahkan penilaian kepada pihak lain sesuai prosedur.',
        'Coret "tetap menilai secara objektif": konflik kepentingan menyangkut kepercayaan publik, bukan hanya niat pribadi.',
        'Coret juga opsi membocorkan informasi, menilai lebih keras agar tidak dicurigai, atau memaksa kerabat mundur dari seleksi yang terbuka untuk umum.',
      ],
      example: 'Adikmu mendaftar dalam seleksi yang kamu nilai. Laporkan hubungan itu dan minta diganti oleh penilai lain.',
      pitfall: '"Saya yakin bisa objektif" tetap salah, karena orang lain tidak bisa memastikan objektivitas itu.',
    },
    {
      id: 'integritas:jujur-tanpa-diawasi',
      title: 'Jujur walau tak ada yang melihat',
      summary: 'Integritas justru diuji saat tidak ada pengawasan. Jawaban yang benar tetap jujur dan taat aturan, meskipun kecurangan tidak akan ketahuan.',
      points: [
        'Kata pemicu di soal: "tidak ada yang tahu", "atasan sedang dinas luar", "sistem sedang gangguan", "semua rekan juga melakukannya".',
        'Jawaban benar memperlakukan situasi itu sama seperti saat diawasi: bekerja sesuai aturan dan melaporkan apa adanya.',
        'Kesalahan sendiri diakui dan diperbaiki, bukan ditutupi.',
        'Pegang nilai Akuntabel dalam BerAKHLAK: setiap tindakanmu harus bisa dipertanggungjawabkan.',
      ],
      example: 'Honor yang salah transfer ke rekeningmu dilaporkan dan dikembalikan sesuai prosedur, walaupun tidak ada yang menyadarinya.',
      pitfall: '"Semua orang juga begitu" bukan alasan; kebiasaan yang salah tetap salah.',
    },
    {
      id: 'integritas:tegur-lalu-lapor',
      title: 'Tegur dulu, lapor bila berlanjut',
      summary: 'Saat rekan kerja melanggar, ingatkan langsung secara santun. Jika pelanggaran berlanjut atau tergolong berat, laporkan lewat jalur resmi.',
      points: [
        'Langkah 1: tegur secara pribadi, lalu jelaskan aturan dan risikonya.',
        'Langkah 2: jika pelanggaran berulang atau merugikan negara, laporkan kepada atasan atau saluran pengaduan resmi instansi.',
        'Pelanggaran berat, seperti korupsi, tidak cukup hanya ditegur; jawabannya melapor.',
        'Coret opsi ikut-ikutan demi solidaritas, pura-pura tidak tahu, atau mempermalukan rekan di depan umum dan media sosial.',
      ],
      formula: 'Ringan dan baru sekali → tegur · berulang atau berat → lapor resmi',
      pitfall: 'Menyebarkan bukti di grup kantor atau media sosial terasa tegas, tetapi bukan jalur resmi.',
    },
    {
      id: 'integritas:aturan-tidak-ditawar',
      title: 'Aturan tidak bisa ditawar',
      summary: 'Rasa kasihan, hubungan kekeluargaan, atau tekanan atasan tidak boleh melonggarkan aturan. Bantu orang lewat jalan yang sah.',
      points: [
        'Kenali bujukan di soal: "kasihan", "masih saudara", "sudah biasa", "perintah atasan", "sekali ini saja".',
        'Jawaban benar tetap menjalankan aturan sambil menjelaskan alasannya dan menawarkan solusi resmi, misalnya membantu melengkapi syarat.',
        'Perintah atasan yang melanggar aturan ditolak dengan santun dan, bila perlu, dilaporkan lewat jalur resmi.',
        'Nilai Loyal dalam BerAKHLAK tidak berarti menuruti atasan yang melanggar aturan.',
      ],
      example: 'Pemohon lansia belum melengkapi syarat. Jangan meloloskan berkasnya, tetapi jelaskan syarat yang kurang dan bantu cara melengkapinya.',
      pitfall: 'Opsi "meloloskan demi kemanusiaan" terlihat baik hati, tetapi melanggar aturan dan tidak adil bagi pemohon lain.',
    },
  ],
  examples: [
    {
      id: 'integritas-contoh-1',
      title: 'Parsel yang dititipkan ke rumah',
      question: {
        kind: 'mcq',
        stem: 'Anda bertugas di loket perizinan. Sehari setelah izin usaha seorang pemohon terbit, pemohon itu datang ke rumah Anda saat Anda tidak ada dan menitipkan parsel berisi barang elektronik kepada keluarga Anda sebagai ucapan terima kasih. Tindakan Anda yang paling tepat adalah …',
        options: [
          'Menyimpan parsel itu karena diberikan setelah izin terbit, bukan sebelum layanan diberikan.',
          'Segera melaporkan penerimaan parsel itu melalui UPG instansi atau langsung ke KPK.',
          'Menyumbangkan parsel ke panti asuhan agar manfaatnya dirasakan orang yang lebih membutuhkan.',
          'Membiarkan keluarga memakai isi parsel karena Anda sendiri tidak pernah memintanya.',
          'Mengunggah foto parsel ke media sosial agar pemohon itu malu dan tidak mengulanginya.',
        ],
        answer: 1,
      },
      steps: [
        {
          text: 'Yang diuji adalah integritas terhadap pemberian. Parsel itu diberikan karena layanan perizinan, jadi berhubungan dengan jabatan penerimanya.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Coret D karena pasif (membiarkan) dan E karena ekstrem (mempermalukan pemberi di media sosial).',
          trickId: 'twk-strategi:coret-pasif-ekstrem',
          eliminate: [3, 4],
        },
        {
          text: 'A keliru: pemberian sesudah layanan tetap berhubungan dengan jabatan (Pasal 12B). C terdengar mulia, tetapi menyumbangkan bukan cara yang diatur; yang diwajibkan adalah melapor.',
          trickId: 'integritas:gratifikasi',
          eliminate: [0, 2],
        },
        {
          text: 'Parsel tidak sempat ditolak karena dititipkan, maka langkah yang sah adalah segera melapor melalui UPG atau langsung ke KPK; batas pelaporan ke KPK paling lambat 30 hari kerja (Pasal 12C). Jawabannya B.',
          trickId: 'twk-strategi:paling-konstitusional',
          answer: 1,
        },
      ],
      takeaway: 'Gratifikasi: tolak; jika telanjur diterima, segera laporkan, jangan disumbangkan. Batas pelaporan ke KPK 30 hari kerja.',
    },
    {
      id: 'integritas-contoh-2',
      title: 'Perusahaan sepupu ikut lelang',
      question: {
        kind: 'mcq',
        stem: 'Anda ditunjuk menjadi anggota tim penilai lelang pengadaan komputer di kantor. Saat membuka dokumen penawaran, Anda mengetahui salah satu peserta lelang adalah perusahaan milik sepupu Anda. Sikap Anda yang paling tepat adalah …',
        options: [
          'Tetap menilai seperti biasa karena Anda yakin mampu bersikap objektif terhadap semua peserta.',
          'Memberi tahu sepupu Anda kriteria penilaian yang paling menentukan agar penawarannya lebih baik.',
          'Meminta sepupu Anda menarik diri dari lelang agar tim penilai tidak dicurigai.',
          'Menilai perusahaan sepupu Anda lebih ketat daripada peserta lain supaya tidak dituduh berpihak.',
          'Menyampaikan hubungan keluarga itu kepada ketua tim dan meminta diganti sebagai penilai.',
        ],
        answer: 4,
      },
      steps: [
        {
          text: 'Tugas menilai bersinggungan dengan kepentingan keluarga. Yang diuji adalah sikap terhadap konflik kepentingan.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Coret B karena membocorkan informasi lelang dan D karena sengaja menilai secara tidak adil. Keduanya tetap membiarkan hubungan keluarga memengaruhi penilaian.',
          trickId: 'integritas:konflik-kepentingan',
          eliminate: [1, 3],
        },
        {
          text: 'A terdengar profesional, tetapi keyakinan pribadi tidak menghapus konflik kepentingan. C membuat sepupu kehilangan kesempatan ikut lelang, padahal masalahnya ada pada posisi penilai. Opsi yang "lumayan" tetap bernilai 0.',
          trickId: 'twk-strategi:bukan-logika-tkp',
          eliminate: [0, 2],
        },
        {
          text: 'E menyelesaikan akar masalah: terbuka kepada ketua tim dan mundur dari penilaian sehingga lelang tetap adil. Jawabannya E.',
          trickId: 'integritas:konflik-kepentingan',
          answer: 4,
        },
      ],
      takeaway: 'Konflik kepentingan tidak diatasi dengan niat baik, tetapi dengan keterbukaan dan mundur dari proses.',
    },
    {
      id: 'integritas-contoh-3',
      title: 'Rekan yang terus mengisi daftar hadir orang lain',
      question: {
        kind: 'mcq',
        stem: 'Rekan satu tim Anda beberapa kali mengisi daftar hadir untuk pegawai lain yang datang terlambat. Anda sudah pernah mengingatkannya secara pribadi, tetapi kebiasaan itu terus berlanjut. Tindakan Anda yang paling tepat adalah …',
        options: [
          'Ikut membantu mengisi daftar hadir agar hubungan dalam tim tetap harmonis.',
          'Membiarkannya karena Anda sudah menjalankan kewajiban untuk mengingatkan.',
          'Menyebarkan foto daftar hadir itu di grup kantor agar semua pegawai mengetahuinya.',
          'Melaporkan kebiasaan itu beserta buktinya kepada atasan atau saluran pengaduan resmi.',
          'Mengingatkannya sekali lagi sambil berjanji tidak akan melapor asalkan ia segera menghentikan kebiasaan itu.',
        ],
        answer: 3,
      },
      steps: [
        {
          text: 'Kata kuncinya "sudah pernah mengingatkan" dan "terus berlanjut". Tahap menegur sudah lewat; yang diuji adalah langkah berikutnya.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Coret A (ikut melanggar demi solidaritas), B (pasif), dan C (mempermalukan rekan di grup, bukan jalur resmi).',
          trickId: 'twk-strategi:coret-pasif-ekstrem',
          eliminate: [0, 1, 2],
        },
        {
          text: 'E terdengar santun, tetapi mengulang teguran yang sudah gagal dan menawar aturan dengan janji tidak melapor. Coret.',
          trickId: 'integritas:aturan-tidak-ditawar',
          eliminate: [4],
        },
        {
          text: 'Teguran sudah diberikan dan pelanggaran berulang, maka langkah berikutnya adalah melapor lewat jalur resmi. Jawabannya D.',
          trickId: 'integritas:tegur-lalu-lapor',
          answer: 3,
        },
      ],
      takeaway: 'Tegur secara pribadi lebih dulu; jika pelanggaran berlanjut, laporkan lewat jalur resmi, jangan ditawar dan jangan disebarkan di grup.',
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
