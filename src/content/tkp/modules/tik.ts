import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'tik',
  intro: [
    'Menurut Kepmen PANRB Nomor 321 Tahun 2024, aspek teknologi informasi dan komunikasi (TIK) mengukur kemampuan memanfaatkan teknologi informasi secara efektif untuk meningkatkan kinerja. Dalam praktiknya, soal TIK juga menguji cara kamu menjaga keamanan data dan akun, serta bersikap bijak di media sosial.',
    'Skornya tetap 1–5 per opsi dan soal kosong bernilai 0. Opsi bernilai tinggi antusias mempelajari sistem baru, memakai teknologi untuk mempercepat dan merapikan layanan, menjaga kerahasiaan data, serta menyaring informasi sebelum membagikannya. Opsi bernilai rendah bertahan pada cara lama, menghindari teknologi, membagikan kata sandi, atau ikut menyebarkan informasi yang belum jelas kebenarannya.',
    'Pola pikir intinya: teknologi adalah alat untuk melayani lebih baik, dan setiap data warga adalah amanah. Pelajari, manfaatkan, lalu bagikan pengetahuanmu kepada tim tanpa mengorbankan keamanan informasi.',
  ],
  tricks: [
    {
      id: 'tik:belajar-teknologi',
      title: 'Antusias belajar teknologi baru',
      summary: 'Ketika instansi menerapkan sistem atau aplikasi baru, opsi bernilai tinggi segera mempelajarinya secara aktif, bukan bertahan pada cara lama.',
      points: [
        'Pelajari panduan resmi, ikuti pelatihan, dan bertanya kepada rekan atau admin yang sudah paham.',
        'Langsung mencobanya pada pekerjaan nyata agar cepat terbiasa.',
        'Bagikan pengetahuanmu kepada rekan yang masih kesulitan.',
      ],
      example: 'Daftar hadir berubah menjadi aplikasi daring: mempelajari aplikasinya dan membantu rekan yang kesulitan bernilai lebih tinggi daripada tetap mengisi daftar hadir kertas.',
      pitfall: '"Menunggu pelatihan resmi" terdengar wajar, tetapi menunda penguasaan sistem sehingga biasanya hanya bernilai 3.',
    },
    {
      id: 'tik:keamanan-data',
      title: 'Jaga keamanan data dan akun',
      summary: 'Data warga dan akun kerja adalah amanah: jangan bagikan kata sandi, kirim data hanya lewat kanal resmi, dan laporkan bila terjadi kebocoran.',
      points: [
        'Kata sandi bersifat pribadi; jangan dipinjamkan, bahkan kepada rekan dekat.',
        'Kirim data pribadi warga hanya lewat kanal resmi instansi, bukan grup percakapan umum atau surel pribadi.',
        'Bila terjadi atau dicurigai kebocoran, amankan lebih dulu, lalu laporkan kepada pengelola TI atau atasan.',
      ],
      example: 'Rekan ingin meminjam kata sandimu karena akunnya terkunci: menolak dengan santun dan membantunya menghubungi admin untuk membuka akunnya bernilai tinggi.',
      pitfall: 'Mengira membagikan data "hanya kepada sesama pegawai" selalu aman. Kanal yang tidak resmi tetap berisiko bocor.',
    },
    {
      id: 'tik:efisiensi-kerja',
      title: 'TIK untuk kinerja dan layanan',
      summary: 'Manfaatkan teknologi yang tersedia untuk mempercepat pekerjaan, mengurangi kesalahan, dan memudahkan warga, dengan tetap memakai sistem yang sah.',
      points: [
        'Cari pekerjaan berulang yang bisa dipercepat dengan formulir daring, lembar kerja, atau sistem instansi.',
        'Usulkan inovasi lewat jalur resmi dan pastikan sesuai dengan kebijakan keamanan instansi.',
        'Ukur hasilnya, misalnya waktu layanan atau jumlah kesalahan, lalu bagikan caranya kepada tim.',
      ],
      example: 'Rekap kehadiran manual memakan dua hari: membuat lembar kerja dengan rumus otomatis lalu membagikannya kepada tim bernilai lebih tinggi daripada lembur setiap akhir bulan.',
      pitfall: 'Memakai aplikasi pribadi yang belum disetujui instansi demi kepraktisan. Hasilnya cepat, tetapi bisa melanggar aturan keamanan data.',
    },
    {
      id: 'tik:bijak-bermedia',
      title: 'Bijak bermedia sosial',
      summary: 'Saring sebelum membagikan: cek sumber resmi, jangan ikut menyebarkan hoaks, dan luruskan dengan santun bila perlu.',
      points: [
        'Cek sumber, tanggal, dan kanal resmi instansi terkait sebelum mempercayai sebuah informasi.',
        'Jangan meneruskan pesan yang belum jelas kebenarannya, walaupun niatnya mengingatkan.',
        'Luruskan dengan informasi resmi secara santun, lalu laporkan konten berbahaya lewat fitur pelaporan platform.',
        'Sebagai ASN, jaga etika unggahan dan jangan membocorkan informasi internal.',
      ],
      example: 'Pesan berantai tentang kebijakan baru beredar: mengecek situs resmi lalu membagikan klarifikasinya bernilai tinggi; meneruskannya "untuk berjaga-jaga" bernilai rendah.',
      pitfall: 'Mengira diam sudah cukup ketika hoaks menyesatkan warga di grup. Bila kamu menguasai informasinya, meluruskan dengan santun bernilai lebih tinggi.',
    },
  ],
  examples: [
    {
      id: 'tik-contoh-1',
      title: 'Aplikasi persuratan baru, pelatihan masih sebulan lagi',
      question: {
        kind: 'tkp',
        stem: 'Anda pelaksana di dinas pendidikan. Mulai bulan ini, seluruh surat dinas wajib diproses melalui aplikasi persuratan elektronik, tetapi Anda belum menguasainya, sementara pelatihan resmi baru diadakan bulan depan. Hari ini ada beberapa surat yang harus segera diproses. Apa yang Anda lakukan?',
        options: [
          'Mempelajari panduan aplikasi dan bertanya kepada rekan yang sudah paham, memproses surat hari ini, lalu membagikan catatan langkahnya kepada tim.',
          'Meminta rekan yang sudah mahir untuk memproses semua surat Anda sampai pelatihan resmi selesai.',
          'Mempelajari panduan aplikasi dan bertanya kepada rekan yang sudah paham sampai surat hari ini selesai diproses.',
          'Menunda surat yang tidak terlalu mendesak sampai pelatihan resmi bulan depan, sedangkan surat yang benar-benar penting diproses dengan meminta bantuan rekan.',
          'Memproses surat secara manual seperti biasa karena cara itu lebih Anda kuasai.',
        ],
        scores: [5, 2, 4, 3, 1],
        optionNotes: [
          'Belajar mandiri, tugas selesai hari ini, dan pengetahuannya dibagikan kepada tim.',
          'Membebankan tugas kepada rekan demi kenyamanan sendiri.',
          'Belajar aktif dan tugas selesai, tetapi manfaatnya berhenti pada diri sendiri.',
          'Menunda sebagian pekerjaan dan bergantung pada pelatihan.',
          'Bertahan pada cara lama dan melanggar ketentuan yang sudah berlaku.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: sistem baru sudah wajib, kamu belum mahir, dan pelatihan masih sebulan lagi. Soal ini menguji kesediaan mempelajari teknologi secara mandiri.',
          trickId: 'tik:belajar-teknologi',
        },
        {
          text: 'Coret E (skor 1) karena bertahan pada cara manual yang sudah tidak berlaku, dan B (skor 2) karena membebankan semua surat kepada rekan demi kenyamanan sendiri.',
          trickId: 'tkp-pola-5-poin:sesuai-aturan',
          eliminate: [4, 1],
        },
        {
          text: 'D terdengar hati-hati, tetapi sebagian surat ditunda sampai pelatihan. Itu ciri skor 3: menunda.',
          trickId: 'tkp-pola-5-poin:proaktif',
          eliminate: [3],
        },
        {
          text: 'A dan C sama-sama belajar aktif dan menyelesaikan surat hari ini. A menambahkan catatan langkah yang dibagikan kepada tim sehingga rekan lain ikut terbantu. A bernilai 5, C bernilai 4.',
          trickId: 'tik:efisiensi-kerja',
          eliminate: [2],
          revealScores: true,
        },
      ],
      takeaway: 'Jangan menunggu pelatihan untuk mulai belajar; kuasai sistemnya sambil bekerja, lalu bagikan caranya.',
    },
    {
      id: 'tik-contoh-2',
      title: 'Data warga diminta lewat grup percakapan',
      question: {
        kind: 'tkp',
        stem: 'Anda operator data di dinas kependudukan. Satu jam sebelum rapat, rekan dari bidang lain yang berhak memakai data meminta Anda mengirim daftar warga lengkap dengan NIK melalui grup percakapan kantor yang beranggotakan puluhan orang supaya cepat. Instansi menyediakan kanal berbagi berkas resmi. Tindakan Anda ...',
        options: [
          'Menolak permintaan itu dengan tegas karena data kependudukan bersifat rahasia, tanpa menawarkan cara pengiriman lain.',
          'Mengirim berkas melalui kanal resmi instansi dengan akses yang dibatasi untuk rekan tersebut.',
          'Mengirim berkas itu ke nomor pribadi rekan tersebut agar tidak terbaca anggota grup lainnya.',
          'Mengirim berkas melalui kanal resmi instansi dengan akses terbatas untuk rekan tersebut, lalu mengingatkannya agar data tidak diteruskan.',
          'Mengirim berkas itu langsung ke grup karena semua anggotanya adalah pegawai instansi sendiri.',
        ],
        scores: [2, 4, 3, 5, 1],
        optionNotes: [
          'Melindungi data, tetapi kaku dan tidak membantu kebutuhan kerja rekan.',
          'Aman dan membantu, tetapi tanpa pengingat agar data tidak diteruskan.',
          'Mengurangi risiko, tetapi tetap memakai kanal tidak resmi.',
          'Kebutuhan rekan terpenuhi, data terlindungi, dan ada pengingat sebagai tindak lanjut.',
          'Membuka data pribadi warga kepada puluhan orang yang tidak berkepentingan.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: rekan butuh data dengan cepat, tetapi data itu berisi NIK warga dan kanal yang diminta tidak aman. Prinsipnya: data pribadi hanya dikirim lewat kanal resmi kepada yang berkepentingan.',
          trickId: 'tik:keamanan-data',
        },
        {
          text: 'Coret E (skor 1) karena membuka data warga kepada puluhan orang, dan A (skor 2) karena menolak secara kaku padahal rekan berhak atas data itu dan kanal resmi tersedia.',
          trickId: 'tkp-pola-5-poin:sesuai-aturan',
          eliminate: [4, 0],
        },
        {
          text: 'C lebih aman daripada grup, tetapi tetap memakai kanal tidak resmi sehingga data tersimpan di ponsel pribadi (skor 3).',
          trickId: 'tik:keamanan-data',
          eliminate: [2],
        },
        {
          text: 'B dan D sama-sama memakai kanal resmi dengan akses terbatas. D menambahkan pengingat agar data tidak diteruskan, yaitu tindak lanjut untuk menjaga keamanannya. D bernilai 5, B bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [1],
          revealScores: true,
        },
      ],
      takeaway: 'Cepat boleh, bocor jangan: data warga dikirim lewat kanal resmi kepada yang berkepentingan saja.',
    },
    {
      id: 'tik-contoh-3',
      title: 'Tautan bantuan palsu di grup warga',
      question: {
        kind: 'tkp',
        stem: 'Anda pegawai kantor pos yang ikut melayani penyaluran bantuan sosial. Di grup percakapan warga tempat Anda tinggal, beredar pesan berantai berisi tautan "pendaftaran pencairan bantuan" atas nama kantor pos yang meminta nomor rekening dan kode OTP. Banyak warga mulai bertanya apakah pesan itu benar. Sikap Anda ...',
        options: [
          'Mengabaikan pertanyaan warga karena urusan grup tempat tinggal tidak berkaitan dengan pekerjaan Anda.',
          'Menjelaskan di grup bahwa pesan itu tidak resmi dan meminta warga tidak membuka tautan atau memberikan data apa pun.',
          'Memastikan lewat kanal resmi kantor pos, meluruskan di grup dengan informasi resminya, lalu melaporkan tautan itu melalui fitur pelaporan.',
          'Membalas singkat agar warga berhati-hati terhadap tautan mencurigakan, tanpa menyebut apakah pesan itu benar atau tidak, karena Anda belum mengecek informasinya secara resmi ke kantor.',
          'Meneruskan pesan itu ke grup kantor agar rekan-rekan yang memastikan kebenarannya.',
        ],
        scores: [1, 4, 5, 3, 2],
        optionNotes: [
          'Mengabaikan warga yang terancam penipuan padahal Anda bisa meluruskannya.',
          'Cepat meluruskan dan melindungi warga, tetapi tanpa rujukan resmi dan tanpa pelaporan.',
          'Terverifikasi, meluruskan dengan sumber resmi, dan ditindaklanjuti dengan pelaporan.',
          'Imbauan umum yang belum menjawab kebingungan warga.',
          'Ikut menyebarkan pesan yang belum jelas dan melempar tugas memastikan kepada rekan.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: pesan itu mencatut instansi tempatmu bekerja dan warga hampir tertipu. Kamu punya akses ke informasi resmi, jadi diam bukan pilihan yang baik.',
          trickId: 'tik:bijak-bermedia',
        },
        {
          text: 'Coret A (skor 1) karena mengabaikan warga, dan E (skor 2) karena meneruskan pesan sehingga ikut menyebarkannya sekaligus melempar tugas memastikan kepada rekan.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [0, 4],
        },
        {
          text: 'D paling panjang, tetapi hanya berisi imbauan umum. Warga tetap tidak tahu apakah pesan itu palsu (skor 3).',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [3],
        },
        {
          text: 'B dan C sama-sama meluruskan. C memastikan dulu lewat kanal resmi, menyertakan informasi resminya, dan melaporkan tautan itu agar tidak menjerat orang lain. C bernilai 5, B bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [1],
          revealScores: true,
        },
      ],
      takeaway: 'Saring dulu, luruskan dengan sumber resmi, lalu laporkan; jangan diam dan jangan ikut meneruskan.',
    },
  ],
  videos: [
    { title: 'Soal HOTS TKP aspek teknologi informasi dan komunikasi', channel: 'Sang Tutor', url: 'https://www.youtube.com/watch?v=AhDsQ2dUSMs' },
  ],
}

export default mod
