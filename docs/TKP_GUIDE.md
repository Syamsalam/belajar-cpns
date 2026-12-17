# TKP — writing guide

## Scoring
- Every option scores 1–5; a blank answer scores 0.
- The passing grade is 166 out of 225, about 3.69 per question.
- BKN does not publish a TKP answer key. Our scores follow the "Pola 5 Poin" heuristic used by tutors, and the app labels them as not official.

## Six aspects (Kepmen PANRB 321/2024)
1. **Pelayanan publik:** friendly, effective service that meets people's needs within one's duties and authority.
2. **Jejaring kerja:** build and maintain relationships, cooperate, share information, and collaborate effectively.
3. **Sosial budaya:** adapt and work effectively in a pluralistic society (religions, ethnic groups, cultures).
4. **Teknologi informasi dan komunikasi (TIK):** use ICT effectively to improve performance, and keep information secure.
5. **Profesionalisme:** carry out duties according to job demands (responsibility, discipline, quality, admitting mistakes, self-development).
6. **Anti radikalisme:** knowledge of anti-radicalism, and attitudes and actions toward situations involving ideologies contrary to Pancasila.

## Pola 5 Poin
An option scores higher the more of these it satisfies:
1. **Tuntas:** solves the root problem.
2. **Proaktif:** acts on own initiative.
3. **Sesuai aturan dan kewenangan:** stays within the rules and one's authority.
4. **Menimbang semua pihak:** considers the public, the team, and good relations.
5. **Tindak lanjut:** reports, documents, or checks the result.

Score ladder:

| Skor | Character |
|---|---|
| 5 | Ideal. Proactive, resolves the root cause, within rules and authority, considerate, with follow-up. |
| 4 | Good but incomplete. One element missing (no follow-up), or involves the superior slightly too early. |
| 3 | Standard or passive. Minimal procedure, partial solution, or postponing. |
| 2 | Well-meaning but off. Shifts responsibility to others, too rigid, or prioritises own comfort. |
| 1 | Least appropriate. Avoids or ignores the problem, waits for orders, or a non-solution. |

Score-lowering phrases (use them in low-score options):
- "menunggu arahan/diminta"
- "membiarkan"
- "tidak ikut campur"
- "menyerahkan kepada atasan/rekan"
- "diam-diam"
- "demi suasana kondusif"
- "pura-pura tidak tahu"

## Item format
- **id:** `tkp-<abbr>-NNN`, with abbr per topic:
  - pelayanan-publik → pel
  - jejaring-kerja → jej
  - sosial-budaya → sos
  - tik → tik
  - profesionalisme → pro
  - anti-radikalisme → rad
  - NNN starts at 001.
- **stem:** a realistic situation for an ASN/CPNS or a citizen, in 2–4 sentences, ending with a question such as "Sikap Anda ...", "Apa yang Anda lakukan?", or "Tindakan Anda ...".
  - Vary the settings: kelurahan, kecamatan, puskesmas, RSUD, dinas pendidikan, sekolah, kantor pajak, BPBD, perpustakaan daerah, kantor imigrasi, pengadilan, kantor desa, dinas sosial, dinas kependudukan, kantor pos, balai latihan kerja, posyandu, lingkungan RT/RW, kampus, media sosial.
- **options:** five first-person actions WITHOUT "Saya", each starting with a verb (for example "Menjelaskan prosedur dengan sabar lalu ..."). Keep similar register.
- **scores:** a permutation of 1..5 aligned with options.
- **optionNotes:** one short reason per option explaining its score (over 10 chars each).
- **explanation:** 1–3 sentences on the dilemma and the principle that decides it.
- **trickIds:** 1–3 ids from the TKP registry (aspect ids and/or `tkp-pola-5-poin:*`).

## Balance rules (the validator enforces 1 and 2)
1. The position of the 5-point option must be spread over A–E. Each position must hold 8–32% of the items in the file.
2. The longest option must NOT be the 5-point option in more than 60% of the items in a file.
   - Sometimes make a 3- or 4-point option the longest by adding plausible but less ideal detail.
   - Keep the 5-point option concise.
3. Make the 4-point and 5-point options close, so learners must discriminate.
   - The difference is usually the follow-up or root-cause element.
   - Another common difference is "escalating to the superior before trying within own authority".
4. Avoid cartoonish evil options such as bribes or violence (at most 2–3 per file).
   - The 1-point option is usually avoidance, ignoring, or "waiting".
5. Sensitive topics (anti radikalisme, sosial budaya):
   - Be respectful. Never stereotype or name a real religion, ethnic group, organisation, or person as the problem.
   - Speak generally: "paham yang bertentangan dengan Pancasila", "ajakan menggunakan kekerasan", "konten provokatif yang memecah belah", "intoleransi", "ujaran kebencian".
   - Reporting channels: atasan or unit kepatuhan, aparat berwenang, and platform reporting features. Do not invent hotline numbers.
6. Do not reuse the same scenario twice. Vary roles: staf baru, pelaksana, kepala seksi, petugas loket, guru, perawat, penyuluh, operator data, and citizen.
