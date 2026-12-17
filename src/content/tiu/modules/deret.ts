import type { ModuleContent } from '../../types'

const mod: ModuleContent = {
  id: 'deret',
  intro: [
    'Deret angka termasuk kemampuan numerik dalam kisi-kisi TIU SKD 2024 (Kepmen PANRB Nomor 321 Tahun 2024). Kamu diberi barisan angka, kadang juga huruf, lalu diminta melanjutkan suku berikutnya atau mengisi suku yang hilang. Polanya bisa sederhana, bisa juga gabungan dua pola.',
    'Supaya tidak menebak-nebak, periksa pola dengan urutan tetap: selisih tetap → selisih bertingkat → kali atau kali-tambah → selang-seling → pangkat dan bilangan khusus. Urutan ini dimulai dari pola yang paling sering muncul, sehingga sebagian besar soal sudah selesai di dua atau tiga langkah pertama.',
    'Tulis selisih di bawah deret pada kertas buram; jangan hanya menghitung di kepala. Untuk deret huruf, ubah dulu huruf menjadi angka dengan patokan E-J-O-T-Y, lalu kerjakan seperti deret angka.',
  ],
  tricks: [
    {
      id: 'deret:selisih',
      title: 'Langkah 1: selisih tetap',
      summary:
        'Tulis selisih antarsuku di bawah deret. Jika selisihnya sama, suku berikutnya tinggal ditambah (atau dikurangi) selisih itu.',
      points: [
        'Kurangkan setiap suku dari suku sesudahnya dan tulis hasilnya di celah antara kedua suku.',
        'Selisih tetap berarti deret aritmetika; selisih boleh negatif untuk deret yang turun.',
        'Untuk suku yang jauh (misalnya suku ke-20), pakai rumus, jangan menulis semua suku.',
        'Jika selisihnya tidak tetap, simpan baris selisih itu karena akan dipakai di langkah 2.',
      ],
      formula: 'Un = a + (n − 1) × b   (a = suku pertama, b = selisih)',
      example: '7, 11, 15, 19, ... → selisih +4 → suku berikutnya 23; suku ke-20 = 7 + 19 × 4 = 83.',
      pitfall: 'Suku ke-n memakai (n − 1) kali selisih, bukan n kali: suku ke-20 di atas adalah 83, bukan 7 + 20 × 4 = 87.',
    },
    {
      id: 'deret:bertingkat',
      title: 'Langkah 2: selisih bertingkat',
      summary:
        'Jika selisih pertama tidak tetap, cari pola pada baris selisih itu sendiri: selisih lagi (tingkat dua), kelipatan, atau barisan yang sudah dikenal.',
      points: [
        'Tulis baris selisih kedua di bawah baris selisih pertama.',
        'Baris selisih bisa naik tetap (1, 3, 5, 7), berlipat (2, 4, 8, 16), atau berupa bilangan prima (2, 3, 5, 7).',
        'Kerjakan dari baris paling bawah ke atas: tentukan selisih berikutnya dulu, baru tambahkan ke suku terakhir.',
      ],
      example: '3, 4, 7, 12, 19, ... → selisih 1, 3, 5, 7 (naik 2) → selisih berikutnya 9 → suku berikutnya 28.',
      pitfall: 'Jangan menambahkan selisih terakhir yang lama (19 + 7 = 26). Tentukan dulu selisih barunya (9), baru jumlahkan.',
    },
    {
      id: 'deret:kali-tambah',
      title: 'Langkah 3: kali, bagi, atau kali lalu tambah',
      summary:
        'Jika deret naik (atau turun) makin cepat, cek perbandingan antarsuku: kali tetap, bagi tetap, atau gabungan kali lalu tambah/kurang.',
      points: [
        'Bagi setiap suku dengan suku sebelumnya; hasil bagi yang tetap berarti pola kali (deret geometri).',
        'Jika hasil baginya hampir tetap (sekitar 2 atau 3), coba pola ×2 + c, ×2 − c, atau ×3 + c.',
        'Baris selisih yang ikut berlipat (×2, ×3) adalah tanda kuat pola kali-tambah.',
        'Pola juga bisa bergantian, misalnya ×2, +3, ×2, +3.',
      ],
      formula: 'suku berikutnya = k × suku sebelumnya + c',
      example: '1, 4, 13, 40, ... → ×3 + 1 → suku berikutnya 121.',
      pitfall:
        'Hasil bagi yang tidak bulat (13 : 4) bukan berarti polanya bukan kali. Cek bentuk ×k + c sebelum pindah ke langkah berikutnya.',
    },
    {
      id: 'deret:selang-seling',
      title: 'Langkah 4: selang-seling',
      summary:
        'Jika selisihnya kacau dan deretnya naik dan turun bergantian, pisahkan suku ganjil (ke-1, 3, 5, ...) dan suku genap (ke-2, 4, 6, ...). Biasanya setiap kelompok punya pola sederhana.',
      points: [
        'Tanda khas: tanda selisih berganti-ganti (+, −, +, −) atau tampak dua "jalur" angka yang besarnya berbeda.',
        'Beri tanda berbeda untuk suku ganjil dan suku genap di kertas buram.',
        'Tentukan posisi suku yang ditanya (ganjil atau genap), lalu lanjutkan kelompok yang sesuai.',
        'Jika dua kelompok belum berpola, coba tiga kelompok (suku ke-1, 4, 7, ...).',
      ],
      example: '4, 20, 7, 18, 10, 16, ... → ganjil 4, 7, 10 (+3) dan genap 20, 18, 16 (−2) → suku ke-7 = 13.',
      pitfall: 'Kesalahan paling sering adalah melanjutkan kelompok yang salah. Hitung posisi suku yang ditanya sebelum menghitung nilainya.',
    },
    {
      id: 'deret:pangkat',
      title: 'Langkah 5: pangkat dan bilangan khusus',
      summary:
        'Jika empat langkah sebelumnya gagal, cocokkan suku-sukunya dengan bilangan kuadrat, kubik, prima, atau pola Fibonacci (setiap suku adalah jumlah dua suku sebelumnya).',
      points: [
        'Hafalkan kuadrat 1–20 (1, 4, 9, ..., 400) dan kubik 1–10 (1, 8, 27, ..., 1.000).',
        'Cek bentuk n² ± c atau n³ ± c: deret 2, 5, 10, 17, 26 adalah n² + 1.',
        'Fibonacci: setiap suku adalah jumlah dua suku sebelumnya; variannya bisa jumlah tiga suku.',
        'Bilangan prima: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, ...',
      ],
      formula: 'n² ± c   |   n³ ± c   |   suku = jumlah dua suku sebelumnya',
      example: '2, 5, 7, 12, 19, 31, ... → setiap suku = jumlah dua suku sebelumnya → 19 + 31 = 50.',
      pitfall:
        'Pola Fibonacci tampak seperti selisih acak. Sebelum menyerah, jumlahkan dua suku berurutan dan bandingkan dengan suku sesudahnya.',
    },
    {
      id: 'deret:huruf-ejoty',
      title: 'Deret huruf: patokan E-J-O-T-Y',
      summary:
        'Ubah huruf menjadi nomor urut alfabet (A = 1 sampai Z = 26) dengan patokan E = 5, J = 10, O = 15, T = 20, Y = 25, lalu kerjakan seperti deret angka.',
      points: [
        'Hitung dari patokan terdekat: M = O − 2 = 13, R = T − 2 = 18, W = Y − 2 = 23.',
        'Tulis angkanya di bawah setiap huruf, lalu pakai urutan pengecekan yang sama (selisih, bertingkat, kali, selang-seling, pangkat).',
        'Jika hitungan melewati 26, kurangi 26 (sesudah Z kembali ke A).',
        'Ubah angka hasil akhir kembali menjadi huruf sebelum mencocokkan opsi.',
      ],
      formula: 'E-J-O-T-Y = 5-10-15-20-25',
      example: 'C, F, I, L, ... → 3, 6, 9, 12 (+3) → 15 = O.',
      pitfall: 'Salah hitung satu huruf saja merusak seluruh pola. Selalu hitung dari patokan terdekat, jangan dari A.',
    },
  ],
  examples: [
    {
      id: 'deret-contoh-1',
      title: 'Deret naik-turun: pisahkan ganjil dan genap',
      question: {
        kind: 'mcq',
        stem: 'Suku berikutnya dari deret 5, 30, 8, 26, 11, 22, 14, ... adalah ....',
        options: ['17', '18', '19', '22', '26'],
        answer: 1,
      },
      steps: [
        {
          text: 'Tulis selisihnya: +25, −22, +18, −15, +11, −8. Selisihnya tidak tetap dan tandanya berganti-ganti (naik, turun, naik, ...). Deret yang naik dan turun bergantian seperti ini paling cepat diselesaikan dengan selang-seling.',
          trickId: 'deret:selisih',
        },
        {
          text: 'Pisahkan suku ganjil dan genap. Suku ke-1, 3, 5, 7: 5, 8, 11, 14 (naik 3). Suku ke-2, 4, 6: 30, 26, 22 (turun 4).',
          trickId: 'deret:selang-seling',
        },
        {
          text: 'Yang ditanya suku ke-8, yaitu anggota kelompok genap yang terus turun. Jadi hasilnya harus di bawah 22. Coret D (22) dan E (26).',
          trickId: 'deret:selang-seling',
          eliminate: [3, 4],
        },
        {
          text: 'Suku ke-8 = 22 − 4 = 18. Opsi A (17) adalah jebakan karena melanjutkan kelompok ganjil (14 + 3), sedangkan C (19) tidak cocok dengan pola kelompok mana pun. Jawabannya B.',
          eliminate: [0, 2],
          answer: 1,
        },
      ],
      takeaway: 'Selisih yang tandanya berganti-ganti berarti selang-seling: pisahkan suku ganjil dan genap, lalu cek posisi suku yang ditanya.',
    },
    {
      id: 'deret-contoh-2',
      title: 'Selisih berlipat: pola kali lalu tambah',
      question: {
        kind: 'mcq',
        stem: 'Suku berikutnya dari deret 2, 7, 17, 37, 77, ... adalah ....',
        options: ['80', '117', '151', '154', '157'],
        answer: 4,
      },
      steps: [
        {
          text: 'Selisihnya 5, 10, 20, 40: tidak tetap dan terus membesar, jadi selisih berikutnya mestinya lebih dari 40 dan suku berikutnya lebih dari 77 + 40 = 117. Coret A (80, itu selisih berikutnya, bukan sukunya) dan B (117, selisih 40 dipakai ulang).',
          trickId: 'deret:selisih',
          eliminate: [0, 1],
        },
        {
          text: 'Lihat baris selisihnya: 5, 10, 20, 40 berlipat dua (selisih bertingkat). Selisih berikutnya 80, sehingga suku berikutnya 77 + 80 = 157. Coret C (151) dan D (154).',
          trickId: 'deret:bertingkat',
          eliminate: [2, 3],
        },
        {
          text: 'Selisih yang berlipat dua menandakan pola kali-tambah. Cek: 2 × 2 + 3 = 7, 7 × 2 + 3 = 17, 17 × 2 + 3 = 37, 37 × 2 + 3 = 77, dan 77 × 2 + 3 = 157. Opsi C dan D tadi adalah jebakan bagi yang memakai ×2 − 3 atau lupa menambah 3. Jawabannya E.',
          trickId: 'deret:kali-tambah',
          answer: 4,
        },
      ],
      takeaway: 'Baris selisih yang berlipat ×2 berarti pola ×2 + c; cara bertingkat dan cara kali-tambah saling mengecek.',
    },
    {
      id: 'deret-contoh-3',
      title: 'Deret huruf dengan patokan E-J-O-T-Y',
      question: {
        kind: 'mcq',
        stem: 'Huruf berikutnya dari deret D, F, I, M, R, ... adalah ....',
        options: ['U', 'V', 'W', 'X', 'Y'],
        answer: 3,
      },
      steps: [
        {
          text: 'Ubah huruf ke angka dengan patokan E-J-O-T-Y (5-10-15-20-25): D = E − 1 = 4, F = E + 1 = 6, I = J − 1 = 9, M = O − 2 = 13, dan R = T − 2 = 18.',
          trickId: 'deret:huruf-ejoty',
        },
        {
          text: 'Selisihnya 2, 3, 4, 5, jadi tidak tetap. Mengulang selisih 5 memberi 18 + 5 = 23 = W; itu jebakan. Coret C (W).',
          trickId: 'deret:selisih',
          eliminate: [2],
        },
        {
          text: 'Baris selisih naik 1 setiap langkah (selisih bertingkat), sehingga selisih berikutnya 6 dan sukunya 18 + 6 = 24. Coret A (U = 21) dan B (V = 22) yang terlalu kecil.',
          trickId: 'deret:bertingkat',
          eliminate: [0, 1],
        },
        {
          text: 'Dari patokan Y = 25, angka 24 adalah X. Coret E (Y = 25); jawabannya D.',
          trickId: 'deret:huruf-ejoty',
          eliminate: [4],
          answer: 3,
        },
      ],
      takeaway: 'Ubah huruf ke angka lewat E-J-O-T-Y, selesaikan sebagai deret angka, lalu ubah kembali ke huruf.',
    },
  ],
  videos: [
    {
      title: 'Trik cepat mengerjakan soal TIU SKD',
      channel: 'Mantappu Academy (Jerome Polin)',
      url: 'https://www.youtube.com/watch?v=T41n4ynxwzs',
    },
  ],
}

export default mod
