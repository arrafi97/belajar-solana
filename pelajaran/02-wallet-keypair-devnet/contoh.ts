// Contoh Pelajaran 02 — jalankan: npm run contoh:02
// Tambahkan `-- --devnet` untuk menyiapkan keypair latihan devnet dan mengecek saldonya.
import { createSolanaRpc, generateKeyPairSigner } from "@solana/kit";
import { muatKeypairLatihan, pastikanSaldo } from "../_bersama/devnet.js";
import { tandaTanganiPesan, urlRpc, verifikasiPesan } from "./solusi.js";

// Keypair sementara: dibuat di memori, hilang saat program selesai.
const signer = await generateKeyPairSigner();
console.log("Alamat keypair sementara:", signer.address);

const tt = await tandaTanganiPesan(signer, "Belajar Solana");
console.log("Tanda tangan (64 byte):", Buffer.from(tt).toString("hex").slice(0, 32) + "…");
console.log("Valid?", await verifikasiPesan(signer.address, "Belajar Solana", tt));

if (process.argv.includes("--devnet")) {
  // Keypair latihan disimpan di .belajar-solana/ supaya bisa diisi lewat faucet web
  // dan dipakai lagi di Pelajaran 03.
  const latihan = await muatKeypairLatihan();
  console.log("\nAlamat keypair latihan devnet:", latihan.address);
  if (await pastikanSaldo(latihan, 1n)) {
    const rpc = createSolanaRpc(urlRpc("devnet"));
    const { value } = await rpc.getBalance(latihan.address).send();
    console.log("Saldo devnet:", value.toString(), "lamport. Siap untuk Pelajaran 03!");
  }
} else {
  console.log("\n(Lewati bagian devnet. Tambahkan `-- --devnet` untuk mencobanya.)");
}
