// Membuat GLOSARIUM.md dari data/glosarium.json.
// Jalankan: npm run glosarium
// Dengan --cek: hanya memeriksa apakah GLOSARIUM.md sudah sesuai (dipakai lint).
import { readFileSync, writeFileSync } from "node:fs";

export function buatMarkdown(data) {
  const urutanKategori = [];
  for (const g of data.istilah) if (!urutanKategori.includes(g.kategori)) urutanKategori.push(g.kategori);
  const baris = [
    "# Glosarium Solana (Inggris → Indonesia)",
    "",
    `${data.istilah.length} istilah Solana dalam bahasa Inggris, padanan atau sebutannya dalam bahasa Indonesia, dan penjelasan singkat.`,
    "Banyak istilah teknis tetap dipakai dalam bahasa Inggris oleh developer Indonesia. Kolom kedua memberi padanan agar artinya mudah dipahami.",
    "",
    "> Berkas ini dibuat otomatis dari [`data/glosarium.json`](./data/glosarium.json). Untuk menambah atau memperbaiki istilah, ubah berkas JSON itu, lalu jalankan `npm run glosarium`.",
    "",
    "## Daftar kategori",
    "",
    ...urutanKategori.map((k) => `- [${k}](#${k.toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/\s+/g, "-")})`),
    "",
  ];
  for (const k of urutanKategori) {
    const isi = data.istilah
      .filter((g) => g.kategori === k)
      .sort((a, b) => a.en.localeCompare(b.en, "en", { sensitivity: "base" }));
    baris.push(`## ${k}`, "", "| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |", "|---|---|---|");
    for (const g of isi) {
      const sel = (s) => s.replace(/\|/g, "\\|");
      baris.push(`| **${sel(g.en)}** | ${sel(g.id)} | ${sel(g.arti)} |`);
    }
    baris.push("");
  }
  return baris.join("\n");
}

const data = JSON.parse(readFileSync(new URL("../data/glosarium.json", import.meta.url), "utf8"));
const md = buatMarkdown(data);
const tujuan = new URL("../GLOSARIUM.md", import.meta.url);
if (process.argv.includes("--cek")) {
  let lama = "";
  try { lama = readFileSync(tujuan, "utf8"); } catch {}
  if (lama !== md) {
    console.error("GLOSARIUM.md belum sesuai dengan data/glosarium.json. Jalankan: npm run glosarium");
    process.exit(1);
  }
} else {
  writeFileSync(tujuan, md);
  console.log(`GLOSARIUM.md dibuat (${data.istilah.length} istilah).`);
}
