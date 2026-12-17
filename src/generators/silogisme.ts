import type { Rng } from '../lib/rng'
import { letter } from '../lib/format'
import type { Question, Step } from '../lib/types'
import { makeQuestion, placeOptions } from './util'

/** Three noun phrases that read naturally in "Semua X adalah Y" sentences. */
export const TERMS: [string, string, string][] = [
  ['pegawai Dinas Sosial', 'peserta pelatihan pelayanan prima', 'lulusan sarjana'],
  ['perawat puskesmas', 'tenaga kesehatan', 'relawan donor darah'],
  ['buku di rak merah', 'buku referensi', 'buku berbahasa Inggris'],
  ['pelari maraton', 'anggota klub atletik', 'guru olahraga'],
  ['peserta yang lolos SKD', 'peserta SKB', 'lulusan politeknik'],
  ['kendaraan dinas', 'kendaraan berpelat merah', 'mobil listrik'],
  ['petugas arsip', 'pengguna aplikasi arsip digital', 'pegawai baru'],
  ['siswa kelas unggulan', 'peserta olimpiade sains', 'anggota pramuka'],
  ['petani di desa itu', 'anggota koperasi tani', 'penerima bantuan pupuk'],
  ['dokter spesialis', 'lulusan fakultas kedokteran', 'pegawai rumah sakit daerah'],
  ['penulis buku itu', 'anggota komunitas literasi', 'guru bahasa'],
  ['rumah di kompleks itu', 'rumah bersertifikat', 'rumah berlantai dua'],
  ['atlet bulu tangkis nasional', 'penerima beasiswa olahraga', 'mahasiswa'],
  ['karyawan bagian keuangan', 'pemegang sertifikat akuntansi', 'karyawan yang bekerja jarak jauh'],
]

/** Clauses with their negations for "jika–maka" items. */
export const CLAUSES: [string, string][][] = [
  [
    ['hujan turun deras', 'hujan tidak turun deras'],
    ['jalan di depan kantor tergenang', 'jalan di depan kantor tidak tergenang'],
    ['pegawai datang terlambat', 'pegawai tidak datang terlambat'],
  ],
  [
    ['Rina lulus SKD', 'Rina tidak lulus SKD'],
    ['Rina mengikuti SKB', 'Rina tidak mengikuti SKB'],
    ['Rina berpeluang diangkat menjadi CPNS', 'Rina tidak berpeluang diangkat menjadi CPNS'],
  ],
  [
    ['listrik padam', 'listrik tidak padam'],
    ['genset dinyalakan', 'genset tidak dinyalakan'],
    ['layanan kesehatan tetap berjalan', 'layanan kesehatan tidak tetap berjalan'],
  ],
  [
    ['target kinerja tercapai', 'target kinerja tidak tercapai'],
    ['tim mendapat penghargaan', 'tim tidak mendapat penghargaan'],
    ['semangat kerja meningkat', 'semangat kerja tidak meningkat'],
  ],
  [
    ['harga pupuk naik', 'harga pupuk tidak naik'],
    ['biaya produksi petani bertambah', 'biaya produksi petani tidak bertambah'],
    ['harga beras naik', 'harga beras tidak naik'],
  ],
  [
    ['server diperbarui', 'server tidak diperbarui'],
    ['aplikasi dapat diakses', 'aplikasi tidak dapat diakses'],
    ['antrean daring berjalan lancar', 'antrean daring tidak berjalan lancar'],
  ],
  [
    ['Budi berolahraga rutin', 'Budi tidak berolahraga rutin'],
    ['Budi sehat', 'Budi tidak sehat'],
    ['Budi jarang absen', 'Budi tidak jarang absen'],
  ],
  [
    ['jadwal ujian diumumkan', 'jadwal ujian tidak diumumkan'],
    ['peserta mengetahui jadwal', 'peserta tidak mengetahui jadwal'],
    ['peserta hadir tepat waktu', 'peserta tidak hadir tepat waktu'],
  ],
]

export const NONE = 'Tidak dapat ditarik kesimpulan yang pasti'

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const all = (x: string, y: string) => `Semua ${x} adalah ${y}.`
const some = (x: string, y: string) => `Sebagian ${x} adalah ${y}.`
const none = (x: string, y: string) => `Tidak ada ${x} yang merupakan ${y}.`
const someNot = (x: string, y: string) => `Sebagian ${x} bukan ${y}.`
const ifThen = (p: string, q: string) => `Jika ${p}, maka ${q}.`
const or = (p: string, q: string) => `${cap(p)} atau ${q}.`
const and = (p: string, q: string) => `${cap(p)} dan ${q}.`
const fact = (p: string) => `${cap(p)}.`

