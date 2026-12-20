/**
 * Mengubah spreadsheet tim "Data Univ Orbidu" menjadi data kampus untuk frontend.
 *
 *   node scripts/import-kampus.mjs
 *
 * Hasil:
 * - src/data/kampus/ptn.json: 146 PTN (PTN Akademik, PTN Vokasi, PTKIN).
 * - src/data/kampus/prodi.json: prodi PTN beserta daya tampung SNBP 2026.
 * - src/data/kampus/lainnya.json: PTS, sekolah kedinasan, dan kampus luar negeri.
 * - src/data/kampus/prodi-lainnya.json: prodi PTS, kedinasan (dengan prospek karier),
 *   dan kampus luar negeri Asia (dengan bidang studi). Tanpa daya tampung.
 *
 * Data dirapikan saat diimpor:
 * - huruf kapital semua diubah jadi huruf judul;
 * - spasi dan baris baru di ujung teks dibuang;
 * - singkatan nama prodi dipanjangkan ("PEND." → "Pendidikan");
 * - salah ketik yang diketahui diperbaiki.
 * Angka tidak diubah. Jalankan ulang skrip ini setiap kali spreadsheet diperbarui.
 * Lihat docs/RENCANA_PELUNCURAN_PUBLIK.md bagian 6.1.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SHEET_ID = "1VqXdIcA3bq7bjqPLd5t2XJ4nnWnXnMJVXCnSVEwxX08";
const SHEET_PTN = "PTN";
const SHEET_PRODI = ["Prodi PTN Akademik ", "Prodi PTN Vokasi", "Prodi PTKIN "];
const OUT = join(dirname(fileURLToPath(import.meta.url)), "../src/data/kampus");

// ── CSV ─────────────────────────────────────────────────────────────────────

async function fetchSheet(name) {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Gagal mengambil sheet "${name}": HTTP ${res.status}`);
  return parseCsv(await res.text());
}

/** Pengurai CSV sederhana (kolom dalam tanda kutip, "" sebagai kutip). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (ch !== "\r") cell += ch;
  }
  if (cell || row.length) rows.push([...row, cell]);
  return rows;
}

// ── Perapian teks ───────────────────────────────────────────────────────────

const rapat = (s) => s.replace(/\s+/g, " ").trim();

/** Kata sambung yang tetap huruf kecil di tengah judul. */
const KECIL = new Set(["dan", "di", "ke", "dari", "untuk", "yang", "dengan", "atau", "pada", "serta", "dalam", "bagi", "of", "and", "the", "in"]);
/** Singkatan yang tetap huruf kapital. Kata tanpa huruf vokal juga dibiarkan kapital. */
const AKRONIM = new Set([
  "UIN", "UPN", "ISI", "ISBI", "IPB", "ITB", "ITS", "PENS", "PAUD", "PGPAUD", "IPA", "IPS", "PPKN", "PGSD", "TI", "K3",
  "D3", "D4", "S1", "II", "III", "IV", "VI", "BJ", "KH", "NTB", "NTT", "DKV", "AI", "IT", "SDM", "MICE", "PLS", "PG", "SD",
  "TV", "HIV", "RI", "PNJ", "USK", "AUD", "SMK", "TIK", "MIPA", "ICT", "PJOK", "UKM", "DI", "DKI", "PSDKU", "UNESA", "UT",
  "UPI", "SITH", "FTI", "FITB", "FMIPA", "STEI", "FTTM", "FSRD", "PKO", "PIPS", "PLB", "IP", "SI", "IH", "IKS", "KH",
]);

function judulKata(word, index) {
  // Pisahkan tanda baca di depan/belakang: ("VETERAN") → " + VETERAN + "
  const m = word.match(/^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$/);
  const [, pre, core, post] = m;
  if (!core) return word;
  const bare = core.replace(/\./g, "").toUpperCase();
  let out;
  if (AKRONIM.has(bare) || (/^[A-Z]+$/i.test(bare) && !/[AIUEO]/i.test(bare)) || /\d/.test(bare)) out = core.toUpperCase();
  else if (index > 0 && KECIL.has(core.toLowerCase())) out = core.toLowerCase();
  else out = core.toLowerCase().replace(/(^|[-/])([a-z])/g, (_, sep, c) => sep + c.toUpperCase());
  return pre + out + post;
}

const judul = (s) => rapat(s).split(" ").map(judulKata).join(" ");

