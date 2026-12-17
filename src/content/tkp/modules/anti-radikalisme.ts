import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'anti-radikalisme',
  intro: [
    'Menurut Kepmen PANRB Nomor 321 Tahun 2024, aspek anti radikalisme menjaring pengetahuan, kecenderungan sikap, dan tindakan saat menghadapi situasi yang melibatkan paham yang bertentangan dengan Pancasila. Situasinya bisa berupa ajakan, unggahan provokatif, ujaran kebencian, atau sikap intoleran di kantor, lingkungan tempat tinggal, maupun media sosial.',
    'Setiap opsi bernilai 1–5 dan soal kosong bernilai 0. Opsi bernilai tinggi menolak kekerasan dengan tegas, setia pada Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika, meluruskan dengan santun, lalu melapor lewat jalur resmi seperti atasan, unit kepatuhan, aparat berwenang, atau fitur pelaporan platform. Opsi bernilai rendah membiarkan, ikut menyebarkan, berdebat kasar, atau main hakim sendiri.',
    'Pola pikir intinya: tegas pada gagasannya, santun pada orangnya. Radikalisme dilawan dengan sikap moderat, toleran, dan kritis terhadap konten provokatif, serta tindakan lewat jalur yang sah, bukan dengan kebencian terhadap kelompok tertentu.',
  ],
  tricks: [
    {
      id: 'anti-radikalisme:tolak-kekerasan',
      title: 'Tolak kekerasan dengan tegas',
      summary: 'Ajakan atau pembenaran kekerasan dan paham yang bertentangan dengan Pancasila ditolak dengan tegas sejak awal, apa pun kemasannya.',
      points: [
        'Tolak sejak awal; jangan "ikut dulu untuk melihat-lihat" atau hadir "karena penasaran".',
        'Jauhi kegiatan yang membenarkan kekerasan terhadap pihak yang berbeda pandangan.',
        'Bila ada rencana kekerasan atau perekrutan yang terorganisasi, laporkan kepada aparat berwenang.',
      ],
      example: 'Rekan memuji aksi perusakan fasilitas umum sebagai bentuk perjuangan: menyatakan tidak setuju dengan santun dan menjelaskan dampaknya bernilai lebih tinggi daripada diam atau ikut memuji.',
      pitfall: 'Membalas kekerasan atau kebencian dengan cara yang sama, misalnya main hakim sendiri. Itu tetap bernilai rendah.',
    },
    {
      id: 'anti-radikalisme:luruskan-lapor',
      title: 'Luruskan dengan santun, lalu lapor',
      summary: 'Paham atau ajakan yang menyimpang diluruskan dengan santun dan berbasis fakta, lalu dilaporkan lewat jalur resmi bila berlanjut atau membahayakan.',
      formula: 'Luruskan secara santun → laporkan lewat jalur resmi',
      points: [
        'Ajak bicara secara pribadi dan santun; hindari debat kusir di depan umum.',
        'Gunakan rujukan yang sah, seperti Pancasila, UUD 1945, dan informasi resmi pemerintah.',
        'Jalur resmi: atasan atau unit kepatuhan di kantor, aparat berwenang di masyarakat, dan fitur pelaporan di platform digital.',
        'Simpan bukti seperlunya, misalnya tangkapan layar, untuk mendukung laporan.',
      ],
      example: 'Peserta pelatihan membagikan selebaran yang menolak Pancasila: mengajaknya berdialog dengan santun, lalu melapor kepada panitia bila ia tetap menyebarkannya.',
      pitfall: 'Main hakim sendiri, misalnya mempermalukan pelaku di media sosial. Niatnya membela negara, tetapi caranya tidak sah.',
    },
    {
      id: 'anti-radikalisme:setia-pancasila',
      title: 'Setia pada empat konsensus dasar',
      summary: 'Pegangan setiap ASN adalah Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika; opsi yang menggoyahkan salah satunya bernilai rendah.',
      points: [
        'Pancasila adalah dasar negara; ajakan untuk menggantinya ditolak.',
        'Bersikap netral dan objektif dalam tugas, tanpa membawa paham kelompok ke dalam pelayanan.',
        'Tunjukkan kesetiaan lewat tindakan nyata: melayani semua warga secara setara dan menjaga persatuan.',
      ],
      example: 'Dalam rapat, ada usulan agar layanan diprioritaskan hanya bagi warga dari golongan tertentu: menolak dan mengingatkan bahwa ASN melayani semua warga secara setara bernilai tinggi.',
      pitfall: 'Mengira kesetiaan cukup ditunjukkan lewat simbol atau seremoni. Yang dinilai adalah sikap dan tindakan saat menghadapi situasi nyata.',
    },
    {
      id: 'anti-radikalisme:moderat-toleran',
      title: 'Moderat, toleran, dan kritis',
      summary: 'Hadapi konten dan ajakan provokatif dengan kepala dingin: saring informasinya, jangan terpancing, dan tetap hormati kelompok yang berbeda.',
      points: [
        'Cek sumber dan konteks utuh sebelum bereaksi; konten provokatif sering dipotong atau dipelintir.',
        'Jangan ikut menyebarkan atau membalas dengan ujaran kebencian.',
        'Yang ditolak adalah paham dan ajakannya; jangan menggeneralisasi satu kelompok sebagai masalah.',
      ],
      example: 'Rekan mengajak menjauhi warga yang berbeda keyakinan: menolak ajakan itu serta tetap bergaul dan bekerja sama dengan semua warga bernilai tinggi.',
      pitfall: 'Melawan konten intoleran dengan membenci kelompok lain. Itu hanya memindahkan intoleransi ke arah sebaliknya.',
    },
  ],
  examples: [
    {
      id: 'anti-radikalisme-contoh-1',
      title: 'Ajakan menolak Pancasila di grup kantor',
      question: {
        kind: 'tkp',
        stem: 'Anda staf di kantor kecamatan. Seorang rekan beberapa kali membagikan tulisan di grup percakapan kantor yang menyebut Pancasila sudah tidak layak menjadi dasar negara, dan mengajak anggota grup mendukung gagasan tersebut. Sebagian anggota mulai menanggapi dengan setuju. Tindakan Anda ...',
        options: [
          'Melaporkan unggahan tersebut kepada atasan atau unit kepatuhan disertai tangkapan layarnya.',
          'Membiarkannya karena setiap orang berhak berpendapat dan Anda tidak ingin suasana kantor menjadi tidak nyaman.',
          'Keluar dari grup percakapan kantor agar tidak lagi terpapar tulisan-tulisan yang membuat Anda tidak nyaman.',
          'Mengingatkan rekan itu secara pribadi dan santun bahwa Pancasila adalah dasar negara yang sah, lalu melaporkan unggahannya kepada atasan atau unit kepatuhan.',
          'Membalas di grup bahwa Anda tidak setuju dan meminta rekan itu berhenti mengunggah tulisan semacam itu.',
        ],
        scores: [4, 1, 2, 5, 3],
        optionNotes: [
          'Jalur resmi sudah tepat, tetapi tanpa upaya meluruskan rekan secara langsung.',
          'Membiarkan ajakan yang bertentangan dengan Pancasila menyebar di kantor.',
          'Mementingkan kenyamanan sendiri; masalahnya tetap berjalan.',
          'Meluruskan secara santun dan menindaklanjutinya lewat jalur resmi.',
          'Berani menolak, tetapi berpotensi memicu debat terbuka dan tanpa pelaporan.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: yang menyebarkan adalah rekan sendiri, dan sebagian anggota mulai setuju. Ini bukan sekadar beda pendapat, melainkan ajakan menolak dasar negara di lingkungan kerja ASN.',
          trickId: 'anti-radikalisme:setia-pancasila',
        },
        {
          text: 'Coret B (skor 1) yang "membiarkan" dengan dalih kebebasan berpendapat, dan C (skor 2) yang keluar dari grup demi kenyamanan sendiri.',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [1, 2],
        },
        {
          text: 'E berani menolak secara terbuka, tetapi berisiko memicu debat di grup dan tidak ada laporan ke jalur resmi (skor 3).',
          trickId: 'tkp-pola-5-poin:sesuai-aturan',
          eliminate: [4],
        },
        {
          text: 'A dan D sama-sama melapor lewat jalur resmi. D lebih dulu mengingatkan rekan secara pribadi dan santun, sehingga upaya meluruskan dan melapor berjalan bersamaan. D bernilai 5, A bernilai 4.',
          trickId: 'anti-radikalisme:luruskan-lapor',
          eliminate: [0],
          revealScores: true,
        },
      ],
      takeaway: 'Tegas pada gagasannya, santun pada orangnya: luruskan secara pribadi, lalu laporkan lewat jalur resmi.',
    },
    {
      id: 'anti-radikalisme-contoh-2',
      title: 'Kelompok diskusi tertutup yang membenarkan kekerasan',
      question: {
        kind: 'tkp',
        stem: 'Seorang kenalan di lingkungan tempat tinggal Anda mengajak Anda mengikuti kelompok diskusi tertutup. Setelah dua kali hadir, Anda mendapati materinya membenarkan kekerasan terhadap pihak yang berbeda pandangan dan mendorong penggantian dasar negara. Anda juga diminta mengajak rekan kerja untuk bergabung. Sikap Anda ...',
        options: [
          'Mengikuti pertemuan berikutnya dan mengajak rekan kerja agar hubungan dengan kenalan tersebut tetap terjaga.',
          'Berhenti hadir secara perlahan tanpa memberi alasan agar tidak menyinggung kenalan tersebut.',
          'Menolak ajakan itu dengan tegas, berhenti hadir, lalu melaporkan kegiatan tersebut kepada aparat berwenang.',
          'Menghadiri beberapa pertemuan lagi untuk memahami pandangan kelompok itu lebih jauh sebelum menentukan sikap.',
          'Menolak ajakan itu dengan tegas, menyampaikan bahwa Anda tidak sependapat dengan materinya, dan berhenti menghadiri pertemuan kelompok tersebut.',
        ],
        scores: [1, 3, 5, 2, 4],
        optionNotes: [
          'Ikut terlibat dan malah membantu menyebarkan paham yang membenarkan kekerasan.',
          'Menjauh, tetapi tanpa penolakan tegas dan tanpa melapor.',
          'Tegas menolak, memutus keterlibatan, dan melapor lewat jalur resmi.',
          'Membuka diri pada paparan paham kekerasan dengan dalih ingin memahami.',
          'Tegas menolak dan berhenti hadir, tetapi kegiatan berbahaya itu tidak dilaporkan.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: menjaga hubungan baik dengan kenalan versus kegiatan yang membenarkan kekerasan dan merekrut anggota baru. Ini sudah membahayakan, bukan lagi sekadar beda pendapat.',
          trickId: 'anti-radikalisme:tolak-kekerasan',
        },
        {
          text: 'Coret A (skor 1) karena tetap hadir dan ikut merekrut rekan, serta D (skor 2) karena tetap hadir dengan dalih ingin memahami lebih jauh.',
          trickId: 'tkp-pola-5-poin:eliminasi-bertahap',
          eliminate: [0, 3],
        },
        {
          text: 'B terdengar hati-hati, tetapi menjauh diam-diam tanpa penolakan tegas dan tanpa melapor (skor 3).',
          trickId: 'tkp-pola-5-poin:kata-jebakan',
          eliminate: [1],
        },
        {
          text: 'C dan E sama-sama menolak dengan tegas dan berhenti hadir. Namun, hanya C yang melaporkan kegiatan itu kepada aparat berwenang sehingga orang lain tidak ikut terjerat. C bernilai 5, E bernilai 4.',
          trickId: 'anti-radikalisme:luruskan-lapor',
          eliminate: [4],
          revealScores: true,
        },
      ],
      takeaway: 'Ajakan yang membenarkan kekerasan ditolak tegas sejak awal, lalu dilaporkan kepada aparat berwenang.',
    },
    {
      id: 'anti-radikalisme-contoh-3',
      title: 'Video potongan yang memancing kebencian',
      question: {
        kind: 'tkp',
        stem: 'Di media sosial, Anda melihat video pendek yang tampak dipotong sehingga seolah-olah seorang tokoh menghina kelompok lain. Kolom komentarnya dipenuhi ujaran kebencian dan ajakan membalas, dan beberapa kerabat Anda sudah ikut membagikannya. Tindakan Anda ...',
        options: [
          'Melaporkan video tersebut melalui fitur pelaporan platform tanpa ikut membagikannya.',
          'Ikut membagikan video tersebut dengan menambahkan peringatan agar pengikut Anda waspada terhadap kelompok yang dimaksud.',
          'Melanjutkan aktivitas tanpa ikut membagikan atau mengomentari video tersebut karena konten seperti ini biasanya akan reda dengan sendirinya setelah beberapa hari.',
          'Menulis komentar keras yang membalas para pengguna penyebar kebencian agar mereka jera.',
          'Mencari konteks utuh dari sumber tepercaya tanpa membagikan video itu, melaporkannya lewat fitur pelaporan, lalu mengingatkan kerabat dengan santun.',
        ],
        scores: [4, 1, 3, 2, 5],
        optionNotes: [
          'Langkah resmi yang tepat, tetapi kerabat yang sudah membagikan tidak diingatkan.',
          'Ikut menyebarkan konten provokatif dan menggeneralisasi satu kelompok.',
          'Tidak ikut menyebarkan, tetapi pasif dan membiarkan konten terus beredar.',
          'Melawan kebencian dengan kebencian sehingga suasana makin panas.',
          'Kritis terhadap konten, melapor lewat platform, dan meluruskan orang terdekat dengan santun.',
        ],
      },
      steps: [
        {
          text: 'Dilemanya: konten provokatif sedang ramai dan orang terdekat ikut menyebarkannya. Kuncinya tetap kritis dan tidak terpancing, apalagi sampai menyalahkan satu kelompok.',
          trickId: 'anti-radikalisme:moderat-toleran',
        },
        {
          text: 'Coret B (skor 1) karena ikut menyebarkan dan menggeneralisasi satu kelompok, serta D (skor 2) karena membalas kebencian dengan komentar keras.',
          trickId: 'tkp-pola-5-poin:eliminasi-bertahap',
          eliminate: [1, 3],
        },
        {
          text: 'C paling panjang dan tidak ikut menyebarkan, dan itu sudah benar. Namun, sikapnya pasif: konten dibiarkan terus beredar dan memengaruhi orang lain (skor 3).',
          trickId: 'tkp-pola-5-poin:proaktif',
          eliminate: [2],
        },
        {
          text: 'A dan E sama-sama tidak membagikan dan melapor lewat fitur platform. E juga mengecek konteks utuh dan mengingatkan kerabat dengan santun, sehingga penyebaran di lingkaran terdekat ikut terhenti. E bernilai 5, A bernilai 4.',
          trickId: 'anti-radikalisme:luruskan-lapor',
          eliminate: [0],
          revealScores: true,
        },
      ],
      takeaway: 'Konten provokatif dihadapi dengan kepala dingin: jangan sebarkan, cek konteksnya, laporkan, dan ingatkan orang terdekat.',
    },
  ],
  videos: [
    { title: '15 latihan soal TKP HOTS beserta pembahasannya', channel: 'Fandi AP', url: 'https://www.youtube.com/watch?v=vMX5GNBEbuw' },
    { title: 'Fokus TKP: materi dan konsep dasar', channel: 'Dhedi R Ghazali', url: 'https://www.youtube.com/watch?v=Gm9m3DJbCPM' },
  ],
}

export default mod
