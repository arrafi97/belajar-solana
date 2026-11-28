// Contoh Pelajaran 03 — jalankan: npm run contoh:03
// Mode offline (default): menyusun dan menandatangani transfer dengan blockhash palsu.
// Mode devnet: npm run contoh:03 -- --devnet
//   mengirim 0,01 SOL dari keypair latihan devnet (lihat Pelajaran 02) ke keypair baru.
import {
  assertIsTransactionWithBlockhashLifetime,
  blockhash,
  createSolanaRpc,
  createSolanaRpcSubscriptions,
  generateKeyPairSigner,
  getSignatureFromTransaction,
  sendAndConfirmTransactionFactory,
  signTransactionMessageWithSigners,
} from "@solana/kit";
import { muatKeypairLatihan, pastikanSaldo, RPC_DEVNET, WS_DEVNET } from "../_bersama/devnet.js";
import { buatPesanTransfer, hitungBiayaDasar, tandaTanganiTransfer } from "./solusi.js";

const penerima = await generateKeyPairSigner();

if (!process.argv.includes("--devnet")) {
  const lifetime = { blockhash: blockhash("11111111111111111111111111111111"), lastValidBlockHeight: 0n };
  const pengirim = await generateKeyPairSigner();
  const { tandaTangan, base64 } = await tandaTanganiTransfer({
    pengirim,
    penerima: penerima.address,
    jumlahLamport: 10_000_000n,
    lifetime,
  });
  console.log("Tanda tangan / ID transaksi:", tandaTangan);
  console.log("Ukuran transaksi:", Buffer.from(base64, "base64").length, "byte");
  console.log("Biaya dasar:", hitungBiayaDasar(1).toString(), "lamport");
  console.log("\n(Transaksi ini memakai blockhash palsu, jadi tidak dikirim. Coba `-- --devnet`.)");
} else {
  // Pengirim = keypair latihan devnet dari Pelajaran 02 (diisi lewat faucet web).
  const latihan = await muatKeypairLatihan();
  const jumlah = 10_000_000n; // 0,01 SOL
  if (!(await pastikanSaldo(latihan, jumlah + 1_000_000n))) process.exit(0);

  const rpc = createSolanaRpc(RPC_DEVNET);
  const rpcSubscriptions = createSolanaRpcSubscriptions(WS_DEVNET);
  const { value: latestBlockhash } = await rpc.getLatestBlockhash().send();
  const pesan = buatPesanTransfer({
    pengirim: latihan,
    penerima: penerima.address,
    jumlahLamport: jumlah,
    lifetime: latestBlockhash,
  });
  const tx = await signTransactionMessageWithSigners(pesan);
  assertIsTransactionWithBlockhashLifetime(tx);
  await sendAndConfirmTransactionFactory({ rpc, rpcSubscriptions })(tx, { commitment: "confirmed" });
  const sig = getSignatureFromTransaction(tx);
  console.log("Transfer berhasil! Lihat di explorer:");
  console.log(`https://explorer.solana.com/tx/${sig}?cluster=devnet`);
  const { value: saldo } = await rpc.getBalance(penerima.address).send();
  console.log("Saldo penerima:", saldo.toString(), "lamport");
  console.log("Coba baca transaksi ini di Pelajaran 04: npm run contoh:04 -- --devnet " + sig);
}
