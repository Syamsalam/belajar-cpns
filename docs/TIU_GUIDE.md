# TIU — writing guide

## Kisi-kisi (Kepmen PANRB 321/2024)
- **Verbal:** analogi, silogisme, analitis.
- **Numerik:** berhitung, deret angka, perbandingan kuantitatif, soal cerita.
- **Figural:** analogi, ketidaksamaan, serial.

Scoring: correct 5, wrong or blank 0.

## In-app generators
The app has seeded GENERATORS for these topics. They produce unlimited practice and tryout questions with their own explanations:
- silogisme
- analitis
- berhitung
- deret
- perbandingan-kuantitatif
- soal-cerita
- figural-analogi
- figural-ketidaksamaan
- figural-serial

The modules you write teach the tricks and show 2–3 hand-written worked examples each.

The figural modules are the exception: their examples use `generated: { topic, seed }` because questions need SVG figures.
- Write 2 generated examples per figural module, with seeds 1 and 2.
- Use titles "Contoh soal 1" and "Contoh soal 2".
- Omit `question` and `steps` for generated examples. The maintainer will adjust seeds and titles later.

## Correctness
- Verify every number with `node -e`.
- For analitis examples, brute-force all permutations with a node script and make sure EXACTLY ONE arrangement satisfies the conditions, or at least that the asked fact is identical in every valid arrangement.

### Silogisme rules (use exactly these)

| Premis 1 | Premis 2 | Kesimpulan sah |
|---|---|---|
| Semua A adalah B | Semua B adalah C | Semua A adalah C |
| Semua A adalah B | Sebagian C adalah A | Sebagian C adalah B |
| Semua A adalah B | Sebagian A adalah C | Sebagian C adalah B (sama dengan sebagian B adalah C) |
| Semua A adalah B | Tidak ada B yang C | Tidak ada A yang C |
| Tidak ada A yang B | Sebagian C adalah A | Sebagian C bukan B |
| Jika p maka q | p | q (modus ponens) |
| Jika p maka q | tidak q | tidak p (modus tollens) |
| Jika p maka q | Jika q maka r | Jika p maka r |
| p atau q | tidak p | q |

Invalid patterns (traps):
- **Menegaskan akibat:** "Jika p maka q, q, jadi p."
- **Mengingkari sebab:** "Jika p maka q, tidak p, jadi tidak q."
- **Tengah yang tidak terdistribusi:** "Semua A adalah B, sebagian B adalah C."
- **Dua premis "sebagian"**, or **dua premis negatif**: no conclusion.

Negation and equivalence:
- Negation of "Semua A adalah B" is "Sebagian A bukan B".
- Negation of "Sebagian A adalah B" is "Tidak ada A yang B".
- Negation of "p dan q" is "tidak p atau tidak q".
- Negation of "p atau q" is "tidak p dan tidak q".
- Negation of "jika p maka q" is "p dan tidak q".
- "Jika p maka q" is equivalent to "jika tidak q maka tidak p", and to "tidak p atau q".

### Perbandingan kuantitatif option format
Use the options `['x > y', 'x < y', 'x = y', '<a false relation such as x = 2y>', 'Hubungan x dan y tidak dapat ditentukan']`.

### Deret huruf anchor
E-J-O-T-Y = 5-10-15-20-25 (A=1 … Z=26).

## Analogi verbal bank (`src/content/tiu/bank/analogi.ts`)
- **ids:** `tiu-ana-001` … `tiu-ana-040` or more; `topic: 'analogi'`.
- **Format variety:**
  - Most stems look like `DOKTER : STETOSKOP = PETANI : ...` with single-word options.
  - Some use pair options: stem `GURU : SEKOLAH = ...`, options like `Hakim : Pengadilan`.
- **Relation types:** cover all of these, several times each:
  - sinonim, antonim
  - fungsi/alat, pelaku–alat, pelaku–tempat
  - bagian–keseluruhan, sebab–akibat
  - satuan–besaran, golongan/jenis
  - tingkatan/intensitas, bahan–produk, proses–hasil
- **Answers:** exactly ONE option fits best. Use common Indonesian vocabulary; avoid regional or obscure words and brand names.
- **Explanation (2–3 steps):**
  1. State the relation sentence ("X adalah alat yang dipakai Y").
  2. Test the options and say why the near-miss fails (wrong order or category).
  3. Confirm.
- **trickIds:** use `analogi:*`.
- **Balance:** answer positions balanced (each position 8–32%).

## Video links to use
- **tiu-strategi:**
  - Mantappu Academy (Jerome Polin): https://www.youtube.com/watch?v=pyKW6jQFYQ8 — trik cepat mengerjakan soal TIU CPNS 2024
  - Edu-Vid: https://www.youtube.com/watch?v=41PfUoIWjjI — trik super cepat soal TIU CPNS 2024
  - Privat Al Faiz: https://www.youtube.com/watch?v=qmkv1L77MJU — soal TIU CPNS 2024, trik cepat
- **berhitung:**
  - Edu-Vid: https://www.youtube.com/watch?v=7kM_d6rKZ1I — trik hitung cepat pecahan, desimal, persen
  - CITRA EDUKASI: https://www.youtube.com/watch?v=xu7i1zAstow — soal TIU yang tidak perlu dihitung
- **soal-cerita:**
  - VIRACUN: https://www.youtube.com/watch?v=hMZMXXJ3OG4 — soal TIU numerik CPNS 2024
  - Privat Al Faiz: https://www.youtube.com/watch?v=YxgpFkMhgmE — rumus cepat TIU
- **deret:**
  - Mantappu Academy (Jerome Polin): https://www.youtube.com/watch?v=T41n4ynxwzs — trik cepat soal TIU SKD
- **silogisme, analitis, analogi:**
  - Ferry Irwandi: https://www.youtube.com/watch?v=sj_EVCRLQkE — mengerjakan soal CPNS TWK/TIU secara live
- **figural-serial and figural-analogi:**
  - Privat Al Faiz: https://www.youtube.com/watch?v=NowDnswfRvk — soal TIU CPNS 2024 figural
  - Sang Tutor: https://www.youtube.com/watch?v=jUp-QMT4BRI — soal figural asli terbaru
- **figural-ketidaksamaan:**
  - PING LIE: https://www.youtube.com/watch?v=7gVhxJw8hoU — trik menjawab soal TIU figural
  - Privat Al Faiz: https://www.youtube.com/watch?v=2eQQXwEHtwQ — TIU figural 9 kotak
