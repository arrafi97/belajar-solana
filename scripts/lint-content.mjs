// Pemeriksaan konten kursus (dijalankan di CI): npm run lint
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const akar = resolve(new URL("..", import.meta.url).pathname);
const masalah = [];
const gagal = (pesan) => masalah.push(pesan);

// 1. Glosarium
const data = JSON.parse(readFileSync(join(akar, "data/glosarium.json"), "utf8"));
if (data.istilah.length < 150) gagal(`Glosarium baru ${data.istilah.length} istilah (minimal 150).`);
const dilihat = new Set();
for (const [i, g] of data.istilah.entries()) {
  for (const kolom of ["en", "id", "arti", "kategori"]) {
    if (typeof g[kolom] !== "string" || g[kolom].trim() === "") gagal(`Glosarium #${i}: kolom "${kolom}" kosong.`);
  }
  const kunci = String(g.en).toLowerCase();
  if (dilihat.has(kunci)) gagal(`Glosarium: istilah ganda "${g.en}".`);
  dilihat.add(kunci);
}
try {
  execFileSync(process.execPath, [join(akar, "scripts/build-glosarium.mjs"), "--cek"], { stdio: "pipe" });
} catch (e) {
  gagal(String(e.stderr || e.message).trim());
}

// 2. Struktur setiap pelajaran
const folderPelajaran = join(akar, "pelajaran");
const daftar = readdirSync(folderPelajaran).filter((d) => /^\d\d-/.test(d));
if (daftar.length < 4) gagal(`Baru ada ${daftar.length} pelajaran.`);
const wajib = ["README.md", "contoh.ts", "latihan.ts", "solusi.ts", "latihan.test.ts"];
const ekspor = (berkas) =>
  [...readFileSync(berkas, "utf8").matchAll(/^export (?:async )?(?:function|const|type) (\w+)/gm)].map((m) => m[1]).sort();
for (const d of daftar) {
  for (const w of wajib) if (!existsSync(join(folderPelajaran, d, w))) gagal(`${d}: tidak ada ${w}.`);
  const l = join(folderPelajaran, d, "latihan.ts");
  const s = join(folderPelajaran, d, "solusi.ts");
  if (existsSync(l) && existsSync(s)) {
    const el = ekspor(l).join(",");
    const es = ekspor(s).join(",");
    if (el !== es) gagal(`${d}: ekspor latihan.ts (${el}) berbeda dengan solusi.ts (${es}).`);
  }
}

// 3. Tautan relatif di semua berkas Markdown harus menunjuk ke berkas yang ada
function semuaBerkas(dir) {
  return readdirSync(dir).flatMap((n) => {
    if (n === "node_modules" || n.startsWith(".")) return [];
    const p = join(dir, n);
    return statSync(p).isDirectory() ? semuaBerkas(p) : [p];
  });
}
const berkas = semuaBerkas(akar);
for (const md of berkas.filter((f) => f.endsWith(".md"))) {
  const isi = readFileSync(md, "utf8");
  for (const [, url] of isi.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(url)) continue;
    const target = resolve(dirname(md), url.split("#")[0]);
    if (!existsSync(target)) gagal(`${md.replace(akar + "/", "")}: tautan rusak -> ${url}`);
  }
}

// 4. Jangan sampai ada kunci privat yang ikut ter-commit
for (const f of berkas.filter((f) => /\.(ts|mjs|json|md)$/.test(f) && !f.endsWith("package-lock.json"))) {
  const isi = readFileSync(f, "utf8");
  if (/\[\s*(\d{1,3}\s*,\s*){63}\d{1,3}\s*\]/.test(isi)) gagal(`${f.replace(akar + "/", "")}: terlihat seperti berkas keypair (64 angka). Jangan commit kunci!`);
  if (/BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/.test(isi)) gagal(`${f.replace(akar + "/", "")}: berisi kunci privat.`);
}

if (masalah.length) {
  console.error("Lint menemukan masalah:\n- " + masalah.join("\n- "));
  process.exit(1);
}
console.log(`Lint OK: ${data.istilah.length} istilah glosarium, ${daftar.length} pelajaran, tautan dan berkas lengkap.`);
