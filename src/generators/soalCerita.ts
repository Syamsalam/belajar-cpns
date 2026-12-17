import type { Rng } from '../lib/rng'
import { fmt, letter, rupiah } from '../lib/format'
import type { Question, Step } from '../lib/types'
import { gcd, lcm, makeQuestion, nearby, placeOptions } from './util'

const NAMES = ['Andi', 'Budi', 'Citra', 'Dewi', 'Eko', 'Fajar', 'Gita', 'Hana', 'Indra', 'Joko', 'Lina', 'Maya', 'Nanda', 'Putri', 'Rudi', 'Sari', 'Tono', 'Wati', 'Yusuf', 'Rina']

function two(rng: Rng): [string, string] {
  const [a, b] = rng.shuffle(NAMES)
  return [a, b]
}

function clock(minutes: number): string {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440
  return `pukul ${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`
}

interface Built {
  stem: string
  value: number
  show: (n: number) => string
  traps: number[]
  step: number
  steps: Step[]
  trickIds: string[]
}

function finish(rng: Rng, seed: number, b: Built): Question {
  const placed = placeOptions(
    rng,
    b.show(b.value),
    b.traps.filter((t) => t !== b.value && t > 0).map(b.show),
    nearby(rng, b.value, b.step, b.show),
  )
  const steps = [...b.steps, { text: `Jadi, jawabannya ${letter(placed.answer)} (${b.show(b.value)}).`, answer: placed.answer }]
  return makeQuestion({ topic: 'soal-cerita', seed, stem: b.stem, ...placed, steps, trickIds: b.trickIds })
}

const unit = (u: string) => (n: number) => `${fmt(n)} ${u}`

function kerjaBersama(rng: Rng): Built {
  const [a, b] = rng.pick([
    [6, 3],
    [12, 6],
    [10, 15],
    [20, 30],
    [12, 4],
    [18, 9],
    [24, 12],
    [40, 10],
    [36, 12],
    [21, 28],
    [15, 10],
    [60, 30],
    [9, 18],
    [8, 24],
    [20, 5],
    [14, 35],
    [45, 30],
  ])
  const [p, q] = two(rng)
  const [task, u] = rng.pick([
    ['mengecat ruang rapat', 'jam'],
    ['menginput seluruh data penduduk satu RW', 'jam'],
    ['menyusun laporan kegiatan', 'hari'],
    ['merapikan arsip gudang', 'hari'],
    ['membersihkan halaman kantor', 'jam'],
  ] as const)
  const t = (a * b) / (a + b)
  return {
    stem: `${p} dapat ${task} sendirian dalam ${a} ${u}, sedangkan ${q} dapat menyelesaikannya dalam ${b} ${u}. Jika mereka bekerja bersama-sama, pekerjaan itu selesai dalam waktu ...`,
    value: t,
    show: unit(u),
    traps: [(a + b) / 2, Math.abs(a - b), t + 1, a + b],
    step: 1,
    steps: [
      { text: 'Kerja bersama: waktu = (a × b) / (a + b).', trickId: 'soal-cerita:kerja-bersama' },
      { text: `(${a} × ${b}) / (${a} + ${b}) = ${a * b} / ${a + b} = ${fmt(t)} ${u}. Jebakan: rata-rata ${fmt((a + b) / 2)} ${u} — padahal bekerja berdua pasti lebih cepat dari yang tercepat (${Math.min(a, b)} ${u}).`, trickId: 'tiu-strategi:cek-perkiraan' },
    ],
    trickIds: ['soal-cerita:kerja-bersama'],
  }
}

