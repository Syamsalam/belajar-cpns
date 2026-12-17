import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'analitis',
  intro: [
    'Soal penalaran analitis memberi beberapa syarat tentang posisi, urutan, atau peringkat sejumlah orang atau benda, lalu menanyakan susunan yang benar atau fakta yang pasti. Contohnya lima orang duduk berjajar, enam orang mengelilingi meja bundar, atau urutan nilai beberapa peserta.',
    'Kecepatan di soal ini datang dari urutan kerja yang rapi: mulai dari syarat yang paling mengikat, gambar kotak posisi di kertas buram, lalu uji opsi bila kemungkinannya masih banyak. Jangan mencoba menyimpan seluruh susunan di kepala.',
  ],
  tricks: [
    {
      id: 'analitis:syarat-pasti',
      title: 'Mulai dari syarat pasti',
      summary: 'Baca semua syarat, lalu pakai lebih dulu syarat yang langsung mengunci posisi (misalnya "Eko di kursi nomor 3") sebelum syarat yang masih longgar.',
      points: [
        'Urutan pemakaian syarat: posisi tetap → pasangan yang harus berdampingan → urutan relatif ("di sebelah kiri", "lebih tinggi") → larangan ("tidak bersebelahan").',
        'Gabungkan syarat yang menyebut orang yang sama; dua syarat tentang satu orang sering langsung mengunci posisinya.',
        'Tulis syarat sebagai simbol singkat: "Dewi tepat di kanan Candra" → CD; "Bunga di ujung" → B = 1 atau 5.',
        'Bedakan "tepat di sebelah kiri" (berdampingan langsung) dan "di sebelah kiri" (boleh berjarak).',
      ],
      pitfall: 'Menyamakan "di sebelah kiri" dengan "tepat di sebelah kiri". Yang pertama boleh berjarak beberapa kursi.',
    },
    {
      id: 'analitis:gambar-kotak',
      title: 'Gambar kotak posisi',
      summary: 'Gambar kotak sebanyak posisi yang ada, isi yang sudah pasti, lalu catat kemungkinan sisanya. Susunan di kertas buram mudah diperiksa ulang.',
      points: [
        'Baris: gambar kotak bernomor dari kiri ke kanan. Peringkat: nomor 1 di paling atas.',
        'Meja bundar: tempatkan orang pertama di posisi bawah (arah jam 6) menghadap ke tengah, sehingga kanannya sama dengan kanan kertas.',
        'Bagi orang yang menghadap ke tengah meja bundar, kanan berarti berlawanan arah jarum jam dan kiri berarti searah jarum jam (dilihat dari atas).',
        'Jika ada dua kemungkinan, gambar dua baris kotak (kasus 1 dan kasus 2) lalu lanjutkan keduanya.',
      ],
      pitfall: 'Kiri-kanan tertukar pada meja bundar karena lupa bahwa orang di sisi atas menghadap ke bawah.',
    },
    {
      id: 'analitis:uji-opsi',
      title: 'Uji opsi terhadap syarat',
      summary: 'Jika susunan belum tunggal atau opsi berupa susunan lengkap, uji opsi terhadap syarat. Satu syarat bisa dicek ke semua opsi sekaligus.',
      points: [
        'Opsi berupa susunan lengkap: ambil satu syarat, cek ke kelima opsi, coret yang melanggar, lalu lanjut ke syarat berikutnya.',
        'Pertanyaan "pasti benar": opsi harus benar di SEMUA susunan yang sah. Satu susunan yang membantah sudah cukup untuk mencoret.',
        'Pertanyaan "mungkin benar": cukup ada satu susunan sah yang memenuhinya.',
        'Jika tersisa dua kasus, uji keduanya terhadap syarat yang belum dipakai.',
      ],
      pitfall: 'Berhenti setelah menemukan satu susunan, padahal ada susunan lain yang membuat jawabanmu tidak pasti.',
    },
  ],
  examples: [
    {
      id: 'analitis-contoh-1',
      title: 'Lima kursi berjajar',
      question: {
        kind: 'mcq',
        stem: 'Arif, Bunga, Candra, Dewi, dan Eko duduk berjajar pada kursi nomor 1 sampai 5 dari kiri ke kanan.\n• Eko duduk di kursi nomor 3.\n• Dewi duduk tepat di sebelah kanan Candra.\n• Bunga duduk di salah satu ujung.\n• Candra duduk di sebelah kiri Arif.\nSusunan duduk dari kursi nomor 1 sampai 5 adalah ....',
        options: [
          'Bunga, Arif, Eko, Candra, Dewi',
          'Candra, Dewi, Eko, Bunga, Arif',
          'Dewi, Candra, Eko, Arif, Bunga',
          'Candra, Dewi, Eko, Arif, Bunga',
          'Candra, Dewi, Arif, Eko, Bunga',
        ],
        answer: 3,
      },
      steps: [
        {
          text: 'Mulai dari syarat yang langsung mengunci posisi: Eko di kursi nomor 3. Opsi E menaruh Eko di kursi 4. Coret E.',
          trickId: 'analitis:syarat-pasti',
          eliminate: [4],
        },
        {
          text: 'Uji satu syarat ke semua opsi sekaligus. "Dewi tepat di sebelah kanan Candra" berarti urutannya Candra lalu Dewi. Opsi C justru berurutan Dewi, Candra. Coret C.',
          trickId: 'analitis:uji-opsi',
          eliminate: [2],
        },
        {
          text: '"Bunga di salah satu ujung": opsi B menaruh Bunga di kursi 4. Coret B.',
          trickId: 'analitis:uji-opsi',
          eliminate: [1],
        },
        {
          text: '"Candra di sebelah kiri Arif": pada opsi A, Candra di kursi 4 sedangkan Arif di kursi 2, jadi Candra justru di kanan Arif. Coret A. Opsi D memenuhi keempat syarat; dikerjakan dengan kotak pun hasilnya tunggal: Candra, Dewi, Eko, Arif, Bunga. Jawabannya D.',
          trickId: 'analitis:uji-opsi',
          eliminate: [0],
          answer: 3,
        },
      ],
      takeaway: 'Jika opsi berupa susunan lengkap, cek satu syarat ke kelima opsi sekaligus; setiap syarat biasanya mencoret satu opsi.',
    },
    {
      id: 'analitis-contoh-2',
      title: 'Enam orang di meja bundar',
      question: {
        kind: 'mcq',
        stem: 'Fajar, Gita, Hana, Indra, Joko, dan Kartika duduk mengelilingi meja bundar dengan enam kursi yang berjarak sama. Semuanya menghadap ke tengah meja.\n• Fajar duduk berhadapan dengan Hana.\n• Gita duduk tepat di sebelah kanan Fajar.\n• Joko duduk tepat di sebelah kiri Hana.\n• Indra tidak duduk bersebelahan dengan Fajar.\nSiapa yang duduk tepat di sebelah kanan Indra?',
        options: ['Fajar', 'Gita', 'Hana', 'Joko', 'Kartika'],
        answer: 4,
      },
      steps: [
        {
          text: 'Gambar lingkaran dengan enam kursi. Mulai dari syarat yang mengunci: tempatkan Fajar di kursi paling bawah (posisi jam 6) menghadap ke atas, lalu Hana yang berhadapan dengannya di kursi paling atas.',
          trickId: 'analitis:syarat-pasti',
        },
        {
          text: 'Fajar menghadap ke atas, jadi kanannya sama dengan kanan kertas: Gita di kursi kanan bawah. Hana menghadap ke bawah, jadi kirinya justru berada di sisi KANAN kertas: Joko di kursi kanan atas.',
          trickId: 'analitis:gambar-kotak',
        },
        {
          text: 'Tersisa kursi kiri bawah dan kiri atas untuk Indra dan Kartika. Uji kedua kemungkinan: kursi kiri bawah bersebelahan dengan Fajar, jadi Indra di kiri atas dan Kartika di kiri bawah. Tetangga Indra hanya Hana dan Kartika, sehingga Fajar, Gita, dan Joko dicoret.',
          trickId: 'analitis:uji-opsi',
          eliminate: [0, 1, 3],
        },
        {
          text: 'Indra di kiri atas menghadap ke tengah (ke arah kanan bawah). Kanannya adalah kursi kiri bawah, yaitu Kartika, sedangkan Hana berada di kirinya. Jawabannya E.',
          trickId: 'analitis:gambar-kotak',
          eliminate: [2],
          answer: 4,
        },
      ],
      takeaway: 'Di meja bundar, taruh orang pertama di posisi jam 6; bagi orang di sisi atas, kiri-kanannya terbalik terhadap kertas.',
    },
  ],
  videos: [
    {
      title: 'Mengerjakan soal CPNS TWK dan TIU secara langsung, termasuk penalaran analitis',
      channel: 'Ferry Irwandi',
      url: 'https://www.youtube.com/watch?v=sj_EVCRLQkE',
    },
  ],
}

export default mod