/** Singkatan dan salah ketik di nama prodi (ditulis kapital, sebelum diubah jadi judul). */
const PERBAIKAN_PRODI = [
  [/\bPENDIDKAN\b/g, "PENDIDIKAN"],
  [/\bPEND\.\s*/g, "PENDIDIKAN "],
  [/\bPEND\b/g, "PENDIDIKAN"],
  [/\bBHS\b/g, "BAHASA"],
  [/\bBIMB\b/g, "BIMBINGAN"],
  [/\bADM\.\s*/g, "ADMINISTRASI "],
  [/\bADM\b/g, "ADMINISTRASI"],
  [/\bSUMB\.\s*/g, "SUMBER DAYA "],
  [/\bIL\.\s*/g, "ILMU "],
  [/\bMAJEMEN\b/g, "MANAJEMEN"],
  [/\bSATRA\b/g, "SASTRA"],
  [/\bPDSKU\b/g, "PSDKU"],
  [/\bBAHASA\.DAN\b/g, "BAHASA DAN"],
  [/\bKAB\.(?=[A-Z])/g, "KAB. "],
  [/\s*&\s*/g, " DAN "],
];

function namaProdi(raw) {
  let s = rapat(raw).toUpperCase();
  for (const [re, ganti] of PERBAIKAN_PRODI) s = s.replace(re, ganti);
  return judul(s);
}

const PROVINSI = { Yogyakarta: "DI Yogyakarta" };
const provinsi = (raw) => {
  const p = judul(raw);
  return PROVINSI[p] ?? p;
};

// ── Impor ───────────────────────────────────────────────────────────────────

const ptnRows = (await fetchSheet(SHEET_PTN)).slice(1).filter((r) => rapat(r[0] ?? ""));
const ptn = ptnRows.map((r) => ({
  id: rapat(r[0]),
  nama: judul(r[2]),
  jenis: rapat(r[3]),
  bentuk: rapat(r[4]),
  provinsi: provinsi(r[5]),
  akreditasi: rapat(r[1]),
  website: rapat(r[7] ?? "") || null,
}));
const ptnIds = new Set(ptn.map((k) => k.id));

/** Satu prodi: [id, idKampus, nama, jenjang, dayaTampungSnbp2026, portofolio | ""]. */
const prodi = [];
for (const sheet of SHEET_PRODI) {
  let kampus = "";
  for (const r of (await fetchSheet(sheet)).slice(1)) {
    if (rapat(r[0] ?? "")) kampus = rapat(r[0]);
    const id = rapat(r[4] ?? "");
    if (!id) continue;
    if (!ptnIds.has(kampus)) throw new Error(`Prodi ${id}: kampus ${kampus} tidak ada di sheet PTN`);
    const kuota = Number(rapat(r[7]));
    if (!Number.isInteger(kuota)) throw new Error(`Prodi ${id}: daya tampung "${r[7]}" bukan angka`);
    const porto = rapat(r[8] ?? "");
    prodi.push([id, kampus, namaProdi(r[5]), rapat(r[6]).toUpperCase(), kuota, porto === "—" || porto === "-" ? "" : porto]);
  }
}

// ── PTS, kedinasan, dan luar negeri ────────────────────────────────────────

/** Karakter rusak dari ekspor CSV Google Sheets ("�") untuk nama yang diketahui. */
const PERBAIKAN_KARAKTER = [
  [/T�rkiye/g, "Türkiye"],
  [/G�ttingen/g, "Göttingen"],
  [/Universit�t/g, "Universität"],
  [/J�lio/g, "Júlio"],
  [/ � /g, " – "],
  [/�/g, "–"],
];
const bersih = (raw) => PERBAIKAN_KARAKTER.reduce((t, [re, ganti]) => t.replace(re, ganti), rapat(raw ?? ""));
const situs = (raw) => {
  const w = bersih(raw);
  if (!w) return null;
  return /^https?:\/\//.test(w) ? w : `https://${w}`;
};

const lainnya = [];
const prodiLain = [];

// PTS
const ptsRows = (await fetchSheet("PTS")).slice(1).filter((r) => rapat(r[0] ?? ""));
for (const r of ptsRows) {
  lainnya.push({
    id: rapat(r[0]),
    nama: judul(r[2]),
    jenis: "PTS",
    bentuk: rapat(r[4]),
    provinsi: provinsi(r[5]),
    negara: null,
    akreditasi: rapat(r[1]) || null,
    website: situs(r[7]),
    peringkat: null,
    instansi: null,
  });
}
const ptsIds = new Set(ptsRows.map((r) => rapat(r[0])));
{
  let kampus = "";
  for (const r of (await fetchSheet(" Prodi PTS")).slice(1)) {
    if (rapat(r[0] ?? "")) kampus = rapat(r[0]);
    const id = rapat(r[4] ?? "");
    if (!id) continue;
    if (!ptsIds.has(kampus)) throw new Error(`Prodi ${id}: kampus ${kampus} tidak ada di sheet PTS`);
    prodiLain.push([id, kampus, namaProdi(r[5]), rapat(r[6]).toUpperCase(), "", ""]);
  }
}