function tambahanPekerja(rng: Rng): Built {
  for (;;) {
    const p = rng.pick([6, 8, 10, 12, 15, 16, 18, 20, 24, 30])
    const a = rng.pick([12, 15, 18, 20, 24, 30, 36])
    const c = rng.int(Math.ceil(a / 2), a - 2)
    if ((p * a) % c !== 0) continue
    const total = (p * a) / c
    const extra = total - p
    return {
      stem: `Sebuah proyek renovasi direncanakan selesai dalam ${a} hari oleh ${p} pekerja. Agar proyek selesai dalam ${c} hari, banyak pekerja TAMBAHAN yang dibutuhkan adalah ...`,
      value: extra,
      show: unit('orang'),
      traps: [total, Math.round((p * c) / a), a - c, extra + 2],
      step: 1,
      steps: [
        { text: `Pekerja × hari selalu tetap (berbalik nilai): ${p} × ${a} = ${p * a} orang-hari.`, trickId: 'soal-cerita:berbalik-nilai' },
        { text: `Untuk ${c} hari dibutuhkan ${p * a} : ${c} = ${total} pekerja.` },
        { text: `Yang ditanya TAMBAHAN: ${total} − ${p} = ${extra} orang. Jebakan: menjawab total ${total} orang.` },
      ],
      trickIds: ['soal-cerita:berbalik-nilai'],
    }
  }
}

function pekerjaBerhenti(rng: Rng): Built {
  for (;;) {
    const p = rng.pick([8, 10, 12, 15, 18, 20, 24])
    const c = rng.int(2, 6)
    const r = rng.int(4, 16)
    if ((p * c) % r !== 0) continue
    const b = rng.int(3, 12)
    const a = b + c + r
    const extra = (p * c) / r
    return {
      stem: `Sebuah gedung direncanakan selesai dalam ${a} hari oleh ${p} pekerja. Setelah bekerja ${b} hari, pekerjaan terhenti selama ${c} hari karena hujan. Agar gedung selesai tepat waktu, dibutuhkan tambahan pekerja sebanyak ...`,
      value: extra,
      show: unit('orang'),
      traps: [p + extra, Math.round((p * c) / (a - b)), c * 2, extra + 1],
      step: 1,
      steps: [
        { text: `Sisa pekerjaan setelah ${b} hari setara ${p} pekerja × ${a - b} hari, tetapi waktu yang tersisa tinggal ${a - b} − ${c} = ${r} hari.`, trickId: 'soal-cerita:berbalik-nilai' },
        { text: `Rumus cepat: tambahan = pekerja × hari berhenti / sisa hari = ${p} × ${c} / ${r} = ${extra} orang.` },
      ],
      trickIds: ['soal-cerita:berbalik-nilai'],
    }
  }
}

function berpapasan(rng: Rng): Built {
  const t = rng.pick([1.5, 2, 2.5, 3, 1.25, 1.75])
  const v1 = rng.pick([40, 45, 50, 60, 70, 80])
  const v2 = rng.pick([30, 40, 50, 60, 80])
  const s = t * (v1 + v2)
  if (!Number.isInteger(s)) return berpapasan(rng)
  const start = rng.pick([7 * 60, 7 * 60 + 30, 8 * 60, 9 * 60, 6 * 60 + 30])
  const [p, q] = two(rng)
  const meet = start + t * 60
  const wrong = v1 !== v2 ? start + (s / Math.abs(v1 - v2)) * 60 : meet + 30
  return {
    stem: `Jarak kota P dan kota Q adalah ${s} km. ${p} berangkat dari P menuju Q ${clock(start)} dengan kecepatan ${v1} km/jam. Pada saat yang sama ${q} berangkat dari Q menuju P dengan kecepatan ${v2} km/jam. Mereka akan berpapasan ...`,
    value: meet,
    show: clock,
    traps: [wrong, meet + 30, meet - 15, meet + 15],
    step: 15,
    steps: [
      { text: `Berpapasan (berlawanan arah): kecepatan dijumlah. t = s / (v₁ + v₂) = ${s} / ${v1 + v2} = ${fmt(t)} jam = ${t * 60} menit.`, trickId: 'soal-cerita:kecepatan' },
      { text: `${clock(start)} + ${t * 60} menit = ${clock(meet)}.` },
    ],
    trickIds: ['soal-cerita:kecepatan'],
  }
}