interface Pattern {
  premises: [string, string]
  correct: string
  /** Distractors; the first two are explained and crossed out in the pembahasan. */
  wrong: string[]
  why: [string, string, string]
  trickIds: string[]
}

function categorical(rng: Rng): Pattern {
  const [a, b, c] = rng.pick(TERMS)
  const kind = rng.pick(['barbara', 'darii', 'celarent', 'ferio', 'tengah', 'dua-sebagian'] as const)
  switch (kind) {
    case 'barbara':
      return {
        premises: [all(a, b), all(b, c)],
        correct: all(a, c),
        wrong: [all(c, a), none(a, c), someNot(a, c), all(b, a), NONE],
        why: [
          `Rantai "semua": ${a} ⊂ ${b} dan ${b} ⊂ ${c}, maka ${a} ⊂ ${c}.`,
          'membalik arah kesimpulan — "semua C adalah A" tidak sama dengan "semua A adalah C"',
          'bertentangan dengan rantai "semua"',
        ],
        trickIds: ['silogisme:semua-semua'],
      }
    case 'darii':
      return {
        premises: [all(a, b), some(c, a)],
        correct: some(c, b),
        wrong: [all(c, b), none(c, b), someNot(c, a), all(b, c), NONE],
        why: [
          `Ada premis "sebagian", jadi kesimpulan juga "sebagian": ${c} yang termasuk ${a} pasti termasuk ${b}.`,
          'terlalu luas — premisnya hanya "sebagian"',
          'bertentangan: sebagian ' + c + ' pasti ' + b,
        ],
        trickIds: ['silogisme:semua-sebagian'],
      }
    case 'celarent':
      return {
        premises: [all(a, b), none(b, c)],
        correct: none(a, c),
        wrong: [some(a, c), all(a, c), some(c, b), all(c, a), NONE],
        why: [
          `Premis negatif → kesimpulan negatif: semua ${a} berada di dalam ${b}, sedangkan ${b} sama sekali terpisah dari ${c}.`,
          `bertentangan: tidak mungkin ada ${a} yang merupakan ${c}`,
          'bertentangan dengan premis negatif',
        ],
        trickIds: ['silogisme:tidak-ada', 'silogisme:semua-semua'],
      }
    case 'ferio':
      return {
        premises: [none(a, b), some(c, a)],
        correct: someNot(c, b),
        wrong: [none(c, b), some(c, b), some(b, a), all(c, a), NONE],
        why: [
          `Premis negatif + premis "sebagian" → kesimpulan "sebagian … bukan": ${c} yang termasuk ${a} pasti bukan ${b}.`,
          'terlalu luas — hanya sebagian ' + c + ' yang diketahui',
          'tidak dapat dipastikan dari premis',
        ],
        trickIds: ['silogisme:tidak-ada', 'silogisme:semua-sebagian'],
      }
    case 'tengah':
      return {
        premises: [all(a, b), some(b, c)],
        correct: NONE,
        wrong: [some(a, c), all(a, c), some(c, a), none(a, c)],
        why: [
          `Pola "Semua A adalah B, sebagian B adalah C" tidak sah: ${b} yang merupakan ${c} belum tentu termasuk ${a}.`,
          'belum tentu — irisan dengan ' + c + ' bisa saja di luar ' + a,
          'terlalu luas dan tidak didukung premis',
        ],
        trickIds: ['silogisme:jebakan-tidak-sah'],
      }
    default:
      return {
        premises: [some(a, b), some(b, c)],
        correct: NONE,
        wrong: [some(a, c), all(a, c), someNot(a, c), some(c, a)],
        why: [
          'Dua premis "sebagian" tidak menghasilkan kesimpulan apa pun.',
          'belum tentu — kedua "sebagian" bisa merujuk anggota yang berbeda',
          'terlalu luas dan tidak didukung premis',
        ],
        trickIds: ['silogisme:jebakan-tidak-sah'],
      }
  }
}

