import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'pelayanan-publik',
  intro: [
    'Menurut Kepmen PANRB Nomor 321 Tahun 2024, aspek pelayanan publik menilai kemampuan menampilkan sikap ramah dalam bekerja secara efektif agar kebutuhan dan kepuasan orang lain terpenuhi, sesuai tugas dan wewenang. Soalnya biasanya menempatkan kamu sebagai petugas loket, perawat, guru, atau staf yang berhadapan langsung dengan warga.',
    'Seperti aspek TKP lainnya, setiap opsi bernilai 1–5 dan soal kosong bernilai 0. Opsi bernilai 5 hampir selalu memenuhi kebutuhan warga tanpa melanggar prosedur, disampaikan dengan ramah, dan diikuti tindak lanjut. Sebaliknya, menolak tanpa solusi, melempar warga ke loket lain, atau membeda-bedakan layanan menurunkan skor.',
    'Pola pikir intinya: warga datang membawa masalah, dan tugasmu memastikan ia pulang membawa jalan keluar yang sah. Aturan tidak dilanggar, tetapi juga tidak dipakai sebagai tameng untuk berhenti membantu.',
  ],
  tricks: [
    {
      id: 'pelayanan-publik:tetap-layani',
      title: 'Tetap layani, cari jalan yang sah',
      summary: 'Kendala seperti syarat kurang, sistem gangguan, atau jam layanan hampir habis tidak menghentikan pelayanan; opsi bernilai 5 tetap melayani sesuai prosedur sambil mencarikan solusi yang sah.',
      points: [
        'Tolak caranya yang melanggar, bukan orangnya: jelaskan syarat yang kurang, lalu bantu cara melengkapinya.',
        'Manfaatkan jalur resmi yang tersedia, seperti prosedur cadangan, layanan daring, atau dokumen pengganti bila memang diatur.',
        'Opsi "meloloskan karena kasihan" melanggar aturan, sedangkan opsi "menolak dan menyuruh datang lagi" terlalu kaku.',
      ],
      example: 'Warga lupa membawa satu dokumen: memeriksa berkas lainnya, menjelaskan yang kurang, dan menawarkan cara melengkapinya bernilai tinggi; menyuruhnya kembali besok bernilai 3; meloloskan berkasnya bernilai rendah.',
      pitfall: 'Menganggap opsi yang paling taat aturan pasti bernilai 5. Taat aturan tanpa solusi biasanya hanya bernilai 2–3.',
    },
    {
      id: 'pelayanan-publik:ramah-solutif',
      title: 'Ramah dan solutif, bukan melempar',
      summary: 'Pelayan publik menyambut, mendengarkan, dan memberi solusi, tidak melempar warga ke loket atau orang lain tanpa kepastian.',
      points: [
        'Dengarkan kebutuhan warga sampai jelas, lalu jelaskan solusinya dengan bahasa yang mudah dipahami.',
        'Bila memang harus ke unit lain, antar atau hubungkan langsung, jangan sekadar menunjuk arah.',
        'Hadapi warga yang marah dengan tenang; emosi warga bukan alasan untuk menolak atau membalas.',
      ],
      example: '"Itu bukan bagian saya, silakan ke loket sebelah" bernilai rendah; mengantar warga ke loket yang tepat dan memastikan ia dilayani bernilai tinggi.',
      pitfall: 'Ramah saja belum cukup. Senyum dan permintaan maaf tanpa solusi biasanya hanya bernilai 3.',
    },
    {
      id: 'pelayanan-publik:adil-tanpa-diskriminasi',
      title: 'Adil tanpa membeda-bedakan',
      summary: 'Semua warga dilayani dengan standar yang sama, apa pun status, kedekatan, atau penampilannya.',
      points: [
        'Antrean berlaku untuk semua, termasuk kenalan, keluarga, dan pejabat.',
        'UU Nomor 25 Tahun 2009 tentang Pelayanan Publik memuat asas persamaan perlakuan sekaligus perlakuan khusus bagi kelompok rentan, seperti lansia, penyandang disabilitas, dan ibu hamil.',
        'Tolak permintaan untuk didahulukan dengan santun, lalu tawarkan alternatif yang tetap adil.',
      ],
      example: 'Kerabat meminta didahulukan: menolak dengan santun sambil menawarkan alternatif yang adil bernilai tinggi; mendahulukannya diam-diam bernilai 1.',
      pitfall: 'Mengira mendahulukan lansia atau penyandang disabilitas itu diskriminasi. Layanan prioritas bagi kelompok rentan justru bagian dari pelayanan yang adil.',
    },
    {
      id: 'pelayanan-publik:keluhan-jadi-perbaikan',
      title: 'Keluhan jadi bahan perbaikan',
      summary: 'Keluhan diterima dengan terbuka, ditangani, lalu dipakai untuk memperbaiki layanan agar masalah yang sama tidak terulang.',
      points: [
        'Dengarkan tanpa defensif, minta maaf atas ketidaknyamanan, lalu selesaikan masalah warga tersebut.',
        'Catat pola keluhan dan usulkan perbaikan lewat jalur yang ada, seperti rapat evaluasi atau pengelola pengaduan.',
        'Kritik di media sosial dijawab dengan klarifikasi yang sopan dan berbasis data, bukan dibalas atau dihapus.',
      ],
      example: 'Banyak warga salah mengisi formulir yang sama: membetulkannya satu per satu bernilai 3; membetulkan sambil mengusulkan contoh pengisian di meja layanan bernilai 5.',
      pitfall: 'Membela diri atau mencari pihak yang salah saat menerima keluhan. Fokuslah pada solusi dan perbaikan.',
    },
  ],
  examples: [
    {
      id: 'pelayanan-publik-contoh-1',
      title: 'Layanan wajib daring, warga lansia kesulitan',
      question: {
        kind: 'tkp',
        stem: 'Anda petugas layanan di kantor kelurahan. Seorang warga lansia datang untuk mengurus surat pengantar, padahal sejak bulan lalu permohonan itu wajib diajukan melalui aplikasi daring. Ia tidak memahami aplikasinya dan ponselnya tidak mendukung. Apa yang Anda lakukan?',
        options: [
          'Membantunya mengajukan permohonan melalui perangkat layanan di kantor saat itu juga.',
          'Menolak permohonannya dengan sopan karena layanan tatap muka sudah tidak berlaku sesuai aturan baru.',
          'Membantunya mengajukan permohonan lewat perangkat di kantor sambil menjelaskan langkahnya, lalu memberi tahu kapan surat bisa diambil.',
          'Mengarahkannya ke jasa pengetikan di dekat kantor yang biasa membantu warga mengisi permohonan daring.',
          'Memberikan panduan tertulis cara memakai aplikasi agar ia mencoba lagi di rumah dengan bantuan keluarga.',
        ],
        scores: [4, 1, 5, 2, 3],
        optionNotes: [
          'Kebutuhan terpenuhi, tetapi warga tidak dibekali penjelasan dan kepastian waktu.',
          'Kaku dan bukan solusi; aturan dipakai sebagai alasan untuk berhenti membantu.',
          'Tetap lewat jalur daring, ramah, mendidik, dan ada kepastian tindak lanjut.',
          'Melempar warga ke pihak luar, bahkan bisa menambah biaya baginya.',
          'Membantu sebagian, tetapi warga pulang tanpa permohonan yang terkirim.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: aturan mewajibkan pengajuan daring, tetapi warga lansia ini tidak mampu melakukannya sendiri. Opsi terbaik tetap memakai jalur daring yang sah sambil memastikan ia terlayani.',
          trickId: 'pelayanan-publik:tetap-layani',
        },
        {
          text: 'Coret B dan D. B menolak dengan dalih aturan sehingga warga tidak mendapat solusi apa pun (skor 1). D melempar warga ke jasa pengetikan di luar kantor (skor 2).',
          trickId: 'pelayanan-publik:ramah-solutif',
          eliminate: [1, 3],
        },
        {
          text: 'E terdengar membantu, tetapi warga tetap pulang tanpa permohonan yang terkirim. Masalahnya ditunda, bukan diselesaikan (skor 3).',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [4],
        },
        {
          text: 'A dan C sama-sama mengajukan permohonan saat itu juga. C menambahkan penjelasan langkah dan kepastian kapan surat bisa diambil, yaitu unsur tindak lanjut. C bernilai 5, A bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [0],
          revealScores: true,
        },
      ],
      takeaway: 'Aturan baru tidak boleh membuat warga pulang dengan tangan kosong; bantu ia lewat jalur yang sah.',
    },
    {
      id: 'pelayanan-publik-contoh-2',
      title: 'Kenalan meminta didahulukan',
      question: {
        kind: 'tkp',
        stem: 'Anda staf pelayanan di kantor desa. Saat antrean sedang panjang, seorang kepala dusun yang Anda kenal baik meminta berkas keponakannya diproses lebih dulu karena ia harus segera menghadiri acara. Warga lain dapat mendengar permintaan itu. Sikap Anda ...',
        options: [
          'Menjelaskan dengan santun bahwa antrean berlaku bagi semua warga, lalu menawarkan agar berkasnya didaftarkan sesuai urutan dan ia dikabari begitu selesai.',
          'Menyarankannya datang lagi esok pagi karena antrean biasanya lebih sepi, sehingga berkas keponakannya bisa diproses lebih cepat tanpa harus menunggu selama hari ini.',
          'Menjelaskan dengan santun bahwa antrean berlaku bagi semua warga dan memintanya mengambil nomor antrean.',
          'Mendahulukan berkasnya diam-diam di sela pelayanan agar tidak terlihat warga lain.',
          'Menyerahkan keputusan kepada kepala desa karena yang meminta adalah perangkat desa sendiri.',
        ],
        scores: [5, 3, 4, 1, 2],
        optionNotes: [
          'Adil, santun, dan solutif: urutan tetap dihormati dan ada kabar tindak lanjut.',
          'Tidak melanggar antrean, tetapi hanya menunda tanpa memberi solusi hari ini.',
          'Adil dan santun, tetapi tidak menawarkan jalan keluar atas kendala waktunya.',
          'Diskriminatif dan tidak transparan; merugikan warga yang sudah antre.',
          'Melempar keputusan yang aturannya sudah jelas kepada atasan.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: rasa sungkan kepada kenalan yang berpengaruh versus keadilan bagi warga yang sudah antre. Prinsip yang menentukan adalah layanan tanpa membeda-bedakan.',
          trickId: 'pelayanan-publik:adil-tanpa-diskriminasi',
        },
        {
          text: 'Coret D (skor 1) karena mendahulukan kenalan secara "diam-diam", dan E (skor 2) karena "menyerahkan" keputusan yang aturannya sudah jelas kepada kepala desa.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [3, 4],
        },
        {
          text: 'B tidak melanggar antrean, tetapi hanya memindahkan masalah ke esok hari (skor 3). Tersisa A dan C yang sama-sama adil dan santun.',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [1],
        },
        {
          text: 'C berhenti pada penolakan yang sopan. A menambahkan jalan keluar yang tetap adil: berkas didaftarkan sesuai urutan dan ia dikabari saat selesai. A bernilai 5, C bernilai 4.',
          trickId: 'pelayanan-publik:ramah-solutif',
          eliminate: [2],
          revealScores: true,
        },
      ],
      takeaway: 'Tolak permintaan istimewa dengan santun, tetapi tetap tawarkan jalan keluar yang adil bagi semua.',
    },
    {
      id: 'pelayanan-publik-contoh-3',
      title: 'Keluhan berulang tentang papan petunjuk',
      question: {
        kind: 'tkp',
        stem: 'Anda petugas informasi di sebuah RSUD. Dalam sepekan terakhir, banyak pasien mengeluh tersesat karena papan petunjuk menuju poliklinik membingungkan, sehingga sebagian terlambat saat dipanggil. Tindakan Anda ...',
        options: [
          'Menganggap keluhan itu wajar karena gedung rumah sakit memang luas dan pasien lama-kelamaan akan terbiasa.',
          'Mengantar setiap pasien yang kebingungan dan menjelaskan arah dengan sabar setiap kali ada yang bertanya.',
          'Mengusulkan perbaikan papan petunjuk kepada bagian terkait berdasarkan keluhan pasien.',
          'Menyarankan pasien bertanya kepada petugas keamanan yang berjaga karena mereka lebih hafal letak setiap ruangan.',
          'Mengantar pasien yang kebingungan, mencatat titik yang sering membingungkan, lalu mengusulkan perbaikan papan petunjuk kepada bagian terkait.',
        ],
        scores: [1, 3, 4, 2, 5],
        optionNotes: [
          'Mengabaikan keluhan; masalah dibiarkan dan pasien terus dirugikan.',
          'Ramah dan membantu, tetapi hanya mengatasi gejala; penyebabnya tidak disentuh.',
          'Menyentuh akar masalah, tetapi pasien yang kebingungan saat ini belum dibantu.',
          'Melempar tugas pemberian informasi kepada petugas lain.',
          'Membantu pasien saat ini sekaligus memperbaiki penyebabnya lewat jalur yang tepat.',
        ],
      },
      steps: [
        {
          text: 'Kata kuncinya "banyak pasien" dan "sepekan terakhir". Ini keluhan yang berulang, jadi opsi terbaik harus menyentuh penyebabnya, bukan hanya menangani kasus per kasus.',
          trickId: 'pelayanan-publik:keluhan-jadi-perbaikan',
        },
        {
          text: 'Coret A (skor 1) karena menganggap keluhan wajar sama dengan membiarkan masalah, dan D (skor 2) karena melempar tugas informasi kepada petugas keamanan.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [0, 3],
        },
        {
          text: 'B ramah dan sabar, tetapi besok pasien lain akan tersesat di tempat yang sama. Hanya gejalanya yang diatasi (skor 3).',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [1],
        },
        {
          text: 'C memperbaiki penyebab, tetapi pasien yang sedang kebingungan belum dibantu. E melakukan keduanya dan mendasarkan usulannya pada catatan lapangan. E bernilai 5, C bernilai 4.',
          trickId: 'tkp-pola-5-poin:semua-pihak',
          eliminate: [2],
          revealScores: true,
        },
      ],
      takeaway: 'Keluhan yang berulang adalah sinyal untuk memperbaiki sistem, bukan sekadar melayani satu per satu.',
    },
  ],
  videos: [
    { title: 'Pembahasan soal TKP CPNS 2024 aspek pelayanan publik', channel: 'Privat Al Faiz', url: 'https://www.youtube.com/watch?v=bPA7eh-q6Ww' },
  ],
}

export default mod