function menyusul(rng: Rng): Built {
  for (;;) {
    const v1 = rng.pick([30, 40, 45, 50, 60])
    const v2 = v1 + rng.pick([10, 15, 20, 30])
    const delay = rng.pick([20, 30, 40, 60])
    const tMin = (v1 * delay) / (v2 - v1)
    if (!Number.isInteger(tMin) || tMin > 240) continue
    const start = rng.pick([7 * 60, 7 * 60 + 30, 8 * 60, 6 * 60])
    const [p, q] = two(rng)
    const caught = start + delay + tMin
    return {
      stem: `${p} berangkat ${clock(start)} dengan kecepatan ${v1} km/jam. ${q} menyusul melalui jalan yang sama ${clock(start + delay)} dengan kecepatan ${v2} km/jam. ${q} dapat menyusul ${p} ...`,
      value: caught,
      show: clock,
      traps: [start + tMin, caught + 30, caught - 30, caught + delay],
      step: 15,
      steps: [
        { text: `Saat ${q} berangkat, ${p} sudah menempuh ${v1} × ${delay}/60 = ${fmt((v1 * delay) / 60)} km.`, trickId: 'soal-cerita:kecepatan' },
        { text: `Menyusul (searah): kecepatan dikurangi. t = ${fmt((v1 * delay) / 60)} / (${v2} − ${v1}) = ${fmt(tMin / 60)} jam = ${tMin} menit.` },
        { text: `Waktu susul ditambahkan ke jam berangkat ${q} (yang menyusul): ${clock(start + delay)} + ${tMin} menit = ${clock(caught)}. Jebakan: menambahkannya ke jam ${p} → ${clock(start + tMin)}.` },
      ],
      trickIds: ['soal-cerita:kecepatan'],
    }
  }
}

function rataRataKecepatan(rng: Rng): Built {
  const [v1, v2] = rng.pick([
    [60, 40],
    [30, 60],
    [40, 60],
    [20, 30],
    [45, 90],
    [30, 70],
    [50, 75],
    [36, 45],
    [60, 90],
    [40, 120],
  ])
  const [p] = two(rng)
  const avg = (2 * v1 * v2) / (v1 + v2)
  return {
    stem: `${p} pergi ke kantor dengan kecepatan rata-rata ${v1} km/jam dan pulang melalui jalan yang sama dengan kecepatan rata-rata ${v2} km/jam. Kecepatan rata-rata ${p} untuk perjalanan pulang-pergi adalah ...`,
    value: avg,
    show: unit('km/jam'),
    traps: [(v1 + v2) / 2, avg + 2, avg - 2, Math.max(v1, v2) - 5],
    step: 2,
    steps: [
      { text: 'Jarak pergi = jarak pulang, jadi pakai rumus 2v₁v₂ / (v₁ + v₂) — bukan rata-rata biasa.', trickId: 'soal-cerita:rata-rata-kecepatan' },
      { text: `2 × ${v1} × ${v2} / (${v1} + ${v2}) = ${2 * v1 * v2} / ${v1 + v2} = ${fmt(avg)} km/jam. Jebakan: (${v1} + ${v2}) / 2 = ${fmt((v1 + v2) / 2)}.` },
    ],
    trickIds: ['soal-cerita:rata-rata-kecepatan'],
  }
}

