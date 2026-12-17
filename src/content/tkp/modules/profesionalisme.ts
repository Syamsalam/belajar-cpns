import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'profesionalisme',
  intro: [
    'Menurut Kepmen PANRB Nomor 321 Tahun 2024, aspek profesionalisme mengukur kemampuan melaksanakan tugas dan fungsi sesuai tuntutan jabatan. Soalnya menyentuh tanggung jawab, disiplin, kualitas kerja, keberanian mengakui kesalahan, pengaturan prioritas, dan kemauan mengembangkan diri.',
    'Skor setiap opsi tetap 1–5 dan soal kosong bernilai 0. Opsi bernilai tinggi menuntaskan tugas sesuai standar, jujur saat keliru lalu segera memperbaikinya, mengomunikasikan bentrokan tenggat sejak awal, dan menerima kritik sebagai bahan belajar. Opsi bernilai rendah menunda, mencari pembenaran, menyalahkan pihak lain, atau menutupi kesalahan.',
    'Pola pikir intinya: bekerja tuntas dan jujur meskipun tidak diawasi. Tanggung jawab tidak berhenti saat tugas diserahkan, tetapi saat hasilnya benar dan bermanfaat.',
  ],
  tricks: [
    {
      id: 'profesionalisme:tanggung-jawab',
      title: 'Tuntas sesuai standar',
      summary: 'Tugas dikerjakan sampai selesai dan sesuai standar, termasuk saat ada kendala, tidak diawasi, atau sudah mendekati akhir jam kerja.',
      points: [
        'Selesaikan tugas yang menjadi bagianmu; kendala dicarikan jalan keluar, bukan dijadikan alasan.',
        'Periksa ulang hasil kerja sebelum diserahkan.',
        'Bila tidak sanggup sendirian, sampaikan lebih awal dan minta dukungan; jangan diam sampai tenggat tiba.',
      ],
      example: 'Mesin cetak rusak menjelang tenggat: mencari mesin cetak lain di unit terdekat bernilai lebih tinggi daripada menunggu teknisi datang.',
      pitfall: 'Mengira tanggung jawab berarti memikul semuanya sendirian sampai tugas terlambat. Meminta dukungan lebih awal juga bagian dari profesionalisme.',
    },
    {
      id: 'profesionalisme:akui-kesalahan',
      title: 'Akui, perbaiki, cegah',
      summary: 'Saat keliru, akui dengan jujur, segera perbaiki dampaknya, lalu cegah agar tidak terulang.',
      formula: 'Akui → perbaiki → cegah',
      points: [
        'Sampaikan kesalahan kepada pihak terkait secepatnya, sebelum mereka mengetahuinya dari orang lain.',
        'Perbaiki dampaknya lebih dulu, lalu jelaskan penyebabnya tanpa mencari kambing hitam.',
        'Tambahkan langkah pencegahan, misalnya daftar periksa atau pemeriksaan ulang.',
      ],
      example: 'Salah mengirim undangan dengan tanggal keliru: mengirim ralat, meminta maaf, lalu memeriksa ulang setiap undangan berikutnya bernilai 5.',
      pitfall: 'Memperbaiki diam-diam tanpa memberi tahu siapa pun. Kesalahannya beres, tetapi tidak jujur dan pihak yang terdampak tidak tahu.',
    },
    {
      id: 'profesionalisme:prioritas-tenggat',
      title: 'Atur prioritas, komunikasikan bentrokan',
      summary: 'Saat tugas dan tenggat bertabrakan, petakan urgensinya, komunikasikan sejak awal, dan cari pembagian kerja yang tetap menjaga kualitas.',
      points: [
        'Petakan tugas berdasarkan tenggat dan dampaknya bagi layanan.',
        'Bicarakan bentrokan dengan pemberi tugas sejak awal dan tawarkan jadwal yang realistis.',
        'Kerjakan sesuai prioritas yang disepakati; jangan diam-diam mengorbankan salah satu tugas.',
      ],
      example: 'Laporan bulanan dan permintaan data mendadak datang bersamaan: menyampaikan perkiraan waktu kepada pemberi tugas, lalu mengerjakannya sesuai urutan yang disepakati, bernilai tinggi.',
      pitfall: 'Menerima semua tugas tanpa bicara lalu menyerahkan hasil yang terburu-buru. Diam saat beban kerja bertabrakan bukan sikap profesional.',
    },
    {
      id: 'profesionalisme:kembangkan-diri',
      title: 'Terus belajar, terima kritik',
      summary: 'Pegawai profesional terus meningkatkan kompetensi dan menerima kritik sebagai masukan untuk memperbaiki kinerja.',
      points: [
        'Dengarkan kritik sampai selesai, lalu minta contoh atau masukan yang spesifik.',
        'Ubah masukan menjadi rencana belajar: pelatihan, membaca, atau bertanya kepada rekan yang lebih ahli.',
        'Terapkan perbaikannya, lalu minta umpan balik lagi untuk memastikan kemajuan.',
      ],
      example: 'Dinilai lambat memakai lembar kerja: mengikuti kursus singkat dan berlatih pada pekerjaan nyata bernilai lebih tinggi daripada menjelaskan bahwa kamu memang bukan lulusan bidang itu.',
      pitfall: 'Membela diri atau tersinggung saat dikritik. Pembenaran membuat skor turun walaupun alasannya terdengar masuk akal.',
    },
  ],
  examples: [
    {
      id: 'profesionalisme-contoh-1',
      title: 'Salah input jadwal sidang yang belum ketahuan',
      question: {
        kind: 'tkp',
        stem: 'Anda staf administrasi di pengadilan negeri. Setelah jadwal sidang pekan depan diumumkan di laman resmi, Anda menyadari ada dua perkara yang tanggalnya tertukar karena kesalahan input Anda. Belum ada pihak yang menyadarinya. Apa yang Anda lakukan?',
        options: [
          'Memperbaiki jadwal di laman resmi secara diam-diam karena kesalahannya belum diketahui orang lain.',
          'Membiarkan jadwal itu karena belum ada yang menyadarinya dan berharap tidak ada pihak yang dirugikan.',
          'Memperbaiki jadwal di laman resmi saat itu juga, lalu melaporkan kesalahan tersebut kepada atasan.',
          'Melaporkan kesalahan itu kepada atasan, lalu menunggu arahannya sebelum melakukan perbaikan apa pun.',
          'Memperbaiki jadwal saat itu juga, melapor kepada atasan, memastikan pihak terkait mendapat informasi yang benar, lalu memeriksa ulang setiap input berikutnya.',
        ],
        scores: [3, 1, 4, 2, 5],
        optionNotes: [
          'Kesalahan diperbaiki, tetapi tidak jujur dan pihak yang terdampak tidak diberi tahu.',
          'Menutupi kesalahan dan membiarkan pihak berperkara berisiko dirugikan.',
          'Jujur dan cepat memperbaiki, tetapi pihak terdampak dan pencegahannya belum diperhatikan.',
          'Jujur, tetapi pasif; jadwal yang salah tetap tayang selama menunggu arahan.',
          'Mengakui, memperbaiki dampaknya bagi semua pihak, dan mencegahnya terulang.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: belum ada yang tahu kesalahan itu, sehingga muncul godaan untuk menutupinya. Prinsip yang menentukan: akui, perbaiki, lalu cegah.',
          trickId: 'profesionalisme:akui-kesalahan',
        },
        {
          text: 'Coret B (skor 1) yang "membiarkan" kesalahan, dan D (skor 2) yang jujur tetapi "menunggu arahan" sehingga jadwal yang salah tetap tayang.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [1, 3],
        },
        {
          text: 'A memperbaiki jadwal, tetapi secara "diam-diam". Pihak yang mungkin sudah mencatat tanggal lama tidak diberi tahu (skor 3).',
          trickId: 'tkp-pola-5-poin:semua-pihak',
          eliminate: [0],
        },
        {
          text: 'C dan E sama-sama jujur dan cepat memperbaiki. E juga memastikan pihak terkait menerima informasi yang benar dan menambah pemeriksaan ulang agar tidak terulang. E bernilai 5, C bernilai 4.',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [2],
          revealScores: true,
        },
      ],
      takeaway: 'Kesalahan yang belum ketahuan tetap diakui; perbaiki dampaknya, beri tahu pihak yang terdampak, dan cegah agar tidak terulang.',
    },
    {
      id: 'profesionalisme-contoh-2',
      title: 'Tenggat rapor bertabrakan dengan lomba',
      question: {
        kind: 'tkp',
        stem: 'Anda guru di sebuah sekolah negeri. Batas pengisian nilai rapor jatuh pada hari Jumat, tetapi kepala sekolah juga menugasi Anda mendampingi siswa dalam lomba tingkat kabupaten pada hari Kamis dan Jumat. Nilai sebagian kelas belum Anda olah. Apa yang Anda lakukan?',
        options: [
          'Meminta rekan guru lain mengisikan nilai rapor kelas Anda selama Anda mendampingi lomba.',
          'Menyampaikan bentrokan itu kepada kepala sekolah sejak awal, menuntaskan nilai sebelum Kamis sesuai rencana, lalu melapor setelah nilai masuk.',
          'Mendampingi lomba lebih dulu, lalu meminta perpanjangan waktu pengisian nilai rapor kepada wakil kepala sekolah bidang kurikulum sepulang dari lomba pada hari Senin.',
          'Mengisi nilai yang belum diolah dengan perkiraan saja agar rapor selesai sebelum berangkat lomba.',
          'Menyelesaikan pengolahan nilai sebelum Kamis dengan menambah jam kerja, lalu berangkat mendampingi lomba.',
        ],
        scores: [2, 5, 3, 1, 4],
        optionNotes: [
          'Melempar tanggung jawab penilaian yang seharusnya Anda kerjakan sendiri.',
          'Terbuka sejak awal, kedua tugas tuntas, dan ada laporan tindak lanjut.',
          'Menunda tugas rapor dan baru meminta keringanan setelah tenggat lewat.',
          'Mengorbankan kualitas dan kejujuran nilai demi cepat selesai.',
          'Kedua tugas tuntas, tetapi bentrokan tidak dikomunikasikan kepada pemberi tugas.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: dua tugas sah dari sekolah bertabrakan, dan keduanya penting bagi siswa. Soal ini menguji cara mengatur prioritas dan mengomunikasikannya.',
          trickId: 'profesionalisme:prioritas-tenggat',
        },
        {
          text: 'Coret D (skor 1) karena mengisi nilai dengan perkiraan merusak kualitas dan kejujuran, dan A (skor 2) karena menyerahkan tugas penilaian kepada rekan.',
          trickId: 'profesionalisme:tanggung-jawab',
          eliminate: [3, 0],
        },
        {
          text: 'C mendahulukan lomba, tetapi menunda rapor dan baru meminta keringanan setelah tenggat lewat (skor 3).',
          trickId: 'tkp-pola-5-poin:proaktif',
          eliminate: [2],
        },
        {
          text: 'B dan E sama-sama menuntaskan nilai sebelum Kamis. B menyampaikan bentrokan kepada kepala sekolah sejak awal dan melapor setelah selesai, sehingga pemberi tugas ikut dapat mengantisipasi. B bernilai 5, E bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [4],
          revealScores: true,
        },
      ],
      takeaway: 'Saat tenggat bertabrakan, selesaikan sesuai prioritas dan komunikasikan sejak awal kepada pemberi tugas.',
    },
    {
      id: 'profesionalisme-contoh-3',
      title: 'Dikritik karena penjelasan terlalu teknis',
      question: {
        kind: 'tkp',
        stem: 'Anda petugas pelayanan di kantor imigrasi. Dalam evaluasi bulanan, atasan menyampaikan bahwa penjelasan Anda kepada pemohon paspor sering terlalu teknis sehingga banyak pemohon harus bertanya ulang. Sikap Anda ...',
        options: [
          'Meminta contoh penjelasan yang dinilai membingungkan, berlatih menyederhanakannya, lalu meminta umpan balik lagi pada evaluasi berikutnya.',
          'Menerima masukan itu, lalu menunggu atasan memberikan contoh cara menjelaskan yang lebih baik.',
          'Menerima masukan itu dengan lapang dada dan mulai memakai bahasa yang lebih sederhana serta contoh sehari-hari saat menjelaskan prosedur kepada pemohon.',
          'Menjelaskan kepada atasan bahwa istilah teknis sulit dihindari karena prosedur keimigrasian memang rumit.',
          'Mengurangi penjelasan kepada pemohon dan meminta mereka membaca sendiri informasi di papan pengumuman.',
        ],
        scores: [5, 3, 4, 2, 1],
        optionNotes: [
          'Menerima kritik secara aktif, berlatih, dan memastikan kemajuan lewat umpan balik.',
          'Menerima kritik, tetapi pasif menunggu contoh dari atasan.',
          'Menerima dan menerapkan masukan, tetapi tanpa latihan terarah dan umpan balik.',
          'Membela diri sehingga kritik tidak menjadi bahan perbaikan.',
          'Menghindari masalah dengan mengurangi layanan kepada pemohon.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: kritik dari atasan bisa terasa tidak enak, padahal isinya menyangkut kualitas layananmu. Yang diuji adalah kemauan mengembangkan diri.',
          trickId: 'profesionalisme:kembangkan-diri',
        },
        {
          text: 'Coret E (skor 1) karena menghindari masalah dengan mengurangi layanan, dan D (skor 2) karena mencari pembenaran.',
          trickId: 'tkp-pola-5-poin:eliminasi-bertahap',
          eliminate: [4, 3],
        },
        {
          text: 'B menerima kritik, tetapi "menunggu" contoh dari atasan. Sikapnya pasif sehingga skornya 3; tidak sampai 1 karena kritiknya tetap diterima.',
          trickId: 'tkp-pola-5-poin:proaktif',
          eliminate: [1],
        },
        {
          text: 'A dan C sama-sama menerima dan memperbaiki diri. C memang lebih panjang, tetapi A lebih lengkap: meminta contoh spesifik, berlatih, lalu meminta umpan balik untuk memastikan kemajuannya. A bernilai 5, C bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [2],
          revealScores: true,
        },
      ],
      takeaway: 'Kritik adalah bahan belajar: minta contoh, berlatih, lalu cek kemajuanmu lewat umpan balik.',
    },
  ],
  videos: [
    { title: '15 latihan soal TKP HOTS beserta pembahasannya', channel: 'Fandi AP', url: 'https://www.youtube.com/watch?v=vMX5GNBEbuw' },
    { title: 'Fokus TKP: materi dan konsep dasar', channel: 'Dhedi R Ghazali', url: 'https://www.youtube.com/watch?v=Gm9m3DJbCPM' },
  ],
}

export default mod