// Sekolah kedinasan: satu baris per jurusan; nama sekolah hanya di baris pertamanya.
const JENJANG_DINAS = { "D-IV / Sarjana Terapan": "D4", "D-IV": "D4", "D-III": "D3", "S-1": "S1" };
{
  let sekolah = null;
  for (const r of (await fetchSheet("SEKDIN")).slice(1)) {
    if (rapat(r[1] ?? "")) {
      const lokasi = bersih(r[3]).replace(/\(.*?\)/g, "").trim();
      sekolah = {
        id: `K${lainnya.filter((k) => k.jenis === "Kedinasan").length + 1}`,
        nama: bersih(r[1]),
        jenis: "Kedinasan",
        bentuk: /^Politeknik/i.test(bersih(r[1])) ? "Politeknik" : /^Akademi/i.test(bersih(r[1])) ? "Akademi" : /^Institut/i.test(bersih(r[1])) ? "Institut" : "Sekolah Tinggi",
        provinsi: provinsi(lokasi.split(",").pop()),
        kota: lokasi.split(",").slice(0, -1).join(",").trim() || null,
        negara: null,
        akreditasi: null,
        website: situs(r[4]),
        peringkat: null,
        instansi: bersih(r[2]),
      };
      lainnya.push(sekolah);
    }
    const nama = bersih(r[5]);
    if (!sekolah || !nama) continue;
    const jenjang = JENJANG_DINAS[bersih(r[6])];
    if (!jenjang) throw new Error(`Jenjang kedinasan "${r[6]}" belum dikenal`);
    const n = prodiLain.filter((p) => p[1] === sekolah.id).length + 1;
    prodiLain.push([`${sekolah.id}${String(n).padStart(3, "0")}`, sekolah.id, nama, jenjang, "", bersih(r[8])]);
  }
}