function diskon(rng: Rng): Built {
  const price = rng.pick([200_000, 250_000, 300_000, 400_000, 500_000, 600_000, 800_000, 1_200_000])
  const [d1, d2] = rng.shuffle([10, 20, 25, 30, 40, 50]).slice(0, 2)
  const pay = (price * (100 - d1) * (100 - d2)) / 10_000
  const askPercent = rng.bool(0.4)
  const totalDisc = d1 + d2 - (d1 * d2) / 100
  if (askPercent) {
    return {
      stem: `Sebuah toko memberi diskon ${d1}% + ${d2}% untuk semua barang. Besar diskon total yang sebenarnya adalah ...`,
      value: totalDisc,
      show: (n) => `${fmt(n)}%`,
      traps: [d1 + d2, totalDisc + 5, totalDisc - 5, d1 * 2],
      step: 2,
      steps: [
        { text: 'Diskon kedua dihitung dari harga setelah diskon pertama, jadi rumusnya a + b − ab/100.', trickId: 'soal-cerita:diskon-bertingkat' },
        { text: `${d1} + ${d2} − (${d1} × ${d2})/100 = ${d1 + d2} − ${fmt((d1 * d2) / 100)} = ${fmt(totalDisc)}%. Jebakan: ${d1 + d2}%.` },
      ],
      trickIds: ['soal-cerita:diskon-bertingkat'],
    }
  }
  return {
    stem: `Harga sebuah printer ${rupiah(price)}. Toko memberi diskon bertingkat ${d1}% + ${d2}%. Harga yang harus dibayar adalah ...`,
    value: pay,
    show: rupiah,
    traps: [(price * (100 - d1 - d2)) / 100, pay + 10_000, pay - 10_000, (price * (100 - d1)) / 100],
    step: 5_000,
    steps: [
      { text: `Diskon ${d1}% berarti membayar ${100 - d1}%; diskon lagi ${d2}% berarti membayar ${100 - d2}% dari sisa.`, trickId: 'soal-cerita:diskon-bertingkat' },
      { text: `${100 - d1}% × ${100 - d2}% × ${rupiah(price)} = ${rupiah(pay)}. Jebakan: menjumlah diskon jadi ${d1 + d2}% → ${rupiah((price * (100 - d1 - d2)) / 100)}.` },
    ],
    trickIds: ['soal-cerita:diskon-bertingkat'],
  }
}

function perbandinganBertingkat(rng: Rng): Built {
  for (;;) {
    const [p, q, r, s] = [rng.int(1, 5), rng.int(2, 6), rng.int(2, 6), rng.int(1, 6)]
    if (gcd(p, q) !== 1 || gcd(r, s) !== 1 || q === r) continue
    const L = lcm(q, r)
    const A = (p * L) / q
    const B = L
    const C = (s * L) / r
    const k = rng.int(2, 12)
    const total = k * (A + B + C)
    if (total > 600) continue
    const [n1, n2, n3] = rng.shuffle(NAMES).slice(0, 3)
    return {
      stem: `Perbandingan tabungan ${n1} dan ${n2} adalah ${p} : ${q}, sedangkan perbandingan tabungan ${n2} dan ${n3} adalah ${r} : ${s}. Jika jumlah tabungan ketiganya Rp${fmt(total)}.000,00, tabungan ${n1} adalah ...`,
      value: k * A * 1000,
      show: rupiah,
      traps: [Math.round((total * p) / (p + q + s)) * 1000, k * B * 1000, k * C * 1000, (k * A + k) * 1000],
      step: k * 1000,
      steps: [
        { text: `Samakan suku penghubung (${n2}) dengan KPK dari ${q} dan ${r} = ${L}.`, trickId: 'soal-cerita:perbandingan-bertingkat' },
        { text: `${n1} : ${n2} = ${p} : ${q} = ${A} : ${B}; ${n2} : ${n3} = ${r} : ${s} = ${B} : ${C}. Jadi ${n1} : ${n2} : ${n3} = ${A} : ${B} : ${C} (jumlah ${A + B + C} bagian).` },
        { text: `${n1} = ${A}/${A + B + C} × Rp${fmt(total)}.000 = ${rupiah(k * A * 1000)}.` },
      ],
      trickIds: ['soal-cerita:perbandingan-bertingkat'],
    }
  }
}

