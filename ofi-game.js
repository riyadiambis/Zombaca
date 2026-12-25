// Penghubung game Ofilabs: pilihan kelas, bank soal kelas 1 sampai 9, dan laporan skor ke web Ofilabs.
// Dimuat paling awal di setiap game. Tanpa Ofilabs pun game tetap jalan sendiri.
(function (akar) {
  'use strict'
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
  const ambil = (d) => d[R(0, d.length - 1)]
  const acak = (d) => { const a = d.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i);[a[i], a[j]] = [a[j], a[i]] } return a }
  const fpb = (a, b) => (b ? fpb(b, a % b) : Math.abs(a))
  const kpk = (a, b) => (a * b) / fpb(a, b)
  // Angka gaya Indonesia: 1.250 dan 0,75. Tanda minus dibuat jelas.
  const n = (x) => { const [u, d] = String(Math.round(Math.abs(x) * 1000) / 1000).split('.'); return (x < 0 ? '-' : '') + u.replace(/\B(?=(\d{3})+$)/g, '.') + (d ? ',' + d : '') }
  const pec = (a, b) => { const g = fpb(a, b); return b / g === 1 ? n(a / g) : a / g + '/' + b / g }

  // Setiap topik: [nama, pembuat soal]. Pembuat mengembalikan { q, a, h, s } (soal, jawaban, petunjuk, pilihan salah yang masuk akal).
  const T = {
    1: [
      ['Tambah', () => { const a = R(1, 10), b = R(1, 9); return { q: `${a} + ${b} = ...`, a: a + b, h: `Mulai dari ${a}, hitung maju ${b} kali.` } }],
      ['Kurang', () => { const a = R(5, 18), b = R(1, Math.min(9, a - 1)); return { q: `${a} - ${b} = ...`, a: a - b, h: `Mulai dari ${a}, hitung mundur ${b} kali.` } }],
      ['Angka Hilang', () => { const a = R(1, 9), c = R(a + 1, 15); return { q: `${a} + ☐ = ${c}`, a: c - a, h: `Dari ${a} sampai ${c} ada berapa langkah?` } }],
      ['Urutan Angka', () => { const a = R(1, 14), l = ambil([1, 2]); return { q: `${a}, ${a + l}, ${a + 2 * l}, ☐`, a: a + 3 * l, h: `Angkanya selalu bertambah ${l}.` } }],
      ['Cerita', () => { const a = R(3, 10), b = R(1, Math.min(8, a - 1)); return Math.random() < 0.5 ? { q: `Mika punya ${a} permen, diberi ${b} lagi. Jadi berapa?`, a: a + b, h: 'Diberi berarti ditambah.' } : { q: `Raka punya ${a} kue, dimakan ${b}. Sisa berapa?`, a: a - b, h: 'Dimakan berarti dikurangi.' } }],
    ],
    2: [
      ['Tambah', () => { const a = R(12, 60), b = R(8, 39); return { q: `${a} + ${b} = ...`, a: a + b, h: 'Jumlahkan satuannya dulu, lalu puluhannya.', s: [a + b + 10, a + b - 10, a + b - 1] } }],
      ['Kurang', () => { const a = R(31, 95), b = R(8, a - 12); return { q: `${a} - ${b} = ...`, a: a - b, h: 'Kalau satuannya kurang, pinjam 1 puluhan.', s: [a - b + 10, a - b - 10, a - b + 2] } }],
      ['Kali', () => { const a = ambil([2, 3, 4, 5, 10]), b = R(2, 9); return { q: `${b} x ${a} = ...`, a: a * b, h: `${b} x ${a} artinya ${a} dijumlahkan ${b} kali.`, s: [a * b + a, a * b - a, a + b] } }],
      ['Angka Hilang', () => { const a = R(10, 40), c = a + R(5, 40); return { q: `${a} + ☐ = ${c}`, a: c - a, h: `Coba ${c} - ${a}.` } }],
      ['Nilai Tempat', () => { const p = R(2, 9), s = R(1, 9); return { q: `${p} puluhan dan ${s} satuan = ...`, a: p * 10 + s, h: `${p} puluhan sama dengan ${p * 10}.`, s: [s * 10 + p, p + s, p * 10 + s + 10] } }],
    ],
    3: [
      ['Tambah dan Kurang', () => { const a = R(120, 600), b = R(35, 299); return Math.random() < 0.5 ? { q: `${a} + ${b} = ...`, a: a + b, h: 'Mulai dari satuan, lalu puluhan, lalu ratusan.', s: [a + b + 10, a + b - 100, a + b - 10] } : { q: `${a + b} - ${b} = ...`, a: a, h: 'Kurangi dari satuan. Pinjam kalau tidak cukup.', s: [a + 10, a - 10, a + 100] } }],
      ['Kali', () => { const a = R(3, 9), b = R(3, 9); return { q: `${a} x ${b} = ...`, a: a * b, h: `Ingat ${a} x ${b - 1} = ${a * (b - 1)}, lalu tambah ${a}.`, s: [a * b + a, a * b - b, a * b + 1] } }],
      ['Bagi', () => { const a = R(2, 9), b = R(2, 9); return { q: `${a * b} : ${a} = ...`, a: b, h: `${a} dikali berapa hasilnya ${a * b}?` } }],
      ['Angka Hilang', () => { const a = R(2, 9), b = R(2, 9); return { q: `${a} x ☐ = ${a * b}`, a: b, h: `Coba ${a * b} : ${a}.` } }],
      ['Pecahan', () => { const p = ambil([2, 3, 4, 5]), k = R(2, 6); return { q: `1/${p} dari ${p * k} = ...`, a: k, h: `Bagi ${p * k} menjadi ${p} bagian sama banyak.`, s: [p * k - p, k + 1, p] } }],
    ],
    4: [
      ['Kali Besar', () => { const a = R(12, 49), b = R(3, 9); return { q: `${a} x ${b} = ...`, a: a * b, h: `Pecah jadi ${Math.floor(a / 10) * 10} x ${b} dan ${a % 10} x ${b}.`, s: [a * b + 10, a * b - b, a * b + b] } }],
      ['Bagi', () => { const b = R(3, 9), h = R(11, 25); return { q: `${b * h} : ${b} = ...`, a: h, h: `Cari angka yang dikali ${b} hasilnya ${b * h}.`, s: [h + 1, h - 1, h + 10] } }],
      ['Pecahan', () => { const p = ambil([5, 7, 9, 11]), a = R(1, p - 3), b = R(1, p - a - 1); return { q: `${a}/${p} + ${b}/${p} = ...`, a: pec(a + b, p), h: 'Penyebutnya sama, jadi cukup jumlahkan pembilangnya.', s: [`${a + b}/${p * 2}`, pec(a + b + 1, p), pec(Math.max(1, a + b - 1), p)] } }],
      ['Keliling', () => { const p = R(6, 15), l = R(2, p - 1); return { q: `Persegi panjang ${p} cm x ${l} cm. Kelilingnya ... cm`, a: 2 * (p + l), h: 'Keliling = 2 x (panjang + lebar).', s: [p * l, p + l, 2 * p + l] } }],
      ['Luas', () => { const p = R(4, 12), l = R(3, 9); return { q: `Persegi panjang ${p} cm x ${l} cm. Luasnya ... cm²`, a: p * l, h: 'Luas = panjang x lebar.', s: [2 * (p + l), p + l, p * l + p] } }],
    ],
    5: [
      ['KPK', () => { let a, b; do { a = R(4, 12); b = R(4, 15) } while (a === b || kpk(a, b) > 72); return { q: `KPK dari ${a} dan ${b} = ...`, a: kpk(a, b), h: 'Cari kelipatan terkecil yang sama.', s: [a * b, fpb(a, b), kpk(a, b) * 2] } }],
      ['FPB', () => { const g = R(3, 9); let x, y; do { x = R(2, 6); y = R(2, 7) } while (fpb(x, y) !== 1); return { q: `FPB dari ${g * x} dan ${g * y} = ...`, a: g, h: 'Cari pembagi terbesar yang sama.', s: [g * 2, 1, x * y * g] } }],
      ['Pecahan', () => { const [p, r] = ambil([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5], [4, 5]]), a = 1, b = R(1, r - 1), k = kpk(p, r); return { q: `${a}/${p} + ${b}/${r} = ...`, a: pec(a * k / p + b * k / r, k), h: `Samakan penyebutnya jadi ${k}.`, s: [`${a + b}/${p + r}`, `${a + b}/${k}`, pec(a * k / p + b * k / r + 1, k)] } }],
      ['Desimal', () => { const a = R(11, 89) / 10, b = R(11, 59) / 10; return { q: `${n(a)} + ${n(b)} = ...`, a: a + b, h: 'Luruskan komanya, baru dijumlahkan.', s: [a + b + 1, a + b - 0.1, (a + b) / 10] } }],
      ['Volume', () => { const s = R(2, 6); return { q: `Kubus dengan rusuk ${s} cm. Volumenya ... cm³`, a: s ** 3, h: 'Volume kubus = rusuk x rusuk x rusuk.', s: [s * s, 6 * s * s, 3 * s] } }],
    ],
    6: [
      ['Hitung Campuran', () => { const a = R(10, 40), b = R(2, 9), c = R(2, 9); return { q: `${a} + ${b} x ${c} = ...`, a: a + b * c, h: 'Perkalian dikerjakan lebih dulu.', s: [(a + b) * c, a + b + c, a + b * c + b] } }],
      ['Bilangan Negatif', () => { const a = R(2, 9), b = a + R(2, 9); return { q: `${a} - ${b} = ...`, a: a - b, h: `Di garis bilangan, dari ${a} mundur ${b} langkah melewati 0.`, s: [b - a, a + b, a - b - 1] } }],
      ['Persen', () => { const p = ambil([10, 20, 25, 50, 75]), t = R(2, 12) * 20; return { q: `${p}% dari ${t} = ...`, a: p * t / 100, h: `${p}% artinya ${pec(p, 100)}.`, s: [p, t - p, p * t / 50] } }],
      ['Perbandingan', () => { let a, b; do { a = R(2, 5); b = R(2, 7) } while (fpb(a, b) !== 1); const k = R(3, 9); return { q: `Raka : Mika = ${a} : ${b}. Raka punya ${a * k}. Mika punya ...`, a: b * k, h: `${a} bagian = ${a * k}. Cari 1 bagian dulu.`, s: [a * k + b, b * k + k, (a + b) * k] } }],
      ['Volume Balok', () => { const p = R(4, 10), l = R(2, 6), t = R(2, 5); return { q: `Balok ${p} x ${l} x ${t} cm. Volumenya ... cm³`, a: p * l * t, h: 'Volume = panjang x lebar x tinggi.', s: [p * l, p + l + t, 2 * (p * l + p * t + l * t)] } }],
    ],
    7: [
      ['Bilangan Bulat', () => { const a = -R(2, 15), b = R(2, 12); return Math.random() < 0.5 ? { q: `${a} - (-${b}) = ...`, a: a + b, h: 'Mengurangi bilangan negatif sama dengan menambah.', s: [a - b, b - a, a + b + 1] } : { q: `${a} x ${b} = ...`, a: a * b, h: 'Negatif dikali positif hasilnya negatif.', s: [-a * b, a + b, a * b - b] } }],
      ['Aljabar', () => { const a = R(2, 8), b = R(1, 6), c = R(1, 7); return { q: `${a}x + ${b} + ${c}x = ...`, a: `${a + c}x + ${b}`, h: 'Hanya suku yang sama-sama punya x yang dijumlahkan.', s: [`${a + b + c}x`, `${a + c + 1}x + ${b}`, `${a}x + ${b + c}`] } }],
      ['Persamaan', () => { const x = R(2, 12), a = R(2, 6), b = R(1, 15); return { q: `${a}x + ${b} = ${a * x + b}. Nilai x = ...`, a: x, h: `Kurangi ${b} di kedua sisi, lalu bagi ${a}.`, s: [a * x, x + b, x + 1] } }],
      ['Diskon', () => { const h = R(4, 20) * 10000, d = ambil([10, 20, 25, 50]); return { q: `Harga Rp${n(h)}, diskon ${d}%. Bayar Rp...`, a: h * (100 - d) / 100, h: `Yang dibayar ${100 - d}% dari harga.`, s: [h * d / 100, h - d * 100, h * (100 - d) / 100 + 5000] } }],
      ['Sudut', () => { const a = R(25, 155); return { q: `Dua sudut berpelurus. Satu ${a}°, satunya ...°`, a: 180 - a, h: 'Sudut berpelurus jumlahnya 180°.', s: [a === 90 ? 80 : Math.abs(90 - a), 360 - a, 190 - a] } }],
    ],
    8: [
      ['Pangkat', () => { const p = ambil([2, 3, 5]), a = R(2, 5), b = R(2, 4); return { q: `${p}^${a} x ${p}^${b} = ...`, a: `${p}^${a + b}`, h: 'Bilangan pokok sama, pangkatnya dijumlahkan.', s: [`${p}^${a * b === a + b ? a * b + 1 : a * b}`, `${p * p}^${a + b}`, `${p}^${a + b + 2}`] } }],
      ['Akar', () => { const a = R(6, 20); return { q: `√${a * a} = ...`, a: a, h: `Bilangan berapa yang dikali dirinya sendiri hasilnya ${a * a}?`, s: [a + 1, a - 1, a + 10] } }],
      ['Pythagoras', () => { const [a, b, c] = ambil([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = c < 10 ? R(1, 4) : 1; return { q: `Sisi siku-siku ${a * k} dan ${b * k}. Sisi miringnya ...`, a: c * k, h: 'a² + b² = c².', s: [(a + b) * k, c * k + 1, c * k + k + 1] } }],
      ['Persamaan', () => { const x = R(2, 9), a = R(4, 8), c = R(2, a - 1), b = R(1, 9); return { q: `${a}x - ${b} = ${c}x + ${(a - c) * x - b}. Nilai x = ...`.replace('+ -', '- '), a: x, h: 'Kumpulkan x di satu sisi, angka di sisi lain.', s: [x + 1, x - 1, x + 2] } }],
      ['Gradien', () => { const m = R(2, 6), x = R(1, 4), d = R(2, 4), y = R(1, 6); return { q: `Gradien garis lewat (${x}, ${y}) dan (${x + d}, ${y + m * d}) = ...`, a: m, h: 'Gradien = selisih y dibagi selisih x.', s: [m * d, `1/${m}`, m + 1] } }],
    ],
    9: [
      ['Kuadrat', () => { let a, b; do { a = R(2, 8); b = R(1, 9) } while (a === b); return { q: `x² + ${a + b}x + ${a * b} = (x + ${Math.min(a, b)})(x + ...)`, a: Math.max(a, b), h: `Dua bilangan yang dikali ${a * b} dan dijumlah ${a + b}.`, s: [a + b, a * b, Math.max(a, b) + 1] } }],
      ['Pangkat Negatif', () => { const p = R(2, 5), k = R(2, 3); return { q: `${p}^-${k} = ...`, a: `1/${p ** k}`, h: 'Pangkat negatif artinya 1 dibagi pangkat positifnya.', s: [`-${p ** k}`, `1/${p * k === p ** k ? p * k + 1 : p * k}`, p ** k] } }],
      ['Peluang', () => { const m = R(2, 6), b = R(2, 7); return { q: `${m} bola merah, ${b} bola biru. Peluang terambil merah = ...`, a: pec(m, m + b), h: 'Peluang = yang diinginkan dibagi semua bola.', s: [`${m}/${b}`, m === b ? '1/3' : pec(b, m + b), `1/${m + b + 1}`] } }],
      ['Kesebangunan', () => { const a = R(3, 8), k = R(2, 4), b = a + R(1, 5); return { q: `Dua segitiga sebangun. Sisi ${a} jadi ${a * k}. Sisi ${b} jadi ...`, a: b * k, h: `Semua sisi dikali ${k}.`, s: [b + a * k - a, b * k + k, b + k] } }],
      ['Tabung', () => { const r = ambil([7, 14]), t = R(2, 10); return { q: `Tabung jari-jari ${r} cm, tinggi ${t} cm. Volumenya ... cm³ (π = 22/7)`, a: 22 / 7 * r * r * t, h: 'Volume = π x r x r x t.', s: [2 * 22 / 7 * r * t, 22 / 7 * r * t, 22 / 7 * r * r * t + 22] } }],
    ],
  }

  const teks = (v) => (typeof v === 'number' ? n(v) : String(v))
  const nilai = (v) => { const t = String(v); if (/^-?\d+\/\d+$/.test(t)) { const [x, y] = t.split('/'); return (x / y).toFixed(6) } return typeof v === 'number' || /^-?\d+$/.test(t) ? Number(v).toFixed(6) : t }
  function satuSoal(buat, jumlahPilihan) {
    const m = buat(), a = teks(m.a), set = new Set([a]), ada = new Set([nilai(m.a)])
    // Dua pilihan yang nilainya sama (2/10 dan 1/5) tidak boleh muncul bersama.
    const tambah = (s) => { if (set.size < jumlahPilihan && !ada.has(nilai(s))) { ada.add(nilai(s)); set.add(teks(s)) } }
    for (const s of m.s || []) tambah(s)
    // Pengecoh tambahan di sekitar jawaban. Tidak negatif bila jawabannya tidak negatif.
    for (let i = 1, k = typeof m.a === 'number' && m.a % 1 ? 0.1 : 1; set.size < jumlahPilihan && i < 60; i++) {
      if (typeof m.a === 'number') { const c = m.a + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * k; if (c >= 0 || m.a < 0) tambah(c) } else tambah(/^\d+\/\d+$/.test(a) ? pec(i, +a.split('/')[1]) : i + 1)
    }
    return { q: m.q, a, h: m.h, pilihan: acak([...set]) }
  }
  /** Soal untuk satu sesi. bagian = jumlah soal tiap zona, contoh [6, 7, 7]. */
  function buatSoal(kelas, bagian, jumlahPilihan) {
    const topik = T[kelas].slice(0, bagian.length), pakai = new Set(), hasil = []
    topik.forEach(([nama, buat], z) => {
      for (let i = 0; i < bagian[z]; i++) {
        let s, coba = 0
        do { s = satuSoal(buat, jumlahPilihan || 4) } while (pakai.has(s.q) && ++coba < 40)
        pakai.add(s.q)
        hasil.push(Object.assign(s, { no: hasil.length + 1, zona: z + 1, topik: nama }))
      }
    })
    return { topik: topik.map((t) => t[0]), soal: hasil }
  }

  const OFI = { buatSoal, kelas: '', bank: false, T }
  akar.OFI = OFI
  if (typeof document === 'undefined') { if (typeof module !== 'undefined') module.exports = OFI; return }

  // Di dalam Ofilabs game dijalankan terkurung, jadi penyimpanan browser bisa ditolak. Ganti dengan ingatan sementara.
  try { akar.localStorage.length } catch (_) {
    const isi = new Map(), palsu = { getItem: (k) => (isi.has(k) ? isi.get(k) : null), setItem: (k, v) => isi.set(k, String(v)), removeItem: (k) => isi.delete(k), clear: () => isi.clear(), key: () => null, length: 0 }
    try { Object.defineProperty(akar, 'localStorage', { value: palsu }) } catch (_) { /* abaikan */ }
  }

  const p = new URLSearchParams(location.search), ini = document.currentScript
  const game = ini.dataset.game, daftar = (ini.dataset.kelas || '').split(',').filter(Boolean), asli = ini.dataset.asli || ''
  OFI.tanam = akar.parent !== akar
  OFI.nama = (p.get('nama') || '').replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 20)
  let kelas = p.get('kelas') || ''
  // Kelas siswa di luar daftar game: pakai yang terdekat.
  if (kelas && daftar.length && !daftar.includes(kelas)) kelas = daftar.reduce((a, b) => (Math.abs(b - kelas) < Math.abs(a - kelas) ? b : a))
  OFI.kelas = kelas || asli || daftar[0] || ''
  OFI.bank = daftar.length > 1 && !!kelas && kelas !== asli && !!T[kelas]

  const kirim = (jenis, isi) => { if (OFI.tanam) akar.parent.postMessage(Object.assign({ sumber: 'ofi-game', jenis, game, kelas: OFI.kelas }, isi), '*') }
  let awal = Date.now(), sudah = false
  /** Dipanggil game saat sesi baru dimulai dan saat selesai. */
  OFI.mulai = () => { awal = Date.now(); sudah = false; kirim('mulai') }
  OFI.selesai = (benar, total) => { if (sudah) return; sudah = true; kirim('selesai', { benar: Math.max(0, Math.round(benar)), total: Math.round(total), detik: Math.round((Date.now() - awal) / 1000) }) }

  if (OFI.tanam) document.documentElement.classList.add('ofi-tanam')
  // Layar pembuka bersama: pemandangan game tetap terlihat, ditambah judul, pilihan kelas, dan tombol Main.
  // data-mulai = tombol mulai asli yang ditekan otomatis. data-tutup = layar pembuka asli yang disembunyikan.
  // data-gambar = sampul game. Dipakai bila pemandangan aslinya kurang menarik untuk pembuka.
  const { judul, ket, mulai, tutup, atur, gambar } = ini.dataset
  if (!judul) return
  const css = document.createElement('style')
  css.textContent = `${tutup ? `.ofi-buka :is(${tutup}){display:none!important}` : ''}
#ofi-buka{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:16px;padding:max(22px,env(safe-area-inset-top)) 18px max(20px,env(safe-area-inset-bottom));text-align:center;color:#fff;font-family:"Baloo 2",system-ui,sans-serif;background:linear-gradient(180deg,rgba(9,30,96,.62) 0,rgba(9,30,96,0) 38%,rgba(9,30,96,0) 48%,rgba(9,30,96,.6) 88%);overflow:auto}
#ofi-buka.sampul{background:#0A2A80}#ofi-buka.sampul>:not(.latar){position:relative}#ofi-buka .latar{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);max-width:none;object-fit:cover;filter:blur(14px) brightness(.72)}#ofi-buka .foto{width:min(100%,520px,calc((100dvh - 400px)*1.5));min-width:min(100%,250px);border-radius:24px;border:5px solid #fff;box-shadow:0 14px 34px rgba(9,30,96,.4)}
#ofi-buka h1{margin:0;color:#fff;font-weight:800;font-size:clamp(38px,10vw,68px);line-height:.98;letter-spacing:-.01em;text-shadow:0 4px 0 rgba(9,30,96,.55)}
#ofi-buka p{margin:8px 0 0;font-size:18px;font-weight:700;line-height:1.35;text-shadow:0 2px 6px rgba(9,30,96,.7)}
#ofi-buka .bawah{display:grid;justify-items:center;gap:12px;width:100%;max-width:560px}
#ofi-buka .hias:empty{display:none}#ofi-buka .hias{display:grid;grid-template-columns:repeat(3,minmax(0,150px));gap:8px;justify-content:center;width:100%}#ofi-buka .hias svg{width:100%;height:auto}@media(max-height:520px){#ofi-buka .hias{grid-template-columns:repeat(6,minmax(0,120px))}}
#ofi-buka .kls{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
#ofi-buka .kls button{width:46px;height:46px;border:0;border-radius:14px;background:rgba(255,255,255,.92);color:#0A2A80;font:800 21px "Baloo 2",sans-serif;cursor:pointer}
#ofi-buka .kls button[aria-pressed=true]{background:#FFD95A;box-shadow:0 0 0 3px #fff}
#ofi-buka .main{min-width:220px;min-height:62px;padding:0 34px;border:0;border-radius:20px;background:#FF8A1E;color:#fff;font:800 28px "Baloo 2",sans-serif;box-shadow:0 6px 0 #C25A00;cursor:pointer}
#ofi-buka .main:active{transform:translateY(5px);box-shadow:0 1px 0 #C25A00}
#ofi-buka .main:disabled{background:#8FA3D6;box-shadow:0 6px 0 #6379B4}
#ofi-buka .atur{min-height:44px;border:0;background:none;color:#fff;font:700 16px "Baloo 2",sans-serif;text-decoration:underline;cursor:pointer}
#ofi-buka button:focus-visible{outline:4px solid #fff;outline-offset:3px}
@media(max-height:520px){#ofi-buka.sampul{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:1fr auto;column-gap:22px;align-items:center}#ofi-buka.sampul .foto{grid-column:1;grid-row:1/3;width:min(100%,calc((100dvh - 40px)*1.5));justify-self:center}#ofi-buka.sampul .bawah{grid-column:2}#ofi-buka.sampul .kls{flex-wrap:wrap}#ofi-buka .foto{border-width:4px}#ofi-buka{padding-top:12px;gap:6px}#ofi-buka h1{font-size:40px}#ofi-buka p{font-size:16px;margin-top:2px}#ofi-buka .bawah{max-width:none;display:flex;flex-wrap:wrap;justify-content:center;align-items:center}#ofi-buka .kls{flex-wrap:nowrap;gap:6px}#ofi-buka .kls button{width:44px;height:44px}#ofi-buka .main{min-width:150px;min-height:52px;font-size:24px}}`
  document.head.appendChild(css)
  document.documentElement.classList.add('ofi-buka')
  addEventListener('DOMContentLoaded', () => {
    const el = document.createElement('div')
    el.id = 'ofi-buka'
    el.innerHTML = '<div><h1></h1><p></p></div><div class="hias"></div><div class="bawah"><span class="tanya" id="ofi-kls"></span><div class="kls" role="group" aria-labelledby="ofi-kls"></div><button type="button" class="main">Main</button></div>'
    el.querySelector('h1').textContent = judul
    el.querySelector('p').textContent = ket || ''
    if (gambar) {
      el.className = 'sampul'
      const buat = (kelas) => Object.assign(document.createElement('img'), { src: gambar, alt: '', className: kelas })
      el.prepend(buat('latar'))
      el.querySelector('.hias').replaceWith(buat('foto'))
    }
    const tombol = el.querySelector('.main'), kls = el.querySelector('.kls')
    if (daftar.length > 1) {
      el.querySelector('.tanya').textContent = 'Kelas berapa?'
      for (const d of daftar) {
        const b = document.createElement('button')
        b.type = 'button'; b.textContent = d; b.setAttribute('aria-label', 'Kelas ' + d); b.setAttribute('aria-pressed', String(d === kelas))
        b.onclick = () => { if (d !== kelas) { p.set('kelas', d); location.search = p.toString() } }
        kls.appendChild(b)
      }
      tombol.disabled = !kelas
    } else kls.remove()
    const buka = () => { el.remove(); document.documentElement.classList.remove('ofi-buka') }
    tombol.onclick = () => { buka(); if (mulai) document.querySelector(mulai).click() }
    if (atur) {
      const a = document.createElement('button')
      a.type = 'button'; a.className = 'atur'; a.textContent = atur; a.onclick = buka
      el.querySelector('.bawah').appendChild(a)
    }
    document.body.appendChild(el)
  })
})(typeof window === 'undefined' ? globalThis : window)
