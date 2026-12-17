import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'bahasa-negara',
  intro: [
    'Materi bahasa negara menguji kedudukan bahasa Indonesia dan kemampuan berbahasa Indonesia yang baik dan benar: kalimat efektif, ide pokok paragraf, kata baku, serta ejaan sesuai EYD Edisi V yang berlaku sejak 2022. Rujukan kata baku adalah KBBI.',
    'Berbeda dengan materi TWK lain, soal bahasa jarang menguji sikap; jawabannya ditentukan oleh kaidah. Karena kaidahnya pasti, bagian ini bisa menjadi sumber nilai yang aman. Kuasai pola cepatnya: cari pemborosan kata, subjek yang didahului kata depan, pasangan kata baku yang sering muncul, aturan huruf kapital dan penulisan "di", serta letak ide pokok.',
  ],
  tricks: [
    {
      id: 'bahasa-negara:kedudukan-bahasa',
      title: 'Bahasa persatuan dan bahasa negara',
      summary: 'Bahasa Indonesia berkedudukan sebagai bahasa persatuan sejak Sumpah Pemuda 1928 dan sebagai bahasa negara menurut Pasal 36 UUD 1945.',
      points: [
        'Bahasa persatuan: ikrar ketiga Sumpah Pemuda (Kongres Pemuda II, 28 Oktober 1928), "menjunjung bahasa persatuan, bahasa Indonesia".',
        'Bahasa negara: Pasal 36 UUD 1945. Pengaturan rincinya ada dalam UU 24/2009 bersama bendera, lambang negara, dan lagu kebangsaan.',
        'Simbol negara lainnya: bendera Sang Merah Putih (Pasal 35), lambang Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika (Pasal 36A), lagu kebangsaan Indonesia Raya (Pasal 36B).',
        'Bahasa daerah tetap dihormati dan dipelihara negara sebagai kekayaan budaya nasional (Pasal 32).',
      ],
      formula: '1928 = bahasa persatuan · Pasal 36 = bahasa negara · UU 24/2009 = aturan rinci',
      pitfall: 'Mengutamakan bahasa Indonesia tidak berarti melarang bahasa daerah; keduanya punya tempat masing-masing.',
    },
    {
      id: 'bahasa-negara:kalimat-efektif',
      title: 'Lima ciri kalimat efektif',
      summary: 'Kalimat efektif menyampaikan maksud dengan tepat dan hemat. Cek lima cirinya: kesepadanan, kehematan, kecermatan, kelogisan, dan kesejajaran.',
      points: [
        'Kesepadanan: subjek dan predikat jelas. Subjek tidak boleh didahului kata depan, jadi "Bagi peserta diharap …" salah.',
        'Kehematan: buang pleonasme, misalnya naik ke atas, turun ke bawah, mundur ke belakang, para hadirin-hadirin, sangat … sekali, demi untuk, agar supaya, dan adalah merupakan.',
        'Kecermatan: kalimat tidak menimbulkan tafsiran ganda.',
        'Kelogisan: isi kalimat masuk akal.',
        'Kesejajaran: unsur rincian berbentuk sama, misalnya "pendataan, penyuluhan, dan pengawasan", bukan "pendataan, penyuluhan, dan mengawasi".',
      ],
      formula: 'Cek cepat: subjek berkata depan? → ada pleonasme? → rincian sejajar? → logis?',
      example: '"Agar supaya lulus, peserta harus belajar." → "Agar lulus, peserta harus belajar."',
      pitfall: 'Kalimat yang lebih panjang belum tentu lebih jelas. Pilih yang paling hemat, tetapi subjek dan predikatnya tetap lengkap.',
    },
    {
      id: 'bahasa-negara:ide-pokok',
      title: 'Cek ujung paragraf lebih dulu',
      summary: 'Ide pokok biasanya ada di kalimat pertama (paragraf deduktif), kalimat terakhir (induktif), atau keduanya (campuran). Periksa kedua ujung paragraf sebelum membaca bagian tengah.',
      points: [
        'Deduktif: kalimat pertama bersifat umum, kalimat berikutnya berisi rincian atau contoh.',
        'Induktif: rincian atau contoh di awal, kesimpulan umum di akhir, sering diawali "jadi", "dengan demikian", atau "oleh karena itu".',
        'Campuran: ide pokok di awal, lalu ditegaskan kembali di akhir.',
        'Uji cepat: ide pokok mampu merangkum semua kalimat lain; kalimat berisi angka, nama, atau contoh biasanya hanya penjelas.',
      ],
      pitfall: 'Opsi yang terlalu sempit (hanya satu contoh) atau terlalu luas (melebihi isi paragraf) bukan ide pokok.',
    },
    {
      id: 'bahasa-negara:kata-baku',
      title: 'Kelompokkan kata baku menurut polanya',
      summary: 'Hafalkan pasangan baku dan tidak baku yang sering diujikan dengan mengelompokkannya menurut pola kesalahan. Rujukannya KBBI.',
      points: [
        'Serapan ku/v/f: kualitas, frekuensi, kuitansi, aktivitas, efektif (bukan kwalitas, frekwensi, kwitansi, aktifitas, efektip).',
        'Vokal: praktik, risiko, nasihat, hakikat, konkret, ekstrem, atlet, apotek, antre, kategori, cendekiawan, sekadar, sistem (bukan praktek, resiko, nasehat, hakekat, konkrit, ekstrim, atlit, apotik, antri, katagori, cendikiawan, sekedar, sistim).',
        'Konsonan dan huruf h: izin, ijazah, zaman, jadwal, objek, provinsi, November, teknik, manajemen, utang, silakan (bukan ijin, ijasah, jaman, jadual, obyek, propinsi, Nopember, tehnik, managemen, hutang, silahkan).',
        'Bentuk utuh: analisis, karier, persentase, standardisasi (bukan analisa, karir, prosentase, standarisasi).',
        'Imbuhan: memengaruhi dan mengubah (bukan mempengaruhi dan merubah); kata dasarnya "pengaruh" dan "ubah", bukan "rubah".',
      ],
      example: '"Silakan antre untuk mengambil kuitansi di apotek." Keempat kata yang sering keliru dalam kalimat itu sudah baku.',
      pitfall: 'Jangan berhenti di kata pertama yang benar; satu kalimat bisa memuat kata baku dan kata tidak baku sekaligus.',
    },
    {
      id: 'bahasa-negara:ejaan-eyd',
      title: 'Huruf kapital dan penulisan "di"',
      summary: 'Soal ejaan EYD V paling sering menguji huruf kapital serta perbedaan kata depan "di"/"ke" dengan awalan "di-".',
      points: [
        'Kata depan "di" dan "ke" ditulis terpisah dari kata yang menunjukkan tempat: di kantor, ke pasar. Awalan "di-" ditulis serangkai: ditulis, dikirim.',
        'Uji cepat: jika bentuk "di…" bisa diubah menjadi bentuk aktif me- (ditulis → menulis), tulis serangkai; jika menjawab pertanyaan "di mana?", pisahkan.',
        'Huruf kapital dipakai pada awal kalimat; nama orang, hari, bulan, dan nama geografis; serta nama Tuhan dan kata ganti untuk Tuhan.',
        'Gelar atau jabatan ditulis kapital hanya bila diikuti nama orang: "Gubernur Ani", tetapi "seorang gubernur".',
        'Dalam judul, setiap kata diawali huruf kapital, kecuali kata tugas seperti "di", "ke", "dari", "dan", "yang", serta "untuk" yang tidak berada di awal judul.',
      ],
      example: '"Surat itu di kirim kekantor pusat." → "Surat itu dikirim ke kantor pusat."',
      pitfall: 'Jangan terkecoh oleh bentuk yang mirip: "di kirim" salah karena awalan, sedangkan "dikantor" salah karena kata depan.',
    },
  ],
  examples: [
    {
      id: 'bahasa-negara-contoh-1',
      title: 'Memilih kalimat paling efektif',
      question: {
        kind: 'mcq',
        stem: 'Kalimat berikut yang paling efektif adalah …',
        options: [
          'Bagi pelamar yang berkasnya belum lengkap diharap segera melengkapinya.',
          'Panitia meminta agar supaya peserta datang tiga puluh menit lebih awal.',
          'Hasil seleksi adalah merupakan keputusan panitia yang tidak dapat diganggu gugat.',
          'Jumlah pendaftar seleksi tahun ini sangat banyak sekali.',
          'Peserta yang datang terlambat tidak diizinkan memasuki ruang ujian.',
        ],
        answer: 4,
      },
      steps: [
        {
          text: 'Yang diminta adalah satu kalimat yang paling efektif. Periksa tiap opsi dengan urutan cek cepat: subjek berkata depan, lalu pleonasme.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'A diawali kata depan "bagi" sehingga subjeknya kabur (melanggar kesepadanan). Coret.',
          trickId: 'bahasa-negara:kalimat-efektif',
          eliminate: [0],
        },
        {
          text: 'B memuat "agar supaya", C memuat "adalah merupakan", dan D memuat "sangat … sekali". Ketiganya pleonasme yang melanggar kehematan. Coret.',
          trickId: 'bahasa-negara:kalimat-efektif',
          eliminate: [1, 2, 3],
        },
        {
          text: 'E punya subjek ("peserta yang datang terlambat") dan predikat ("tidak diizinkan") yang jelas, hemat, dan logis. Jawabannya E.',
          trickId: 'bahasa-negara:kalimat-efektif',
          answer: 4,
        },
      ],
      takeaway: 'Cari kata depan di depan subjek dan pasangan kata yang bermakna sama; keduanya penanda kalimat tidak efektif.',
    },
    {
      id: 'bahasa-negara-contoh-2',
      title: 'Kalimat yang seluruh katanya baku',
      question: {
        kind: 'mcq',
        stem: 'Kalimat yang seluruh katanya baku adalah …',
        options: [
          'Hasil analisis tim menunjukkan resiko banjir meningkat pada bulan November.',
          'Petugas apotek meminta pembeli antri sebelum menerima kuitansi.',
          'Silakan mengisi jadwal praktik pada lembar yang sudah disediakan.',
          'Kualitas pelayanan di provinsi itu meningkat sejak sistim baru diterapkan.',
          'Ia mengurus izin usaha dengan membawa ijasah dan surat keterangan kerja.',
        ],
        answer: 2,
      },
      steps: [
        {
          text: 'Yang diminta adalah kalimat yang SELURUH katanya baku. Satu kata tidak baku sudah cukup untuk menggugurkan opsi, jadi periksa semua kata.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'A memuat "resiko" (baku: risiko), padahal "analisis" dan "November" sudah benar. E memuat "ijasah" (baku: ijazah), padahal "izin" sudah benar. Coret.',
          trickId: 'bahasa-negara:kata-baku',
          eliminate: [0, 4],
        },
        {
          text: 'B memuat "antri" (baku: antre) walaupun "apotek" dan "kuitansi" benar. D memuat "sistim" (baku: sistem) walaupun "kualitas" dan "provinsi" benar. Coret.',
          trickId: 'bahasa-negara:kata-baku',
          eliminate: [1, 3],
        },
        {
          text: 'Kata "silakan", "jadwal", dan "praktik" pada C semuanya baku. Jawabannya C.',
          trickId: 'bahasa-negara:kata-baku',
          answer: 2,
        },
      ],
      takeaway: 'Pengecoh kata baku sering menyelipkan satu kata salah di antara kata-kata yang benar.',
    },
    {
      id: 'bahasa-negara-contoh-3',
      title: 'Ide pokok paragraf induktif',
      question: {
        kind: 'mcq',
        stem: 'Bacalah paragraf berikut. (1) Di Desa Sukamaju, warga memilah sampah organik untuk dijadikan kompos. (2) Sampah plastik dikumpulkan di bank sampah dan ditukar dengan tabungan. (3) Setiap Jumat, para pemuda membersihkan saluran air bersama-sama. (4) Hasilnya, desa itu kini bebas genangan dan lebih asri. (5) Jadi, pengelolaan lingkungan yang melibatkan seluruh warga mampu mengubah wajah sebuah desa. Ide pokok paragraf tersebut adalah …',
        options: [
          'Warga Desa Sukamaju mengolah sampah organik menjadi kompos.',
          'Bank sampah membantu warga desa menabung dari sampah plastik.',
          'Para pemuda desa rutin membersihkan saluran air setiap Jumat.',
          'Pengelolaan lingkungan oleh seluruh warga mampu mengubah wajah desa.',
          'Desa yang bersih dan asri akan selalu mendapat bantuan dana dari pemerintah.',
        ],
        answer: 3,
      },
      steps: [
        {
          text: 'Yang diminta adalah ide pokok, jadi langsung periksa kalimat pertama dan kalimat terakhir.',
          trickId: 'twk-strategi:kalimat-tanya',
        },
        {
          text: 'Kalimat (1)–(3) berisi contoh kegiatan yang khusus. A, B, dan C hanya mengulang satu contoh, jadi terlalu sempit. Coret.',
          trickId: 'bahasa-negara:ide-pokok',
          eliminate: [0, 1, 2],
        },
        {
          text: 'E menyebut bantuan dana pemerintah, padahal paragraf sama sekali tidak menyinggungnya. Coret.',
          trickId: 'twk-strategi:info-di-luar-teks',
          eliminate: [4],
        },
        {
          text: 'Kalimat (5) diawali "Jadi" dan merangkum semua contoh, sehingga paragraf ini induktif dan ide pokoknya ada di akhir. Jawabannya D.',
          trickId: 'bahasa-negara:ide-pokok',
          answer: 3,
        },
      ],
      takeaway: 'Kalimat yang diawali "jadi" dan merangkum contoh-contoh sebelumnya adalah ide pokok paragraf induktif.',
    },
  ],
  videos: [
    {
      title: 'Soal CPNS 2024 TWK bahasa Indonesia',
      channel: 'Privat Al Faiz',
      url: 'https://www.youtube.com/watch?v=gehl6Ltyxw4',
    },
  ],
}

export default mod
