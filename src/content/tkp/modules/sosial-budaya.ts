import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'sosial-budaya',
  intro: [
    'Menurut Kepmen PANRB Nomor 321 Tahun 2024, aspek sosial budaya mengukur kemampuan beradaptasi dan bekerja secara efektif dalam masyarakat majemuk yang terdiri atas beragam agama, suku, budaya, dan latar belakang lain. Situasinya bisa berupa penempatan di daerah baru, rekan kerja dengan kebiasaan berbeda, atau gesekan antarwarga.',
    'Setiap opsi tetap bernilai 1–5 dan soal kosong bernilai 0. Opsi bernilai tinggi menghormati perbedaan, cepat beradaptasi, menengahi dengan santun dan adil, serta menolak candaan atau perlakuan yang merendahkan kelompok tertentu. Opsi bernilai rendah memaksakan kebiasaan sendiri, menjauhi yang berbeda, atau diam saat ada yang direndahkan.',
    'Pola pikir intinya: perbedaan adalah kenyataan yang dihormati, bukan ancaman yang dihindari. Bersikaplah setara kepada semua orang, dan ketika muncul gesekan, utamakan dialog yang menjaga martabat setiap pihak.',
  ],
  tricks: [
    {
      id: 'sosial-budaya:hormati-perbedaan',
      title: 'Hormati perbedaan',
      summary: 'Perbedaan agama, suku, bahasa, dan kebiasaan dihormati tanpa menilai mana yang lebih baik, dan semua orang diperlakukan setara.',
      points: [
        'Hormati ibadah, hari besar, dan kebiasaan orang lain, misalnya dengan menyesuaikan jadwal rapat atau menu acara bersama.',
        'Jangan memaksakan kebiasaan atau keyakinan sendiri kepada orang lain.',
        'Dalam tugas, layani dan libatkan semua orang secara setara, apa pun latar belakangnya.',
      ],
      example: 'Menyusun acara kantor: memilih waktu dan hidangan yang dapat dinikmati semua rekan bernilai lebih tinggi daripada mengikuti selera mayoritas saja.',
      pitfall: 'Menghormati bukan berarti menjauhi. Menghindari rekan yang berbeda "agar tidak salah paham" tetap bernilai rendah.',
    },
    {
      id: 'sosial-budaya:adaptasi-cepat',
      title: 'Cepat beradaptasi',
      summary: 'Di lingkungan baru, pelajari bahasa, adat, dan kebiasaan setempat secara aktif, lalu sesuaikan cara kerja tanpa melanggar aturan.',
      points: [
        'Belajar dari rekan dan tokoh setempat tentang kebiasaan yang perlu dihormati.',
        'Ikut kegiatan masyarakat agar lebih cepat diterima dan memahami kebutuhan warga.',
        'Sesuaikan cara berkomunikasi, tetapi tetap berpegang pada aturan dan tugas.',
      ],
      example: 'Ditempatkan di daerah dengan bahasa sehari-hari yang berbeda: mempelajari sapaan dan istilah setempat bernilai lebih tinggi daripada meminta warga selalu menyesuaikan diri denganmu.',
      pitfall: 'Menganggap adaptasi berarti mengikuti semua kebiasaan, termasuk yang melanggar aturan. Adaptasi tetap dalam batas aturan dan integritas.',
    },
    {
      id: 'sosial-budaya:menengahi-santun',
      title: 'Menengahi dengan santun dan adil',
      summary: 'Saat terjadi gesekan antarwarga atau antarrekan yang berbeda latar belakang, tengahi dengan tenang, dengarkan semua pihak, dan cari titik temu.',
      points: [
        'Redakan suasana lebih dulu; jangan ikut terpancing emosi.',
        'Dengarkan semua pihak tanpa memihak kelompok yang sama denganmu.',
        'Utamakan musyawarah, lalu libatkan tokoh masyarakat atau pihak berwenang bila perlu.',
      ],
      example: 'Dua rekan dari daerah berbeda saling tersinggung karena gaya bicara: mengajak keduanya berbicara dan menjelaskan bahwa perbedaan gaya bicara bukan niat menyinggung bernilai lebih tinggi daripada memihak rekan sedaerah.',
      pitfall: 'Memihak kelompok yang sama denganmu, atau diam "demi suasana kondusif". Keduanya membuat gesekan berlarut.',
    },
    {
      id: 'sosial-budaya:tolak-diskriminasi',
      title: 'Tolak candaan dan perlakuan merendahkan',
      summary: 'Candaan, julukan, atau perlakuan yang merendahkan suku, agama, asal daerah, atau kondisi seseorang ditolak dengan santun dan tegas, bukan ditertawakan atau didiamkan.',
      points: [
        'Hentikan dengan santun di tempat, tanpa mempermalukan pelakunya.',
        'Ajak pelaku berbicara secara pribadi tentang dampak ucapannya.',
        'Dukung pihak yang direndahkan, dan laporkan lewat jalur resmi bila perlakuan itu terus berulang.',
      ],
      example: 'Rekan menyarankan agar peserta dari daerah tertentu tidak diberi tugas presentasi karena dianggap kurang fasih: menolak anggapan itu dan memberi kesempatan yang sama bernilai tinggi.',
      pitfall: 'Menganggap candaan yang merendahkan itu sepele karena "hanya bercanda". Diam atau ikut tertawa tetap bernilai rendah.',
    },
  ],
  examples: [
    {
      id: 'sosial-budaya-contoh-1',
      title: 'Program baru di desa yang bermusyawarah adat',
      question: {
        kind: 'tkp',
        stem: 'Anda penyuluh pertanian yang baru ditempatkan di sebuah desa. Program pendampingan yang Anda bawa belum diikuti warga karena di desa itu setiap kegiatan baru biasanya diputuskan lebih dulu dalam musyawarah yang dipimpin para tetua adat. Apa yang Anda lakukan?',
        options: [
          'Meminta izin untuk hadir dan memaparkan program dalam musyawarah adat berikutnya.',
          'Melanjutkan sosialisasi program dari rumah ke rumah sesuai rencana kerja semula, dengan harapan warga lama-kelamaan tertarik setelah melihat manfaatnya di lahan petani lain.',
          'Menemui para tetua adat untuk memahami kebiasaan setempat, memaparkan program dalam musyawarah, lalu menyesuaikan pelaksanaannya dengan kesepakatan warga.',
          'Menunggu warga datang sendiri untuk menanyakan program tersebut agar tidak dianggap memaksa.',
          'Meminta kepala desa menginstruksikan warga agar segera mengikuti program karena program itu sudah ditetapkan oleh dinas.',
        ],
        scores: [4, 3, 5, 1, 2],
        optionNotes: [
          'Menghormati forum adat, tetapi belum memahami kebiasaan warga dan tanpa tindak lanjut.',
          'Tetap bekerja, tetapi mengabaikan cara warga mengambil keputusan.',
          'Belajar adat setempat, menghormati forum warga, dan menindaklanjuti kesepakatan.',
          'Pasif menunggu sehingga program tidak berjalan.',
          'Memaksakan program dari atas dan melangkahi kebiasaan musyawarah warga.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: program dinas harus berjalan, tetapi warga punya cara sendiri untuk memutuskan kegiatan baru. Yang diuji adalah kemampuan beradaptasi dengan kebiasaan setempat.',
          trickId: 'sosial-budaya:adaptasi-cepat',
        },
        {
          text: 'Coret D (skor 1) karena "menunggu" warga datang sendiri, dan E (skor 2) karena memaksakan program lewat instruksi sehingga melangkahi forum musyawarah yang dihormati warga.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [3, 4],
        },
        {
          text: 'B tampak rajin, tetapi mengabaikan cara warga mengambil keputusan sehingga program sulit diterima (skor 3).',
          trickId: 'sosial-budaya:hormati-perbedaan',
          eliminate: [1],
        },
        {
          text: 'A dan C sama-sama masuk lewat musyawarah. C lebih lengkap: memahami kebiasaan lewat para tetua adat lebih dulu, lalu menyesuaikan pelaksanaan dengan kesepakatan warga. C bernilai 5, A bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [0],
          revealScores: true,
        },
      ],
      takeaway: 'Di lingkungan baru, masuklah lewat cara yang dihormati warga, lalu sesuaikan pelaksanaan dengan kesepakatan mereka.',
    },
    {
      id: 'sosial-budaya-contoh-2',
      title: 'Logat rekan dijadikan bahan lelucon',
      question: {
        kind: 'tkp',
        stem: 'Anda tenaga kependidikan di sebuah kampus negeri. Saat makan siang bersama, seorang rekan berulang kali menirukan logat staf baru dari daerah lain sebagai bahan lelucon. Beberapa orang tertawa, sementara staf baru itu terlihat tidak nyaman. Sikap Anda ...',
        options: [
          'Ikut tertawa agar suasana tetap cair dan Anda tidak dianggap terlalu kaku.',
          'Menahan diri untuk tidak ikut tertawa, lalu setelah makan siang menghibur staf baru itu agar tidak terlalu memikirkan candaan tersebut.',
          'Diam saja demi suasana yang kondusif, karena menegur rekan di depan orang banyak dapat menimbulkan rasa tidak enak yang berkepanjangan di antara rekan kerja.',
          'Menghentikan candaan itu dengan halus, misalnya dengan mengalihkan pembicaraan dan mengajak staf baru itu ikut mengobrol.',
          'Menghentikan candaan itu dengan santun, lalu berbicara empat mata dengan rekan tersebut tentang dampaknya dan menyapa staf baru itu.',
        ],
        scores: [1, 3, 2, 4, 5],
        optionNotes: [
          'Ikut merendahkan rekan dan membuat candaan diskriminatif terasa wajar.',
          'Berempati kepada staf baru, tetapi candaannya dibiarkan dan bisa terulang.',
          '"Demi suasana kondusif" menjadi dalih untuk membiarkan perlakuan yang merendahkan.',
          'Menghentikan candaan dengan halus, tetapi pelaku belum memahami dampaknya.',
          'Menghentikan, menyadarkan pelaku secara pribadi, dan mendukung staf baru.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: menegur bisa terasa canggung, tetapi membiarkan berarti ikut menormalkan candaan yang merendahkan asal daerah seseorang.',
          trickId: 'sosial-budaya:tolak-diskriminasi',
        },
        {
          text: 'Coret A (skor 1) karena ikut tertawa sama dengan ikut merendahkan, dan C (skor 2) karena "demi suasana kondusif" hanya dalih untuk diam.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [0, 2],
        },
        {
          text: 'B menunjukkan empati, tetapi candaannya tetap berjalan dan pelaku tidak tahu ada yang tersakiti (skor 3).',
          trickId: 'tkp-pola-5-poin:tuntas',
          eliminate: [1],
        },
        {
          text: 'D dan E sama-sama menghentikan candaan dengan santun. E menambahkan pembicaraan empat mata dengan pelaku agar tidak terulang, tanpa mempermalukannya di depan orang lain. E bernilai 5, D bernilai 4.',
          trickId: 'sosial-budaya:menengahi-santun',
          eliminate: [3],
          revealScores: true,
        },
      ],
      takeaway: 'Candaan yang merendahkan dihentikan dengan santun, lalu pelakunya diajak bicara secara pribadi agar tidak terulang.',
    },
    {
      id: 'sosial-budaya-contoh-3',
      title: 'Warga lama dan penghuni baru saling salah paham',
      question: {
        kind: 'tkp',
        stem: 'Anda warga yang juga menjadi pengurus RT. Warga lama mengeluhkan penghuni perumahan baru yang jarang ikut kerja bakti dan dianggap enggan membaur, sedangkan penghuni baru merasa jadwal kegiatan tidak pernah diumumkan kepada mereka. Ketegangan mulai terasa di grup percakapan warga. Tindakan Anda ...',
        options: [
          'Mengumumkan jadwal kerja bakti berikutnya di grup warga dengan lebih jelas, tanpa membahas keluhan kedua pihak.',
          'Mengundang perwakilan kedua pihak bermusyawarah, menyepakati cara pengumuman kegiatan, lalu mengajak penghuni baru terlibat dalam kerja bakti berikutnya.',
          'Memilih tidak ikut campur agar tidak dianggap memihak salah satu kelompok warga.',
          'Meminta penghuni baru menyesuaikan diri dengan kebiasaan warga lama karena mereka yang datang belakangan.',
          'Mengundang perwakilan kedua pihak bermusyawarah untuk mendengarkan keluhan masing-masing dan menyepakati cara pengumuman kegiatan.',
        ],
        scores: [3, 5, 1, 2, 4],
        optionNotes: [
          'Memperbaiki pengumuman, tetapi ketegangan dan rasa saling curiga dibiarkan.',
          'Musyawarah yang adil, solusi bersama, dan tindak lanjut agar penghuni baru terlibat.',
          'Menghindar sehingga ketegangan antarwarga berlarut.',
          'Memihak warga lama dan mengabaikan keluhan penghuni baru.',
          'Adil dan mempertemukan kedua pihak, tetapi tanpa langkah lanjutan untuk membaur.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: dua kelompok warga saling menyalahkan, dan masing-masing punya alasan yang masuk akal. Kamu perlu menengahi tanpa memihak.',
          trickId: 'sosial-budaya:menengahi-santun',
        },
        {
          text: 'Coret C (skor 1) karena "tidak ikut campur" membiarkan ketegangan, dan D (skor 2) karena memihak warga lama tanpa mendengar penghuni baru.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [2, 3],
        },
        {
          text: 'A memperbaiki pengumuman, tetapi sengaja tidak membahas keluhan. Hubungan kedua kelompok belum dipulihkan (skor 3).',
          trickId: 'tkp-pola-5-poin:semua-pihak',
          eliminate: [0],
        },
        {
          text: 'B dan E sama-sama mengajak musyawarah. B menambahkan tindak lanjut: mengajak penghuni baru terlibat pada kerja bakti berikutnya agar benar-benar membaur. B bernilai 5, E bernilai 4.',
          trickId: 'tkp-pola-5-poin:tindak-lanjut',
          eliminate: [4],
          revealScores: true,
        },
      ],
      takeaway: 'Gesekan antarwarga diselesaikan lewat musyawarah yang mendengar semua pihak, lalu ditindaklanjuti dengan kegiatan bersama.',
    },
  ],
  videos: [
    { title: '15 latihan soal TKP HOTS beserta pembahasannya', channel: 'Fandi AP', url: 'https://www.youtube.com/watch?v=vMX5GNBEbuw' },
    { title: 'Fokus TKP: materi dan konsep dasar', channel: 'Dhedi R Ghazali', url: 'https://www.youtube.com/watch?v=Gm9m3DJbCPM' },
  ],
}

export default mod
