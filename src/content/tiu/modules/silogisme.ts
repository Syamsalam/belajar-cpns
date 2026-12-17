import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'silogisme',
  intro: [
    'Silogisme menguji kemampuanmu menarik kesimpulan yang PASTI benar dari dua premis atau lebih. Premisnya memakai kuantor ("semua", "sebagian", "tidak ada") atau pernyataan bersyarat ("jika ... maka ..."), sedangkan pilihan jawabannya sering berisi kesimpulan yang terdengar masuk akal tetapi tidak dijamin oleh premis.',
    'Anggap premis selalu benar walaupun isinya terasa aneh, dan jangan memakai pengetahuan di luar soal. Cari istilah tengah yang menghubungkan kedua premis, cocokkan dengan pola yang sah, lalu coret opsi yang berpola tidak sah, memperluas cakupan, atau memuat hal baru.',
  ],
  tricks: [
    {
      id: 'silogisme:semua-semua',
      title: 'Semua–semua: rantai lurus',
      summary: 'Dua premis "semua" yang tersambung lewat istilah tengah menghasilkan kesimpulan "semua" dari ujung ke ujung.',
      formula: 'Semua A adalah B + Semua B adalah C ⇒ Semua A adalah C',
      points: [
        'Cari istilah tengah (B): istilah yang muncul di kedua premis dan hilang di kesimpulan.',
        'Rantai sah jika B menjadi predikat di premis pertama dan subjek di premis kedua: A → B → C.',
        'Salin subjek A beserta keterangannya persis seperti di premis; jangan diperluas atau dipersempit.',
        'Kesimpulan tidak boleh dibalik: "Semua C adalah A" tidak sah.',
      ],
      example: 'Semua perawat memakai seragam; semua yang memakai seragam mendapat kartu identitas ⇒ semua perawat mendapat kartu identitas.',
      pitfall: 'Memilih kesimpulan yang dibalik ("Semua C adalah A") atau yang menghapus keterangan pembatas pada subjek.',
    },
    {
      id: 'silogisme:semua-sebagian',
      title: 'Ada "sebagian", kesimpulan "sebagian"',
      summary: 'Jika salah satu premis memakai "sebagian", kesimpulan yang sah juga memakai "sebagian". Kesimpulan "semua" pasti melampaui isi premis.',
      formula: 'Semua A adalah B + Sebagian C adalah A ⇒ Sebagian C adalah B',
      points: [
        'Semua A adalah B + Sebagian C adalah A ⇒ Sebagian C adalah B.',
        'Semua A adalah B + Sebagian A adalah C ⇒ Sebagian C adalah B (sama dengan: sebagian B adalah C).',
        '"Sebagian X adalah Y" boleh dibalik menjadi "sebagian Y adalah X", sedangkan "semua" tidak boleh dibalik.',
        '"Sebagian" berarti paling sedikit satu, jadi "sebagian A adalah B" tidak menjamin "sebagian A bukan B".',
      ],
      example: 'Semua pemain inti berlatih pagi; sebagian pemain muda adalah pemain inti ⇒ sebagian pemain muda berlatih pagi.',
      pitfall: 'Memilih kesimpulan "semua" karena terdengar lebih tegas, atau menambahkan "sebagian ... tidak" yang tidak dijamin premis.',
    },
    {
      id: 'silogisme:tidak-ada',
      title: 'Premis negatif, kesimpulan negatif',
      summary: 'Jika ada premis "tidak ada", kesimpulan yang sah juga negatif: "tidak ada" atau "sebagian ... bukan". Sebaliknya, dua premis positif tidak pernah menghasilkan kesimpulan negatif.',
      formula: 'Semua A adalah B + Tidak ada B yang C ⇒ Tidak ada A yang C',
      points: [
        'Semua A adalah B + Tidak ada B yang C ⇒ Tidak ada A yang C.',
        'Tidak ada A yang B + Sebagian C adalah A ⇒ Sebagian C bukan B.',
        '"Tidak ada A yang B" boleh dibalik menjadi "tidak ada B yang A".',
        'Dua premis negatif tidak menghasilkan kesimpulan apa pun.',
      ],
      example: 'Semua pegawai magang adalah mahasiswa; tidak ada mahasiswa yang menerima gaji tetap ⇒ tidak ada pegawai magang yang menerima gaji tetap.',
      pitfall: 'Memilih kesimpulan positif padahal salah satu premisnya negatif, atau kesimpulan negatif padahal kedua premisnya positif.',
    },
    {
      id: 'silogisme:jika-maka',
      title: 'Jika–maka: ponens, tollens, rantai',
      summary: 'Pernyataan "jika p maka q" hanya bisa dipakai maju (dari p ke q) atau mundur lewat ingkaran (dari tidak q ke tidak p).',
      formula: 'p → q, p ⇒ q  |  p → q, ¬q ⇒ ¬p  |  p → q, q → r ⇒ p → r  |  p ∨ q, ¬p ⇒ q',
      points: [
        'Modus ponens: jika p maka q; p ⇒ q.',
        'Modus tollens: jika p maka q; tidak q ⇒ tidak p.',
        'Silogisme hipotetis: jika p maka q; jika q maka r ⇒ jika p maka r.',
        'Disjungsi: p atau q; tidak p ⇒ q.',
        'Tulis premis sebagai panah di kertas buram (p → q → r) agar arahnya tidak tertukar.',
      ],
      example: 'Jika lampu indikator menyala, mesin siap dipakai. Mesin tidak siap dipakai ⇒ lampu indikator tidak menyala (modus tollens).',
      pitfall: 'Membalik arah panah: dari "q terjadi" tidak bisa disimpulkan "p terjadi".',
    },
    {
      id: 'silogisme:jebakan-tidak-sah',
      title: 'Kenali pola tidak sah',
      summary: 'Pengecoh silogisme biasanya berupa pola yang terdengar logis tetapi tidak menjamin kesimpulannya. Hafalkan bentuknya agar cepat dicoret.',
      points: [
        'Menegaskan akibat: jika p maka q; q ⇒ p. TIDAK SAH.',
        'Mengingkari sebab: jika p maka q; tidak p ⇒ tidak q. TIDAK SAH.',
        'Tengah yang tidak terdistribusi: semua A adalah B; sebagian B adalah C ⇒ tidak ada kesimpulan pasti tentang A dan C.',
        'Dua premis "sebagian" atau dua premis negatif ⇒ tidak ada kesimpulan.',
        'Kesimpulan yang memuat hal baru di luar premis atau memperluas cakupan subjek selalu dicoret.',
      ],
      example: 'Jika hujan turun, jalan basah. Jalan basah ⇒ belum tentu hujan turun, karena jalan bisa saja baru disiram.',
      pitfall: 'Memilih kesimpulan yang "mungkin benar" atau sesuai pengalaman sehari-hari. Yang dicari adalah yang PASTI benar dari premis.',
    },
    {
      id: 'silogisme:negasi',
      title: 'Negasi & kesetaraan',
      summary: 'Negasi membalik nilai kebenaran: "semua" menjadi "sebagian ... bukan", "sebagian" menjadi "tidak ada", dan "dan" bertukar dengan "atau".',
      formula: '¬(p → q) ≡ p ∧ ¬q  |  p → q ≡ ¬q → ¬p ≡ ¬p ∨ q',
      points: [
        'Negasi "Semua A adalah B" adalah "Sebagian A bukan B".',
        'Negasi "Sebagian A adalah B" adalah "Tidak ada A yang B".',
        'Negasi "p dan q" adalah "tidak p atau tidak q"; negasi "p atau q" adalah "tidak p dan tidak q".',
        'Negasi "jika p maka q" adalah "p dan tidak q".',
        '"Jika p maka q" setara dengan "jika tidak q maka tidak p" dan dengan "tidak p atau q".',
      ],
      example: 'Negasi "Semua peserta hadir tepat waktu" adalah "Sebagian peserta tidak hadir tepat waktu".',
      pitfall: 'Menganggap negasi "semua A adalah B" sebagai "semua A bukan B". Pernyataan itu terlalu kuat.',
    },
  ],
  examples: [
    {
      id: 'silogisme-contoh-1',
      title: 'Rantai semua–semua',
      question: {
        kind: 'mcq',
        stem: 'Premis 1: Semua pegawai Puskesmas Sehati mengikuti pelatihan pertolongan pertama.\nPremis 2: Semua peserta pelatihan pertolongan pertama menerima sertifikat.\nKesimpulan yang sah adalah ....',
        options: [
          'Semua yang menerima sertifikat adalah pegawai Puskesmas Sehati.',
          'Sebagian pegawai Puskesmas Sehati tidak menerima sertifikat.',
          'Semua pegawai menerima sertifikat.',
          'Semua pegawai Puskesmas Sehati menerima sertifikat.',
          'Sebagian peserta pelatihan pertolongan pertama bukan pegawai Puskesmas Sehati.',
        ],
        answer: 3,
      },
      steps: [
        {
          text: 'Cari istilah tengah: "peserta pelatihan pertolongan pertama" muncul di kedua premis. Polanya Semua A (pegawai Puskesmas Sehati) adalah B (peserta pelatihan) dan Semua B adalah C (penerima sertifikat), sehingga kesimpulannya Semua A adalah C.',
          trickId: 'silogisme:semua-semua',
        },
        {
          text: 'Kedua premis positif, jadi kesimpulan berbentuk negatif tidak mungkin sah. Coret B dan E.',
          trickId: 'silogisme:tidak-ada',
          eliminate: [1, 4],
        },
        {
          text: 'A membalik kesimpulan menjadi "Semua C adalah A", padahal premis tidak melarang orang lain menerima sertifikat. C menghapus keterangan "Puskesmas Sehati" sehingga cakupannya melebar ke semua pegawai. Coret A dan C.',
          trickId: 'silogisme:jebakan-tidak-sah',
          eliminate: [0, 2],
        },
        {
          text: 'Tersisa D, yang menyalin subjek A persis lalu menyambungkannya ke C. Jawabannya D.',
          trickId: 'silogisme:semua-semua',
          answer: 3,
        },
      ],
      takeaway: 'Semua–semua menghasilkan "Semua A adalah C" dengan subjek yang disalin persis: tidak dibalik dan tidak diperluas.',
    },
    {
      id: 'silogisme-contoh-2',
      title: 'Premis "sebagian" menghasilkan "sebagian"',
      question: {
        kind: 'mcq',
        stem: 'Premis 1: Semua anggota paduan suara kantor berlatih setiap Jumat sore.\nPremis 2: Sebagian pegawai bagian keuangan adalah anggota paduan suara kantor.\nKesimpulan yang sah adalah ....',
        options: [
          'Semua pegawai bagian keuangan berlatih setiap Jumat sore.',
          'Sebagian pegawai bagian keuangan berlatih setiap Jumat sore.',
          'Sebagian pegawai bagian keuangan tidak berlatih setiap Jumat sore.',
          'Semua yang berlatih setiap Jumat sore adalah anggota paduan suara kantor.',
          'Tidak ada pegawai bagian keuangan yang berlatih setiap Jumat sore.',
        ],
        answer: 1,
      },
      steps: [
        {
          text: 'Petakan premisnya: Semua A (anggota paduan suara) adalah B (berlatih Jumat sore), dan Sebagian C (pegawai keuangan) adalah A. Ini pola Semua A adalah B + Sebagian C adalah A ⇒ Sebagian C adalah B.',
          trickId: 'silogisme:semua-sebagian',
        },
        {
          text: 'Ada premis "sebagian", jadi kesimpulannya juga "sebagian". A memakai "semua", padahal hanya sebagian pegawai keuangan yang dijamin ikut paduan suara. Coret A.',
          trickId: 'silogisme:semua-sebagian',
          eliminate: [0],
        },
        {
          text: 'Tidak ada premis negatif, jadi C dan E yang berbentuk negatif tidak sah; E bahkan bertentangan dengan pola yang benar. Coret C dan E.',
          trickId: 'silogisme:tidak-ada',
          eliminate: [2, 4],
        },
        {
          text: 'D membalik premis 1, padahal pernyataan "semua" tidak boleh dibalik. Coret D. Yang tersisa B: sebagian pegawai bagian keuangan berlatih setiap Jumat sore.',
          trickId: 'silogisme:jebakan-tidak-sah',
          eliminate: [3],
          answer: 1,
        },
      ],
      takeaway: 'Satu premis "sebagian" sudah cukup membuat kesimpulan ikut "sebagian".',
    },
    {
      id: 'silogisme-contoh-3',
      title: 'Jebakan arah pada rantai jika–maka',
      question: {
        kind: 'mcq',
        stem: 'Premis 1: Jika stok vaksin di puskesmas habis, jadwal imunisasi diundur.\nPremis 2: Jika jadwal imunisasi diundur, petugas mengirim pemberitahuan kepada orang tua.\nKesimpulan yang sah adalah ....',
        options: [
          'Jika petugas mengirim pemberitahuan kepada orang tua, stok vaksin di puskesmas habis.',
          'Jika stok vaksin di puskesmas tidak habis, petugas tidak mengirim pemberitahuan kepada orang tua.',
          'Jika petugas tidak mengirim pemberitahuan kepada orang tua, stok vaksin di puskesmas tidak habis.',
          'Stok vaksin di puskesmas habis dan petugas tidak mengirim pemberitahuan kepada orang tua.',
          'Jika jadwal imunisasi tidak diundur, stok vaksin di puskesmas habis.',
        ],
        answer: 2,
      },
      steps: [
        {
          text: 'Tulis sebagai panah: p (stok habis) → q (jadwal diundur) → r (pemberitahuan dikirim). Silogisme hipotetis memberi p → r: jika stok habis, petugas mengirim pemberitahuan.',
          trickId: 'silogisme:jika-maka',
        },
        {
          text: 'A berbentuk r → p (menegaskan akibat) dan B berbentuk ¬p → ¬r (mengingkari sebab). Keduanya terdengar wajar, tetapi tidak sah karena pemberitahuan bisa saja dikirim dengan alasan lain. Coret A dan B.',
          trickId: 'silogisme:jebakan-tidak-sah',
          eliminate: [0, 1],
        },
        {
          text: 'D berbentuk p ∧ ¬r, yaitu negasi dari p → r, sehingga bertentangan dengan premis. E (¬q → p) tidak dijamin premis: bisa saja jadwal tidak diundur dan stok pun tidak habis. Coret D dan E.',
          trickId: 'silogisme:negasi',
          eliminate: [3, 4],
        },
        {
          text: 'C berbentuk ¬r → ¬p, yaitu kontraposisi dari p → r, sehingga setara dan pasti benar. Jawabannya C.',
          trickId: 'silogisme:jika-maka',
          answer: 2,
        },
      ],
      takeaway: 'Dari p → r yang sah, hanya p → r dan ¬r → ¬p yang pasti benar; bentuk r → p dan ¬p → ¬r adalah jebakan.',
    },
  ],
  videos: [
    {
      title: 'Mengerjakan soal CPNS TWK dan TIU secara langsung, termasuk silogisme',
      channel: 'Ferry Irwandi',
      url: 'https://www.youtube.com/watch?v=sj_EVCRLQkE',
    },
  ],
}

export default mod
