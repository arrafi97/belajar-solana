// Contoh Pelajaran 01 — jalankan: npm run contoh:01
// Tambahkan `-- --devnet` untuk membaca akun sungguhan dari devnet:
//   npm run contoh:01 -- --devnet
import { address, createSolanaRpc } from "@solana/kit";
import { adalahAlamatValid, jenisAkun, lamportKeSol, solKeLamport } from "./solusi.js";

console.log("== Lamport dan SOL ==");
console.log("1.5 SOL =", solKeLamport("1.5").toString(), "lamport");
console.log("5000 lamport =", lamportKeSol(5_000n), "SOL (biaya dasar satu tanda tangan)");

console.log("\n== Memeriksa alamat ==");
for (const teks of ["11111111111111111111111111111111", "bukan-alamat"]) {
  console.log(`${teks} -> ${adalahAlamatValid(teks) ? "valid" : "tidak valid"}`);
}

if (process.argv.includes("--devnet")) {
  const rpc = createSolanaRpc("https://api.devnet.solana.com");
  const daftar = [
    ["System Program", "11111111111111111111111111111111"],
    ["Token Program", "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"],
  ] as const;
  console.log("\n== Membaca akun dari devnet ==");
  for (const [nama, alamat] of daftar) {
    const { value } = await rpc.getAccountInfo(address(alamat), { encoding: "base64" }).send();
    if (!value) {
      console.log(`${nama}: akun tidak ditemukan`);
      continue;
    }
    const [dataBase64] = value.data;
    const jenis = jenisAkun({
      lamports: value.lamports,
      owner: value.owner,
      executable: value.executable,
      dataLength: Buffer.from(dataBase64, "base64").length,
    });
    console.log(`${nama}: ${lamportKeSol(value.lamports)} SOL, owner ${value.owner}, jenis: ${jenis}`);
  }
} else {
  console.log("\n(Lewati bagian devnet. Tambahkan `-- --devnet` untuk mencobanya.)");
}