// Luar negeri: kampus Asia (dengan prodi) dan daftar peringkat dunia per wilayah.
const NEGARA = {
  "United States of America": "Amerika Serikat", "United Kingdom": "Inggris", Australia: "Australia",
  "China (Mainland)": "Tiongkok", Canada: "Kanada", Germany: "Jerman", Japan: "Jepang", Egypt: "Mesir",
  Netherlands: "Belanda", "Hong Kong SAR, China": "Hong Kong, Tiongkok", "Republic of Korea": "Korea Selatan",
  "South Africa": "Afrika Selatan", Switzerland: "Swiss", Malaysia: "Malaysia", India: "India", France: "Prancis",
  "New Zealand": "Selandia Baru", Sweden: "Swedia", Taiwan: "Taiwan", Italy: "Italia", Belgium: "Belgia",
  Singapore: "Singapura", "Saudi Arabia": "Arab Saudi", Brazil: "Brasil", "United Arab Emirates": "Uni Emirat Arab",
  Tunisia: "Tunisia", Spain: "Spanyol", Argentina: "Argentina", Kazakhstan: "Kazakhstan", Israel: "Israel",
  Colombia: "Kolombia", "Türkiye": "Turki", Ireland: "Irlandia", Nigeria: "Nigeria", Denmark: "Denmark", Qatar: "Qatar",
  Chile: "Chili", Mexico: "Meksiko", Thailand: "Thailand", Ghana: "Ghana", Morocco: "Maroko", Finland: "Finlandia",
  Austria: "Austria", Portugal: "Portugal", Lebanon: "Lebanon", "Macao SAR, China": "Makau, Tiongkok",
  "Iran (Islamic Republic of)": "Iran", Jordan: "Yordania", Peru: "Peru", Oman: "Oman", Pakistan: "Pakistan",
  Ethiopia: "Etiopia", Uganda: "Uganda", Kenya: "Kenya", "Russian Federation": "Rusia", Norway: "Norwegia",
};
const BIDANG_LN = {
  "Engineering & Technology": "Teknik & Teknologi", "Natural Sciences & Mathematics": "Sains & Matematika",
  Humanities: "Humaniora", "Medicine & Health": "Kedokteran & Kesehatan", "Business & Management": "Bisnis & Manajemen",
  "Social Sciences": "Ilmu Sosial", "Arts, Design, & Architecture": "Seni, Desain & Arsitektur",
  "Computer Science & IT": "Ilmu Komputer & TI", "Agriculture & Forestry": "Pertanian & Kehutanan",
  "Education & Training": "Pendidikan", Education: "Pendidikan", Law: "Hukum",
  "Humanities & Social Sciences": "Humaniora & Ilmu Sosial", "Arts & Humanities": "Seni & Humaniora",
  Interdisciplinary: "Interdisipliner", "Other / Interdisciplinary": "Interdisipliner",
  "Journalism & Media": "Komunikasi & Media", "Communications & Media": "Komunikasi & Media",
  "Media & Communications": "Komunikasi & Media", "International Studies": "Hubungan Internasional",
  "Applied Sciences & Professions": "Ilmu Terapan", "Environmental Sciences": "Ilmu Lingkungan",
  "Human Sciences & Design": "Ilmu Manusia & Desain", "Sport Sciences": "Ilmu Olahraga", "Sports Science": "Ilmu Olahraga",
  "Sharia & Islamic Studies": "Syariah & Studi Islam", "Islamic Economics": "Ekonomi Islam", Music: "Musik",
  "Policy Science": "Ilmu Kebijakan", "Nuclear Science": "Ilmu Nuklir",
};
const kunciNama = (nama) => nama.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const lnByKunci = new Map();
for (const r of (await fetchSheet("PTLN ASIA")).slice(1).filter((r) => rapat(r[0] ?? ""))) {
  const k = {
    id: rapat(r[0]), nama: bersih(r[2]), jenis: "Luar Negeri", bentuk: "Universitas", provinsi: null,
    negara: bersih(r[3]), akreditasi: null, website: situs(r[4]), peringkat: Number(rapat(r[1])) || null, instansi: null,
  };
  lainnya.push(k);
  lnByKunci.set(kunciNama(k.nama), k);
}
{
  let kampus = "";
  for (const r of (await fetchSheet("Prodi PTLN ASIA")).slice(1)) {
    if (rapat(r[0] ?? "")) kampus = rapat(r[0]);
    const id = rapat(r[3] ?? "");
    if (!id) continue;
    const bidang = BIDANG_LN[rapat(r[2])];
    if (!bidang) throw new Error(`Bidang luar negeri "${r[2]}" belum diterjemahkan`);
    prodiLain.push([id, kampus, bersih(r[5]) || bersih(r[4]), "", bidang, bersih(r[4])]);
  }
}
{
  // Sheet PTLN: tiga daftar berdampingan (kolom 0, 6, 12): [peringkat, nama, negara, ...].
  let n = 0;
  for (const r of (await fetchSheet("PTLN")).slice(1)) {
    for (const c of [0, 6, 12]) {
      const nama = bersih(r[c + 1]);
      const negaraEn = bersih(r[c + 2]);
      if (!nama || nama === "Nama Univ" || !negaraEn || negaraEn === "Indonesia") continue;
      const kunci = kunciNama(nama);
      const peringkat = Number(rapat(r[c])) || null;
      const ada = lnByKunci.get(kunci);
      if (ada) {
        ada.peringkat ??= peringkat;
        continue;
      }
      const negara = NEGARA[negaraEn];
      if (!negara) throw new Error(`Negara "${negaraEn}" belum diterjemahkan`);
      const k = {
        id: `LN${++n}`, nama, jenis: "Luar Negeri", bentuk: "Universitas", provinsi: null, negara,
        akreditasi: null, website: situs(r[c + 3]), peringkat, instansi: null,
      };
      lainnya.push(k);
      lnByKunci.set(kunci, k);
    }
  }
}

writeFileSync(join(OUT, "lainnya.json"), `${JSON.stringify(lainnya, null, 1)}\n`);
writeFileSync(join(OUT, "prodi-lainnya.json"), `[\n${prodiLain.map((p) => JSON.stringify(p)).join(",\n")}\n]\n`);
const hitung = (j) => lainnya.filter((k) => k.jenis === j).length;
console.log(`PTS ${hitung("PTS")}, kedinasan ${hitung("Kedinasan")}, luar negeri ${hitung("Luar Negeri")}, prodi lain ${prodiLain.length}`);

writeFileSync(join(OUT, "ptn.json"), `${JSON.stringify(ptn, null, 1)}\n`);
writeFileSync(join(OUT, "prodi.json"), `[\n${prodi.map((p) => JSON.stringify(p)).join(",\n")}\n]\n`);
console.log(`${ptn.length} kampus, ${prodi.length} prodi → ${OUT}`);
