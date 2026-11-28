// Contoh Pelajaran 04 — jalankan: npm run contoh:04
// Mode offline: membaca respons-contoh.json.
// Mode devnet: npm run contoh:04 -- --devnet [tanda_tangan]
//   Tanpa tanda tangan, contoh mengambil transaksi terbaru yang memakai program Memo.
import { readFileSync } from "node:fs";
import { address, createSolanaRpc, signature } from "@solana/kit";
import { perubahanSaldo, statusTransaksi, tautanExplorer, type ResponsGetTransaction } from "./solusi.js";

function tampilkan(r: ResponsGetTransaction) {
  console.log("Status:", statusTransaksi(r));
  console.log("Biaya:", r.meta?.fee?.toString(), "lamport");
  for (const [alamat, selisih] of Object.entries(perubahanSaldo(r))) {
    console.log(`  ${alamat}: ${selisih > 0n ? "+" : ""}${selisih.toString()} lamport`);
  }
}

if (!process.argv.includes("--devnet")) {
  const r = JSON.parse(readFileSync(new URL("./respons-contoh.json", import.meta.url), "utf8"));
  tampilkan(r);
  console.log("\n(Data contoh offline. Coba `-- --devnet` untuk transaksi sungguhan.)");
} else {
  const rpc = createSolanaRpc("https://api.devnet.solana.com");
  const argSig = process.argv[process.argv.indexOf("--devnet") + 1];
  let sig = argSig;
  if (!sig) {
    const daftar = await rpc
      .getSignaturesForAddress(address("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"), { limit: 1 })
      .send();
    sig = daftar[0]?.signature;
  }
  if (!sig) {
    console.log("Tidak menemukan transaksi.");
  } else {
    // maxSupportedTransactionVersion wajib diisi agar transaksi v0 (dan v1) ikut dikembalikan.
    const tx = await rpc
      .getTransaction(signature(sig), { encoding: "json", maxSupportedTransactionVersion: 1 })
      .send();
    if (!tx) {
      console.log("Transaksi tidak ditemukan (mungkin belum final atau sudah terlalu lama).");
    } else {
      tampilkan(tx as unknown as ResponsGetTransaction);
      console.log(tautanExplorer(sig, "devnet"));
    }
  }
}
