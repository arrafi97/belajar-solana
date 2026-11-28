// Utilitas bersama untuk contoh-contoh yang berjalan di devnet.
//
// Airdrop lewat RPC (`requestAirdrop`) sudah DITUTUP di devnet. SOL devnet gratis
// sekarang diminta lewat faucet web resmi: https://faucet.solana.com
// Karena itu, contoh-contoh di kursus ini memakai SATU keypair latihan khusus
// devnet yang disimpan di folder `.belajar-solana/` (sudah di-.gitignore).
//
// ⚠️ Keypair ini HANYA untuk devnet. Jangan pernah mengirim SOL sungguhan ke sana,
// dan jangan pernah menaruh kunci wallet asli di folder ini.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
import { createKeyPairSignerFromPrivateKeyBytes, createSolanaRpc, type KeyPairSigner } from "@solana/kit";

export const RPC_DEVNET = "https://api.devnet.solana.com";
export const WS_DEVNET = "wss://api.devnet.solana.com";
export const FAUCET = "https://faucet.solana.com";

const FOLDER = join(process.cwd(), ".belajar-solana");
const BERKAS = join(FOLDER, "devnet-latihan.json");

/** Memuat keypair latihan devnet, atau membuatnya jika belum ada. */
export async function muatKeypairLatihan(): Promise<KeyPairSigner> {
  if (!existsSync(BERKAS)) {
    mkdirSync(FOLDER, { recursive: true });
    const seed = Array.from(randomBytes(32));
    writeFileSync(
      BERKAS,
      JSON.stringify({ peringatan: "HANYA UNTUK DEVNET. Jangan kirim SOL sungguhan ke alamat ini.", seed }, null, 2),
      { mode: 0o600 },
    );
  }
  const { seed } = JSON.parse(readFileSync(BERKAS, "utf8")) as { seed: number[] };
  return createKeyPairSignerFromPrivateKeyBytes(new Uint8Array(seed));
}

/**
 * Memastikan keypair latihan punya saldo devnet minimal `minimumLamport`.
 * Jika belum, mencetak petunjuk faucet dan mengembalikan false.
 */
export async function pastikanSaldo(signer: KeyPairSigner, minimumLamport: bigint): Promise<boolean> {
  const rpc = createSolanaRpc(RPC_DEVNET);
  const { value: saldo } = await rpc.getBalance(signer.address).send();
  if (saldo >= minimumLamport) return true;
  console.log(`Saldo devnet keypair latihan: ${saldo.toString()} lamport (butuh minimal ${minimumLamport.toString()}).`);
  console.log(`1. Buka ${FAUCET}`);
  console.log(`2. Pilih "devnet", lalu tempel alamat ini: ${signer.address}`);
  console.log("3. Setelah SOL devnet masuk, jalankan contoh ini lagi.");
  return false;
}
