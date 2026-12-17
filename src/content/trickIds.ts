import type { ModuleId } from '../lib/types'

/**
 * Single source of truth for trick ids. Module content must define exactly these tricks
 * (same ids), and bank questions / generators may only reference ids listed here.
 * The descriptions are guidance for the content author; the module file holds the full text.
 */
export const TRICK_REGISTRY: Record<ModuleId, Record<string, string>> = {
  // ===================== TWK =====================
  'twk-strategi': {
    'kalimat-tanya': 'Baca kalimat tanya terakhir dulu untuk tahu nilai yang diuji.',
    'coret-pasif-ekstrem': 'Coret opsi pasif (membiarkan/menunggu), ekstrem/anarkis, atau egois.',
    'info-di-luar-teks': 'Coret opsi yang menambah informasi yang tidak ada di soal.',
    'paling-konstitusional': 'Dari dua opsi tersisa, pilih yang paling sesuai hukum/konstitusi dan menuntaskan akar masalah.',
    'bukan-logika-tkp': 'TWK hanya punya satu jawaban bernilai 5; opsi yang "sopan" belum tentu benar.',
    'jangan-kosong': 'Tidak ada nilai minus: tebak setelah eliminasi, tandai ragu-ragu, jangan kosong.',
  },
  nasionalisme: {
    'kepentingan-nasional': 'Kepentingan bangsa di atas kepentingan pribadi, daerah, atau golongan.',
    'persatuan-keberagaman': 'Persatuan dalam keberagaman; menolak primordialisme dan chauvinisme.',
    'cinta-produk-budaya': 'Bangga dan memakai produk/budaya bangsa tanpa menutup diri dari dunia.',
    'tonggak-sejarah': 'Tonggak sejarah kebangsaan: Budi Utomo 1908, Sumpah Pemuda 1928, Proklamasi 1945.',
    'tangkal-hoaks': 'Menyikapi hoaks/provokasi yang memecah belah: cek sumber resmi, edukasi dengan fakta.',
  },
  integritas: {
    gratifikasi: 'Tolak gratifikasi; bila terlanjur diterima laporkan ke KPK/UPG paling lambat 30 hari kerja.',
    'konflik-kepentingan': 'Nyatakan konflik kepentingan dan mundur dari proses yang melibatkan keluarga/kerabat.',
    'jujur-tanpa-diawasi': 'Jujur dan taat aturan walau tidak ada yang mengawasi.',
    'tegur-lalu-lapor': 'Pelanggaran rekan: tegur langsung, laporkan lewat jalur resmi bila berlanjut.',
    'aturan-tidak-ditawar': 'Aturan tidak ditawar karena kasihan, kekeluargaan, atau tekanan atasan.',
  },
  'bela-negara': {
    'dasar-hukum': 'Hak dan kewajiban bela negara: UUD 1945 Pasal 27 ayat (3) dan Pasal 30 ayat (1).',
    'lima-nilai-dasar': 'Lima nilai dasar bela negara (UU 23/2019 Pasal 7 ayat 3).',
    'sesuai-profesi': 'Bela negara nonfisik: bekerja jujur dan unggul sesuai profesi, peduli lingkungan dan sesama.',
    'ancaman-nonmiliter': 'Mengenali ancaman militer, nonmiliter (narkoba, siber, ideologi), dan hibrida.',
  },
  'pilar-negara': {
    'empat-pilar': 'Empat pilar: Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika.',
    'sila-pengamalan': 'Memetakan perilaku ke sila Pancasila yang tepat.',
    'pasal-kunci': 'Pasal-pasal kunci UUD 1945 (Pasal 1, 27–28J, 29, 30, 31, 33, 34, 35–36B, 37).',
    'hierarki-peraturan': 'Hierarki peraturan perundang-undangan menurut UU 12/2011 Pasal 7 ayat (1).',
    'lembaga-negara': 'Kewenangan lembaga negara: MPR, DPR, DPD, Presiden, MA, MK, KY, BPK.',
  },
  'bahasa-negara': {
    'kedudukan-bahasa': 'Bahasa Indonesia sebagai bahasa persatuan (Sumpah Pemuda) dan bahasa negara (UUD Pasal 36, UU 24/2009).',
    'kalimat-efektif': 'Ciri kalimat efektif: kesepadanan, kehematan, kecermatan, kelogisan, kesejajaran.',
    'ide-pokok': 'Ide pokok: paragraf deduktif (awal), induktif (akhir), campuran (awal & akhir).',
    'kata-baku': 'Kata baku sesuai KBBI.',
    'ejaan-eyd': 'Ejaan EYD V: huruf kapital, tanda baca, penulisan kata depan dan imbuhan.',
  },

  // ===================== TIU =====================
  'tiu-strategi': {
    'sapu-cepat': 'Putaran pertama: kerjakan soal yang cepat dan pasti, tandai yang panjang.',
    'batas-waktu': 'Batas ±60 detik per soal: lewat dari itu, isi jawaban sementara + ragu-ragu.',
    'cek-perkiraan': 'Cek angka satuan dan perkiraan besar hasil untuk menggugurkan opsi.',
    'back-solving': 'Masukkan opsi jawaban ke soal bila menyusun persamaan terasa lama.',
    'kertas-buram': 'Tulis selisih/diagram/kotak di kertas buram, jangan hanya di kepala.',
  },
  analogi: {
    'kalimat-penghubung': 'Buat kalimat penghubung yang menjelaskan hubungan dua kata.',
    'jenis-hubungan': 'Kenali jenis hubungan: sinonim, antonim, fungsi, bagian, sebab-akibat, satuan, pelaku-alat, tempat, golongan, tingkatan.',
    'urutan-kategori': 'Samakan urutan dan kelas kata pada pasangan jawaban.',
    'perketat-hubungan': 'Bila lebih dari satu opsi cocok, buat kalimat yang lebih spesifik.',
  },
  silogisme: {
    'semua-semua': 'Semua A adalah B, semua B adalah C → semua A adalah C.',
    'semua-sebagian': 'Ada premis "sebagian" → kesimpulan juga "sebagian".',
    'tidak-ada': 'Premis negatif ("tidak ada") → kesimpulan negatif.',
    'jika-maka': 'Modus ponens, modus tollens, dan silogisme hipotetis.',
    'jebakan-tidak-sah': 'Pola tidak sah: menegaskan akibat, mengingkari sebab, dan "Semua A–B, sebagian B–C".',
    negasi: 'Negasi kuantor dan De Morgan: negasi "dan" menjadi "atau".',
  },
  analitis: {
    'syarat-pasti': 'Mulai dari syarat yang paling pasti/mengikat.',
    'gambar-kotak': 'Gambar kotak posisi di kertas buram lalu isi bertahap.',
    'uji-opsi': 'Bila susunan banyak kemungkinan, uji setiap opsi terhadap syarat.',
  },
  berhitung: {
    'selisih-kuadrat': 'a² − b² = (a + b)(a − b); juga perkalian dua bilangan yang mengapit kelipatan 10.',
    'persen-pecahan': 'Hafal persen-pecahan: 12,5% = 1/8, 37,5% = 3/8, 62,5% = 5/8, 33⅓% = 1/3, dst.',
    'tukar-persen': 'a% dari b = b% dari a.',
    'kompensasi-faktor': 'Kalikan satu faktor dan bagi faktor lain dengan angka yang sama (×25 = ×100 : 4).',
    'angka-satuan': 'Cocokkan angka satuan hasil untuk menggugurkan opsi.',
  },
  deret: {
    selisih: 'Cek selisih antarsuku (tambah/kurang tetap).',
    bertingkat: 'Selisih membentuk pola sendiri (selisih bertingkat).',
    'kali-tambah': 'Pola kali/bagi, termasuk kali lalu tambah.',
    'selang-seling': 'Pisahkan suku ganjil dan genap bila selisihnya kacau.',
    pangkat: 'Kuadrat, kubik, dan pola bilangan khusus (Fibonacci).',
    'huruf-ejoty': 'Ubah huruf ke angka dengan patokan E-J-O-T-Y (5-10-15-20-25).',
  },
  'perbandingan-kuantitatif': {
    'sederhanakan-dulu': 'Sederhanakan/hitung kasar dulu; sering tidak perlu hitungan penuh.',
    'uji-nilai': 'Untuk variabel, uji beberapa nilai (positif, negatif, nol, pecahan) sebelum memilih.',
    'tukar-persen': 'Bentuk a% × b vs b% × a selalu sama besar.',
  },
  'soal-cerita': {
    'kerja-bersama': 'Waktu kerja bersama = (a × b) / (a + b).',
    'berbalik-nilai': 'Pekerja × hari tetap; perhatikan yang ditanya TOTAL atau TAMBAHAN.',
    kecepatan: 'Berpapasan t = s / (v₁ + v₂); menyusul t = selisih jarak / (v₂ − v₁).',
    'rata-rata-kecepatan': 'Rata-rata kecepatan pulang-pergi = 2v₁v₂ / (v₁ + v₂).',
    'diskon-bertingkat': 'Diskon a% lalu b% = a + b − ab/100 (bukan a + b).',
    'perbandingan-bertingkat': 'Samakan suku penghubung dua perbandingan dengan KPK.',
    umur: 'Selisih umur dua orang selalu tetap.',
    'rata-rata-gabungan': 'Gunakan total: rata-rata × banyak data.',
    'untung-rugi': 'Persen untung/rugi dihitung dari harga beli.',
    'bunga-tunggal': 'Bunga tunggal = modal × persen × waktu.',
  },
  'figural-analogi': {
    'cari-transformasi': 'Cari perubahan A → B (rotasi, cermin, arsiran, ukuran), lalu terapkan ke C.',
    'satu-atribut': 'Periksa satu atribut per langkah dan coret opsi yang tidak cocok.',
  },
  'figural-ketidaksamaan': {
    'cermin-vs-rotasi': 'Empat gambar hasil rotasi; satu gambar hasil cermin adalah yang berbeda.',
    'hitung-elemen': 'Hitung jumlah elemen/sisi; yang jumlahnya beda adalah jawabannya.',
  },
  'figural-serial': {
    'pola-rotasi': 'Tentukan besar dan arah rotasi tiap langkah (45°/90°, searah/berlawanan jarum jam).',
    'pola-posisi': 'Lacak perpindahan elemen kecil (misalnya titik yang berpindah sudut).',
    'pola-arsiran': 'Arsiran/warna sering berselang-seling.',
    'pola-jumlah': 'Jumlah elemen bertambah atau berkurang tetap.',
  },

  // ===================== TKP =====================
  'tkp-pola-5-poin': {
    'skor-1-5': 'Setiap opsi bernilai 1–5, kosong 0; ambang 166 ≈ rata-rata 3,69 per soal.',
    tuntas: 'Opsi bernilai 5 menyelesaikan akar masalah, bukan gejalanya.',
    proaktif: 'Bertindak atas inisiatif sendiri tanpa menunggu diminta.',
    'sesuai-aturan': 'Tindakan lewat jalur resmi dan sesuai kewenangan.',
    'semua-pihak': 'Menimbang kepentingan publik, tim, dan hubungan baik.',
    'tindak-lanjut': 'Ada tindak lanjut: melapor, mencatat, atau mengecek hasil.',
    'kata-jebakan': 'Frasa penurun skor: menunggu, membiarkan, menyerahkan ke atasan, diam-diam.',
    'eliminasi-bertahap': 'Baca dilema → coret opsi 1–2 → bandingkan dua opsi terbaik dengan Pola 5 Poin.',
  },
  'pelayanan-publik': {
    'tetap-layani': 'Tetap melayani sesuai prosedur sambil mencarikan solusi yang sah.',
    'ramah-solutif': 'Ramah, sabar, dan memberi solusi; tidak melempar ke loket/orang lain.',
    'adil-tanpa-diskriminasi': 'Adil dan tanpa membeda-bedakan (antrean, kenalan, status).',
    'keluhan-jadi-perbaikan': 'Keluhan diterima terbuka dan dijadikan bahan perbaikan layanan.',
  },
  'jejaring-kerja': {
    'komunikasi-langsung': 'Bicarakan langsung dengan pihak terkait sebelum melibatkan atasan.',
    'kolaborasi-peran': 'Sepakati pembagian peran dan bangun kerja sama yang saling menguntungkan.',
    'relasi-baru': 'Aktif membangun relasi baru dan menjaga hubungan lama.',
    'konflik-tim': 'Menengahi konflik tim secara objektif demi tujuan bersama.',
  },
  'sosial-budaya': {
    'hormati-perbedaan': 'Menghormati perbedaan agama, suku, dan budaya.',
    'adaptasi-cepat': 'Cepat beradaptasi dengan lingkungan dan kebiasaan baru.',
    'menengahi-santun': 'Menengahi gesekan sosial secara santun dan adil.',
    'tolak-diskriminasi': 'Menolak candaan/perlakuan yang merendahkan kelompok tertentu.',
  },
  tik: {
    'belajar-teknologi': 'Antusias mempelajari sistem/teknologi baru, tidak bertahan pada cara lama.',
    'keamanan-data': 'Menjaga kerahasiaan dan keamanan data serta akun kerja.',
    'efisiensi-kerja': 'Memanfaatkan TIK untuk meningkatkan kinerja dan layanan.',
    'bijak-bermedia': 'Bijak bermedia sosial: saring informasi, tidak menyebar hoaks.',
  },
  profesionalisme: {
    'tanggung-jawab': 'Menyelesaikan tugas sampai tuntas sesuai standar.',
    'akui-kesalahan': 'Mengakui kesalahan, memperbaikinya, dan belajar darinya.',
    'prioritas-tenggat': 'Mengatur prioritas dan berkomunikasi bila tenggat bertabrakan.',
    'kembangkan-diri': 'Terus mengembangkan kompetensi dan menerima kritik.',
  },
  'anti-radikalisme': {
    'tolak-kekerasan': 'Menolak kekerasan dan paham yang bertentangan dengan Pancasila.',
    'luruskan-lapor': 'Meluruskan secara santun lalu melapor lewat jalur resmi.',
    'setia-pancasila': 'Setia pada Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.',
    'moderat-toleran': 'Bersikap moderat, toleran, dan kritis terhadap ajakan/konten provokatif.',
  },
}

export function trickIdsOf(moduleId: ModuleId): string[] {
  return Object.keys(TRICK_REGISTRY[moduleId]).map((slug) => `${moduleId}:${slug}`)
}

export const ALL_TRICK_IDS: Set<string> = new Set(
  (Object.keys(TRICK_REGISTRY) as ModuleId[]).flatMap((m) => trickIdsOf(m)),
)