function umur(rng: Rng): Built {
  for (;;) {
    const d = rng.int(4, 30)
    const m = rng.int(2, 5)
    const n = rng.int(2, 8)
    if (d % (m - 1) !== 0) continue
    const youngThen = d / (m - 1)
    const youngNow = youngThen + n
    const oldNow = youngNow + d
    if (youngThen < 2) continue
    const [p, q] = two(rng)
    const askOld = rng.bool()
    return {
      stem: `Selisih umur ${p} dan adiknya, ${q}, adalah ${d} tahun. ${n} tahun yang lalu, umur ${p} ${m} kali umur ${q}. Umur ${askOld ? p : q} sekarang adalah ...`,
      value: askOld ? oldNow : youngNow,
      show: unit('tahun'),
      traps: askOld ? [oldNow - n, youngNow, oldNow + n, oldNow - 1] : [youngThen, oldNow, youngNow + n, youngNow + 1],
      step: 1,
      steps: [
        { text: `Selisih umur selalu tetap: ${d} tahun, termasuk ${n} tahun lalu.`, trickId: 'soal-cerita:umur' },
        { text: `Saat itu ${p} = ${m} × ${q}, jadi selisihnya ${m - 1} × umur ${q} = ${d} → umur ${q} saat itu = ${youngThen} tahun.` },
        { text: `Sekarang: ${q} = ${youngThen} + ${n} = ${youngNow} tahun, ${p} = ${youngNow} + ${d} = ${oldNow} tahun.` },
      ],
      trickIds: ['soal-cerita:umur'],
    }
  }
}

function rataRataGabungan(rng: Rng): Built {
  for (;;) {
    const n1 = rng.pick([20, 24, 25, 30, 32, 36, 40])
    const r1 = rng.int(60, 80)
    const n2 = rng.pick([4, 5, 6, 8, 10])
    const x = rng.int(r1 + 5, 96)
    const sum = r1 * n1 + x * n2
    if (sum % (n1 + n2) !== 0) continue
    const r2 = sum / (n1 + n2)
    return {
      stem: `Nilai rata-rata ${n1} peserta pelatihan adalah ${r1}. Setelah ${n2} peserta susulan ikut ujian, nilai rata-rata seluruh peserta menjadi ${r2}. Nilai rata-rata peserta susulan adalah ...`,
      value: x,
      show: fmt,
      traps: [2 * r2 - r1, r2 + (r2 - r1), Math.round((r1 + r2) / 2), x + 2],
      step: 1,
      steps: [
        { text: 'Bekerja dengan total, bukan dengan rata-rata: total = rata-rata × banyak data.', trickId: 'soal-cerita:rata-rata-gabungan' },
        { text: `Total akhir = ${r2} × ${n1 + n2} = ${fmt(r2 * (n1 + n2))}; total awal = ${r1} × ${n1} = ${fmt(r1 * n1)}.` },
        { text: `Total peserta susulan = ${fmt(r2 * (n1 + n2) - r1 * n1)}, rata-ratanya = ${fmt(r2 * (n1 + n2) - r1 * n1)} : ${n2} = ${x}.` },
      ],
      trickIds: ['soal-cerita:rata-rata-gabungan'],
    }
  }
}

function untungRugi(rng: Rng): Built {
  const buy = rng.pick([40_000, 50_000, 60_000, 80_000, 120_000, 150_000, 200_000])
  const pctVal = rng.pick([10, 15, 20, 25, 30, 40, 50])
  const sell = (buy * (100 + pctVal)) / 100
  if (rng.bool()) {
    return {
      stem: `Seorang pedagang menjual barang seharga ${rupiah(sell)} dan memperoleh untung ${pctVal}%. Harga beli barang tersebut adalah ...`,
      value: buy,
      show: rupiah,
      traps: [(sell * (100 - pctVal)) / 100, buy + 5_000, buy - 5_000, sell - pctVal * 1000],
      step: 2_500,
      steps: [
        { text: `Persen untung dihitung dari harga BELI: harga jual = ${100 + pctVal}% × harga beli.`, trickId: 'soal-cerita:untung-rugi' },
        { text: `Harga beli = ${rupiah(sell)} : ${fmt((100 + pctVal) / 100)} = ${rupiah(buy)}. Jebakan: ${rupiah(sell)} × ${100 - pctVal}% = ${rupiah((sell * (100 - pctVal)) / 100)}.` },
      ],
      trickIds: ['soal-cerita:untung-rugi'],
    }
  }
  const fromSell = Math.round(((sell - buy) / sell) * 1000) / 10
  return {
    stem: `Sebuah barang dibeli seharga ${rupiah(buy)} lalu dijual seharga ${rupiah(sell)}. Persentase keuntungannya adalah ...`,
    value: pctVal,
    show: (n) => `${fmt(n)}%`,
    traps: [fromSell, pctVal + 5, pctVal - 5, pctVal * 2],
    step: 5,
    steps: [
      { text: 'Persen untung = untung / harga beli × 100%.', trickId: 'soal-cerita:untung-rugi' },
      { text: `Untung = ${rupiah(sell - buy)}; ${rupiah(sell - buy)} / ${rupiah(buy)} × 100% = ${pctVal}%. Jebakan: membagi dengan harga jual → ${fmt(fromSell)}%.` },
    ],
    trickIds: ['soal-cerita:untung-rugi'],
  }
}