function conditional(rng: Rng): Pattern {
  const [[p, np], [q, nq], [r, nr]] = rng.pick(CLAUSES)
  const kind = rng.pick(['mp', 'mt', 'hs', 'ds', 'akibat', 'sebab'] as const)
  switch (kind) {
    case 'mp':
      return {
        premises: [ifThen(p, q), fact(p)],
        correct: fact(q),
        // Implications whose antecedent is false or consequent is true would be (vacuously) entailed,
        // so only provably false statements are used as distractors.
        wrong: [fact(nq), fact(np), ifThen(p, nq), ifThen(q, np), NONE],
        why: [
          `Modus ponens: jika p maka q, dan p ("${p}") terjadi → q ("${q}") pasti terjadi.`,
          `bertentangan dengan modus ponens — "${q}" pasti terjadi`,
          `bertentangan dengan premis 2 ("${p}")`,
        ],
        trickIds: ['silogisme:jika-maka'],
      }
    case 'mt':
      return {
        premises: [ifThen(p, q), fact(nq)],
        correct: fact(np),
        wrong: [fact(p), fact(q), ifThen(np, q), ifThen(nq, p), NONE],
        why: [
          `Modus tollens: jika p maka q, dan q tidak terjadi ("${nq}") → p pasti tidak terjadi.`,
          `bertentangan — kalau "${p}", seharusnya "${q}"`,
          `bertentangan dengan premis 2 ("${nq}")`,
        ],
        trickIds: ['silogisme:jika-maka'],
      }
    case 'hs':
      return {
        premises: [ifThen(p, q), ifThen(q, r)],
        correct: ifThen(p, r),
        wrong: [ifThen(r, p), ifThen(np, nr), ifThen(q, p), and(p, r), NONE],
        why: [
          'Silogisme hipotetis: p → q dan q → r, maka p → r.',
          'membalik arah implikasi (konvers) — tidak sah',
          'mengingkari sebab (invers) — tidak sah',
        ],
        trickIds: ['silogisme:jika-maka'],
      }
    case 'ds':
      return {
        premises: [or(p, q), fact(np)],
        correct: fact(q),
        wrong: [fact(nq), fact(p), and(p, q), ifThen(q, p), NONE],
        why: [
          `Silogisme disjungtif: "${p}" atau "${q}" pasti terjadi; yang pertama tidak terjadi → yang kedua pasti terjadi.`,
          'bertentangan — salah satu dari dua pilihan harus terjadi',
          `bertentangan dengan premis 2 ("${np}")`,
        ],
        trickIds: ['silogisme:jika-maka', 'silogisme:negasi'],
      }
    case 'akibat':
      return {
        premises: [ifThen(p, q), fact(q)],
        correct: NONE,
        wrong: [fact(p), fact(np), ifThen(q, p), fact(nq)],
        why: [
          `Menegaskan akibat tidak membuktikan sebabnya: "${q}" bisa terjadi karena hal lain.`,
          `jebakan menegaskan akibat — "${p}" belum tentu terjadi`,
          `belum tentu juga — premis tidak memberi informasi bahwa "${np}"`,
        ],
        trickIds: ['silogisme:jebakan-tidak-sah'],
      }
    default:
      return {
        premises: [ifThen(p, q), fact(np)],
        correct: NONE,
        wrong: [fact(nq), fact(q), fact(p), ifThen(nq, p)],
        why: [
          `Mengingkari sebab tidak membuktikan apa pun: walaupun "${np}", "${q}" masih bisa terjadi karena hal lain.`,
          `jebakan mengingkari sebab — "${nq}" belum tentu benar`,
          `belum tentu juga — premis tidak menjamin "${q}"`,
        ],
        trickIds: ['silogisme:jebakan-tidak-sah'],
      }
  }
}

export function generateSilogisme(rng: Rng, seed: number): Question {
  const pat = rng.bool(0.55) ? categorical(rng) : conditional(rng)
  const placed = placeOptions(rng, pat.correct, pat.wrong, () => NONE)
  const idx = (s: string) => placed.options.indexOf(s)
  const [w1, w2] = pat.wrong.filter((w) => w !== NONE && placed.options.includes(w)).slice(0, 2)
  const steps: Step[] = [{ text: pat.why[0], trickId: pat.trickIds[0] }]
  if (w1) steps.push({ text: `Coret ${letter(idx(w1))}: ${pat.why[1]}.`, eliminate: [idx(w1)] })
  if (w2) steps.push({ text: `Coret ${letter(idx(w2))}: ${pat.why[2]}.`, eliminate: [idx(w2)] })
  steps.push({
    text:
      pat.correct === NONE
        ? `Tidak ada pilihan yang pasti benar berdasarkan kedua premis, jadi jawabannya ${letter(placed.answer)} (tidak dapat ditarik kesimpulan yang pasti).`
        : `Kesimpulan yang pasti benar: "${pat.correct.replace(/\.$/, '')}". Jawabannya ${letter(placed.answer)}.`,
    answer: placed.answer,
  })
  return makeQuestion({
    topic: 'silogisme',
    seed,
    stem: `Premis 1: ${pat.premises[0]}\nPremis 2: ${pat.premises[1]}\nKesimpulan yang tepat adalah ...`,
    ...placed,
    steps,
    trickIds: pat.trickIds,
  })
}
