import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'tkp-pola-5-poin',
  intro: [
    'TKP (Tes Karakteristik Pribadi) berisi 45 soal situasi kerja. Menurut Kepmen PANRB Nomor 321 Tahun 2024, TKP menilai enam aspek: pelayanan publik, jejaring kerja, sosial budaya, teknologi informasi dan komunikasi, profesionalisme, dan anti radikalisme. Berbeda dengan TWK dan TIU, tidak ada opsi yang bernilai nol: setiap opsi bernilai 1 sampai 5, sedangkan soal yang tidak dijawab bernilai 0.',
    'Nilai ambang batas TKP adalah 166 dari nilai maksimal 225, atau rata-rata sekitar 3,69 per soal. Artinya, menghindari opsi terburuk saja tidak cukup; kamu harus sering memilih opsi bernilai 4 dan 5. Kuncinya adalah pola pikir pelayan publik yang ideal: menuntaskan masalah, proaktif, taat aturan dan kewenangan, menimbang semua pihak, dan menindaklanjuti hasilnya.',
    'Perlu diingat, BKN tidak pernah memublikasikan kunci jawaban TKP. Pola 5 Poin di modul ini adalah heuristik yang dirangkum dari analisis para tutor, bukan kunci resmi, sehingga skor pada contoh dan latihan di aplikasi ini juga merupakan perkiraan. Pakailah pola ini sebagai alat bantu menimbang opsi, bukan hafalan mati.',
  ],
  tricks: [
    {
      id: 'tkp-pola-5-poin:skor-1-5',
      title: 'Tangga skor 1–5',
      summary: 'Di TKP tidak ada opsi bernilai nol; yang membedakan peserta adalah seberapa sering ia memilih opsi bernilai 4 dan 5.',
      formula: '45 soal × 5 = 225 maksimal; ambang 166 ÷ 45 ≈ 3,69 per soal',
      points: [
        'Skor 5 (ideal): proaktif, menuntaskan akar masalah, sesuai aturan dan kewenangan, menimbang semua pihak, dan ada tindak lanjut.',
        'Skor 4 (baik, kurang satu unsur): misalnya tanpa tindak lanjut atau terlalu cepat melibatkan atasan.',
        'Skor 3 (standar atau pasif): prosedur minimal, solusi setengah jalan, atau menunda.',
        'Skor 2 (niat baik, cara keliru): melempar tanggung jawab, terlalu kaku, atau mendahulukan kenyamanan sendiri.',
        'Skor 1 (paling tidak tepat): menghindar, membiarkan, menunggu perintah, atau bukan solusi.',
      ],
      example: 'Jika 30 soal bernilai 4 dan 15 soal bernilai 3, totalnya 120 + 45 = 165, masih kurang 1 dari ambang 166. Beberapa skor 5 diperlukan untuk menutup skor 3.',
      pitfall: 'Mengosongkan soal karena ragu. Soal kosong bernilai 0, padahal opsi terburuk pun masih bernilai 1.',
    },
    {
      id: 'tkp-pola-5-poin:tuntas',
      title: 'Tuntas sampai akar masalah',
      summary: 'Opsi bernilai tinggi menyelesaikan penyebab masalah, bukan sekadar meredakan gejalanya hari itu.',
      points: [
        'Uji dengan pertanyaan: setelah tindakan ini, apakah masalah yang sama akan muncul lagi besok?',
        'Opsi yang hanya meredakan keadaan, seperti meminta maaf, menenangkan, atau menyuruh datang lagi, biasanya berhenti di skor 3.',
        'Opsi tuntas biasanya memuat dua lapis: memenuhi kebutuhan saat itu dan memperbaiki penyebabnya.',
      ],
      example: 'Antrean selalu menumpuk setiap Senin pagi. Menenangkan warga yang antre hanya meredakan gejala; mengusulkan penambahan loket pada jam sibuk menyentuh akar masalah.',
      pitfall: 'Tuntas bukan berarti mengerjakan semuanya sendiri sampai melampaui kewenangan.',
    },
    {
      id: 'tkp-pola-5-poin:proaktif',
      title: 'Proaktif, bukan menunggu',
      summary: 'Opsi bernilai tinggi bergerak lebih dulu begitu melihat masalah, tanpa menunggu disuruh, diminta, atau dikeluhkan.',
      points: [
        'Penanda proaktif: "segera", "berinisiatif", "menawarkan bantuan", "mengusulkan".',
        'Penanda reaktif: "menunggu arahan", "jika diminta", "setelah ada keluhan".',
        'Inisiatif tetap dalam batas tugas; inisiatif yang melangkahi kewenangan justru menurunkan skor.',
      ],
      example: 'Formulir di meja layanan hampir habis. Opsi proaktif segera mencetak ulang sesuai format resmi, bukan menunggu warga mengeluh.',
      pitfall: 'Mengira proaktif sama dengan mengambil alih keputusan atasan. Itu justru melanggar kewenangan.',
    },
    {
      id: 'tkp-pola-5-poin:sesuai-aturan',
      title: 'Sesuai aturan dan kewenangan',
      summary: 'Solusi yang baik berjalan di jalur resmi dan tidak melampaui wewenang jabatan, semendesak apa pun situasinya.',
      points: [
        'Coret opsi yang memotong prosedur, seperti "meloloskan karena kasihan", "mendahulukan kenalan", atau "memakai akun rekan".',
        'Jika masalahnya di luar kewenangan, opsi terbaik mengarahkan ke pihak yang berwenang sambil tetap membantu sebisanya.',
        'Aturan dijalankan secara luwes dan solutif, bukan kaku tanpa memberi jalan keluar.',
      ],
      example: 'Warga meminta berkasnya diproses meski syaratnya belum lengkap. Opsi bernilai tinggi menjelaskan syarat yang kurang dan membantu cara melengkapinya, bukan meloloskannya.',
      pitfall: 'Opsi "menolak dengan tegas sesuai aturan" tanpa memberi jalan keluar sering hanya bernilai 2–3 karena terlalu kaku.',
    },
    {
      id: 'tkp-pola-5-poin:semua-pihak',
      title: 'Menimbang semua pihak',
      summary: 'Opsi terbaik menguntungkan publik, menjaga kinerja tim, dan merawat hubungan baik, bukan menang sendiri atau mengorbankan pihak lain.',
      points: [
        'Urutan kepentingan: publik dan organisasi, lalu tim, baru diri sendiri.',
        'Cara menyampaikan ikut dinilai: santun, mengajak, dan menjelaskan, bukan menyalahkan atau mempermalukan.',
        'Waspadai opsi yang menyelesaikan masalah tetapi merusak hubungan, misalnya menegur rekan di depan umum.',
      ],
      example: 'Menegur rekan secara pribadi bernilai lebih tinggi daripada menegurnya di depan warga, walaupun isi tegurannya sama.',
      pitfall: '"Demi suasana kondusif" sering menjadi dalih untuk diam. Menjaga hubungan bukan berarti membiarkan masalah.',
    },
    {
      id: 'tkp-pola-5-poin:tindak-lanjut',
      title: 'Ada tindak lanjut',
      summary: 'Pembeda paling umum antara opsi bernilai 4 dan 5 adalah tindak lanjut: melapor, mencatat, mengevaluasi, atau memastikan hasilnya.',
      points: [
        'Penanda tindak lanjut: "lalu melaporkan", "sekaligus mencatat", "kemudian memastikan", "mengevaluasi".',
        'Melapor setelah bertindak itu baik; melapor sebagai pengganti bertindak biasanya bernilai lebih rendah.',
        'Kata "lalu", "sekaligus", atau "sambil" sering menandai opsi yang lengkap, tetapi bukan jaminan, jadi tetap baca isinya.',
      ],
      example: 'Memperbaiki data warga yang salah ketik bernilai 4; memperbaikinya, memberi tahu warga, lalu mencatat penyebabnya agar tidak terulang bernilai 5.',
      pitfall: 'Memilih opsi terpanjang karena tampak lengkap. Opsi panjang bisa berisi detail yang tidak relevan atau malah melampaui kewenangan.',
    },
    {
      id: 'tkp-pola-5-poin:kata-jebakan',
      title: 'Kenali kata jebakan',
      summary: 'Beberapa frasa hampir selalu menurunkan skor karena menandakan sikap pasif, menghindar, atau melempar tanggung jawab.',
      points: [
        'Pasif: "menunggu arahan", "menunggu diminta", "membiarkan".',
        'Menghindar: "tidak ikut campur", "pura-pura tidak tahu", "demi suasana kondusif".',
        'Melempar tanggung jawab: "menyerahkan kepada atasan" atau "menyerahkan kepada rekan".',
        'Tidak transparan: "diam-diam", "tanpa sepengetahuan".',
      ],
      example: '"Menyerahkan keluhan warga kepada atasan agar diputuskan" biasanya bernilai 2: niatnya baik, tetapi masalah yang masih dalam wewenangmu dilempar ke orang lain.',
      pitfall: 'Kata jebakan sering terbungkus alasan yang terdengar sopan, misalnya "menghormati urusan rekan dengan tidak ikut campur".',
    },
    {
      id: 'tkp-pola-5-poin:eliminasi-bertahap',
      title: 'Eliminasi tiga langkah',
      summary: 'Jangan langsung mencari opsi terbaik. Coret dulu opsi terburuk, lalu bandingkan dua opsi teratas unsur demi unsur.',
      formula: 'Baca dilema → coret skor 1–2 → bandingkan dua opsi terbaik',
      points: [
        'Langkah 1: baca kalimat terakhir dan temukan dilemanya, misalnya tenggat mepet, atasan sedang dinas luar, warga lansia, atau aturan versus rasa kasihan.',
        'Langkah 2: coret opsi bernilai 1–2, yaitu yang menghindar, pasif, emosional, melanggar aturan, atau mementingkan diri.',
        'Langkah 3: hitung unsur Pola 5 Poin pada opsi yang tersisa; yang paling lengkap bernilai 5.',
        'Jika dua opsi sama kuat, pilih yang bertindak dalam kewenangan sendiri sebelum melibatkan atasan.',
      ],
      pitfall: 'Berlama-lama di satu soal. Waktu SKD rata-rata kurang dari satu menit per soal, jadi setelah eliminasi pilih opsi yang paling lengkap lalu lanjut.',
    },
  ],
  examples: [
    {
      id: 'tkp-pola-5-poin-contoh-1',
      title: 'Tangga skor 5→1: mesin antrean puskesmas mati',
      question: {
        kind: 'tkp',
        stem: 'Anda petugas pendaftaran di sebuah puskesmas. Pagi ini mesin antrean elektronik mati saat ruang tunggu mulai penuh, dan teknisi baru bisa datang siang hari. Puskesmas memiliki prosedur antrean manual untuk keadaan seperti ini. Apa yang Anda lakukan?',
        options: [
          'Meminta maaf kepada pasien dan memohon mereka bersabar sampai mesin antrean diperbaiki teknisi, sambil tetap berjaga di meja pendaftaran agar siap melayani begitu sistem kembali normal.',
          'Menjalankan prosedur antrean manual, mengumumkannya kepada pasien, lalu melaporkan gangguan dan penanganannya kepada kepala puskesmas.',
          'Menunggu arahan kepala puskesmas sebelum mengambil tindakan apa pun.',
          'Menjalankan prosedur antrean manual dan mengumumkannya kepada pasien agar pendaftaran tetap berjalan.',
          'Menyerahkan pengaturan antrean kepada petugas keamanan karena gangguan mesin bukan urusan bagian pendaftaran.',
        ],
        scores: [3, 5, 1, 4, 2],
        optionNotes: [
          'Sopan, tetapi menunda layanan; pasien menunggu tanpa kepastian.',
          'Lengkap: layanan tetap berjalan, pasien diberi tahu, dan gangguan dilaporkan.',
          'Menunggu perintah padahal prosedur cadangan sudah tersedia.',
          'Solusinya tepat, tetapi tanpa laporan sehingga pimpinan tidak mengetahui gangguan itu.',
          'Melempar tugas kepada pihak yang bukan pengelola pendaftaran.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: mesin mati, pasien terus berdatangan, dan teknisi baru datang siang. Pertanyaannya bukan siapa yang salah, melainkan bagaimana layanan tetap berjalan sekarang.',
          trickId: 'tkp-pola-5-poin:eliminasi-bertahap',
        },
        {
          text: 'Coret C dan E. C memakai frasa "menunggu arahan" padahal prosedur cadangan sudah ada (skor 1). E melempar tugas dengan alasan "bukan urusan" bagian pendaftaran (skor 2).',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [2, 4],
        },
        {
          text: 'A paling panjang dan terdengar sopan, tetapi isinya menunda layanan sampai mesin pulih. Itu ciri skor 3: pasif dan tidak menyelesaikan apa pun hari ini.',
          trickId: 'tkp-pola-5-poin:proaktif',
          eliminate: [0],
        },
        {
          text: 'Tinggal B dan D. Keduanya proaktif, sesuai prosedur, dan memberi tahu pasien. Bedanya, B melaporkan gangguan beserta penanganannya kepada pimpinan sehingga ada tindak lanjut. B bernilai 5, D bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [3],
          revealScores: true,
        },
      ],
      takeaway: 'Urutkan dari bawah: coret yang menunggu dan melempar, turunkan yang menunda, lalu pilih yang lengkap dengan tindak lanjut.',
    },
    {
      id: 'tkp-pola-5-poin-contoh-2',
      title: 'Atasan dinas luar, tenggat sore ini',
      question: {
        kind: 'tkp',
        stem: 'Anda staf pelaksana di BPBD yang bertugas menyusun laporan harian kebutuhan logistik pengungsi untuk dikirim ke provinsi. Sore ini tenggat pengiriman, tetapi data dari dua posko belum masuk, sedangkan atasan Anda sedang dinas luar dan sulit dihubungi. Tindakan Anda ...',
        options: [
          'Menunggu atasan kembali agar laporan diperiksa lebih dulu, meskipun tenggatnya terlewat.',
          'Mengirim laporan seadanya sebelum tenggat dengan catatan bahwa data dua posko menyusul besok.',
          'Meminta rekan yang lebih senior untuk memutuskan dan mengirimkan laporan tersebut atas namanya.',
          'Menghubungi kedua posko untuk melengkapi data, mengirim laporan tepat waktu, lalu mengabarkan ringkasannya kepada atasan.',
          'Menghubungi petugas kedua posko untuk melengkapi data, lalu mengirim laporan sesuai format sebelum tenggat.',
        ],
        scores: [1, 3, 2, 5, 4],
        optionNotes: [
          'Menunggu atasan untuk tugas rutin; tenggat terlewat dan pengungsi dirugikan.',
          'Tepat waktu, tetapi datanya setengah jadi sehingga kebutuhan dua posko tertunda.',
          'Melempar tanggung jawab atas tugas yang sebenarnya milik Anda sendiri.',
          'Proaktif, tuntas, tepat waktu, dan ditindaklanjuti dengan kabar kepada atasan.',
          'Tuntas dan tepat waktu, tetapi atasan tidak diberi kabar.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya ada dua: tenggat sore ini dan atasan yang sulit dihubungi. Laporan ini memang tugas rutinmu, jadi kamu berwenang menyelesaikannya tanpa menunggu.',
          trickId: 'tkp-pola-5-poin:eliminasi-bertahap',
        },
        {
          text: 'Coret A (skor 1) karena "menunggu" atasan membuat tenggat terlewat, dan C (skor 2) karena menyerahkan tugasmu kepada rekan.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [0, 2],
        },
        {
          text: 'B tepat waktu, tetapi datanya tidak lengkap. Kebutuhan pengungsi di dua posko tertunda sehari, jadi masalahnya belum tuntas (skor 3).',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [1],
        },
        {
          text: 'D dan E sama-sama melengkapi data dan tepat waktu. D menambahkan kabar kepada atasan setelah laporan terkirim, yaitu tindak lanjut tanpa harus menunggu izin. D bernilai 5, E bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [4],
          revealScores: true,
        },
      ],
      takeaway: 'Atasan tidak ada bukan alasan menunda tugas yang memang wewenangmu; selesaikan dulu, lalu laporkan.',
    },
    {
      id: 'tkp-pola-5-poin-contoh-3',
      title: 'Kata jebakan yang tersamar: akun admin terbuka',
      question: {
        kind: 'tkp',
        stem: 'Anda staf pelaksana di perpustakaan daerah. Saat berkeliling, Anda melihat komputer katalog untuk pengunjung masih masuk ke akun admin milik rekan Anda, sehingga siapa pun bisa mengubah data koleksi. Rekan tersebut sedang istirahat. Apa yang Anda lakukan?',
        options: [
          'Mengeluarkan akun tersebut secara diam-diam tanpa memberi tahu siapa pun supaya rekan Anda tidak merasa malu atau ditegur atasan.',
          'Menyerahkan masalah ini kepada kepala seksi agar rekan tersebut diberi teguran.',
          'Mengeluarkan akun tersebut saat itu juga, lalu memberi tahu rekan dengan santun agar lebih berhati-hati.',
          'Membiarkannya karena akun itu milik rekan dan bukan tanggung jawab Anda.',
          'Mengeluarkan akun tersebut saat itu juga, memberi tahu rekan, lalu mengusulkan pengaturan keluar otomatis kepada pengelola TI.',
        ],
        scores: [3, 2, 4, 1, 5],
        optionNotes: [
          'Risiko segera tertutup, tetapi tidak transparan sehingga kelalaian bisa terulang.',
          'Melempar ke atasan, sementara data koleksi tetap terbuka untuk diubah siapa pun.',
          'Cepat dan santun, tetapi belum mencegah kejadian yang sama terulang.',
          'Membiarkan risiko keamanan data dengan alasan bukan urusan sendiri.',
          'Menutup risiko, menjaga hubungan, dan memperbaiki akar masalah lewat jalur yang tepat.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: data koleksi terbuka untuk siapa pun saat ini juga, sedangkan pemilik akunnya tidak ada. Risiko harus ditutup sekarang tanpa mempermalukan rekan.',
          trickId: 'tkp-pola-5-poin:eliminasi-bertahap',
        },
        {
          text: 'Cari kata jebakan. D "membiarkan" (skor 1), dan B "menyerahkan" kepada atasan tanpa menutup risikonya lebih dulu (skor 2). Coret keduanya.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [3, 1],
        },
        {
          text: 'A tindakannya benar, tetapi dilakukan "diam-diam". Rekan tidak tahu kelalaiannya sehingga kejadian bisa berulang. Kata jebakan menurunkannya ke skor 3 walaupun opsinya paling panjang.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [0],
        },
        {
          text: 'C dan E sama-sama cepat dan santun. E menambahkan usulan keluar otomatis kepada pengelola TI, yang mencegah masalah serupa di semua komputer layanan. E bernilai 5, C bernilai 4.',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [2],
          revealScores: true,
        },
      ],
      takeaway: '"Diam-diam" menurunkan skor walaupun tindakannya benar; opsi terbaik menutup risiko sekaligus mencegahnya terulang.',
    },
  ],
  videos: [
    { title: 'Mindset untuk meraih skor TKP tinggi', channel: 'Fandi AP', url: 'https://www.youtube.com/watch?v=a6ARLv6mMJk' },
    { title: 'Kunci mengerjakan soal TKP', channel: 'Ury Lukmi', url: 'https://www.youtube.com/watch?v=OUVcf-qId14' },
    { title: 'Kupas tuntas materi dan latihan soal TKP CPNS 2024', channel: 'Fandi AP', url: 'https://www.youtube.com/watch?v=KsR7CQlTG14' },
  ],
}

export default mod