function bungaTunggal(rng: Rng): Built {
  for (;;) {
    const m = rng.pick([1_000_000, 1_200_000, 2_000_000, 2_400_000, 3_000_000, 5_000_000, 6_000_000])
    const p = rng.pick([6, 8, 9, 10, 12, 15])
    const months = rng.pick([3, 4, 6, 8, 9, 10, 18, 24])
    const interest = (m * p * months) / 1200
    if (!Number.isInteger(interest) || interest % 1000 !== 0) continue
    const [name] = two(rng)
    return {
      stem: `${name} menabung ${rupiah(m)} di bank dengan bunga tunggal ${p}% per tahun. Jumlah tabungan ${name} setelah ${months} bulan adalah ...`,
      value: m + interest,
      show: rupiah,
      traps: [interest, m + (m * p * months) / 100, m + (m * p) / 100, m + interest + 10_000],
      step: 10_000,
      steps: [
        { text: 'Bunga tunggal = modal × persen per tahun × (bulan / 12).', trickId: 'soal-cerita:bunga-tunggal' },
        { text: `${rupiah(m)} × ${p}% × ${months}/12 = ${rupiah(interest)}.` },
        { text: `Yang ditanya jumlah tabungan: ${rupiah(m)} + ${rupiah(interest)} = ${rupiah(m + interest)}.` },
      ],
      trickIds: ['soal-cerita:bunga-tunggal'],
    }
  }
}

function barisKursi(rng: Rng): Built {
  const a = rng.int(10, 24)
  const perEnd = rng.bool(0.5)
  const d = perEnd ? 4 : rng.pick([2, 3, 4])
  const n = rng.int(8, 20)
  const last = a + (n - 1) * d
  return {
    stem: perEnd
      ? `Pada sebuah aula terdapat ${n} baris kursi. Baris pertama berisi ${a} kursi dan setiap baris berikutnya bertambah 2 kursi di setiap ujungnya. Banyak kursi pada baris terakhir adalah ...`
      : `Pada sebuah aula terdapat ${n} baris kursi. Baris pertama berisi ${a} kursi dan setiap baris berikutnya bertambah ${d} kursi. Banyak kursi pada baris terakhir adalah ...`,
    value: last,
    show: unit('kursi'),
    traps: perEnd ? [a + (n - 1) * 2, last + 4, a + n * 4, last - 4] : [a + n * d, last - d, last + d, a + (n - 1) * (d + 1)],
    step: 2,
    steps: [
      perEnd
        ? { text: 'Bertambah 2 kursi di SETIAP ujung berarti bertambah 2 + 2 = 4 kursi per baris.', trickId: 'deret:selisih' }
        : { text: `Banyak kursi membentuk barisan aritmetika dengan beda ${d}.`, trickId: 'deret:selisih' },
      { text: `Uₙ = a + (n − 1)b = ${a} + ${n - 1} × ${d} = ${last} kursi.` },
    ],
    trickIds: ['deret:selisih'],
  }
}

const VARIANTS: ((rng: Rng) => Built)[] = [
  kerjaBersama,
  tambahanPekerja,
  pekerjaBerhenti,
  berpapasan,
  menyusul,
  rataRataKecepatan,
  diskon,
  perbandinganBertingkat,
  umur,
  rataRataGabungan,
  untungRugi,
  bungaTunggal,
  barisKursi,
]

export function generateSoalCerita(rng: Rng, seed: number): Question {
  return finish(rng, seed, rng.pick(VARIANTS)(rng))
}
