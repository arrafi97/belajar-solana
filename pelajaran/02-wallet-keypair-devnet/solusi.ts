// Solusi Pelajaran 02 — Wallet, keypair, dan devnet.
import {
  createKeyPairSignerFromPrivateKeyBytes,
  getAddressDecoder,
  getAddressEncoder,
  getPublicKeyFromAddress,
  getUtf8Encoder,
  signBytes,
  signatureBytes,
  verifySignature,
  type Address,
  type KeyPairSigner,
} from "@solana/kit";

export type Klaster = "devnet" | "testnet" | "mainnet" | "localnet";

const RPC: Record<Klaster, string> = {
  devnet: "https://api.devnet.solana.com",
  testnet: "https://api.testnet.solana.com",
  mainnet: "https://api.mainnet.solana.com",
  localnet: "http://127.0.0.1:8899",
};

/** URL RPC (HTTP) publik resmi untuk setiap klaster. */
export function urlRpc(klaster: Klaster): string {
  return RPC[klaster];
}

/**
 * URL WebSocket untuk langganan (subscription).
 * Klaster publik: ganti https -> wss. Validator lokal: port 8900 (port RPC + 1).
 */
export function urlWebSocket(klaster: Klaster): string {
  if (klaster === "localnet") return "ws://127.0.0.1:8900";
  return urlRpc(klaster).replace(/^https:/, "wss:");
}

/**
 * Membuat signer dari 32 byte kunci privat (seed).
 * HANYA untuk belajar/pengujian. Jangan pernah menaruh kunci wallet asli di kode.
 */
export async function buatSignerDariSeed(seed: Uint8Array): Promise<KeyPairSigner> {
  if (seed.length !== 32) {
    throw new Error(`Seed harus 32 byte, bukan ${seed.length}`);
  }
  return createKeyPairSignerFromPrivateKeyBytes(seed);
}

/** Alamat Solana = 32 byte kunci publik yang ditulis dalam base58. */
export function alamatDariKunciPublik(bytes: Uint8Array): Address {
  if (bytes.length !== 32) throw new Error("Kunci publik harus 32 byte");
  return getAddressDecoder().decode(bytes);
}

/** Kebalikannya: alamat base58 -> 32 byte. */
export function kunciPublikDariAlamat(alamat: Address): Uint8Array {
  return new Uint8Array(getAddressEncoder().encode(alamat));
}

/** Menandatangani pesan teks (UTF-8) dengan kunci privat signer. */
export async function tandaTanganiPesan(signer: KeyPairSigner, pesan: string): Promise<Uint8Array> {
  const bytes = getUtf8Encoder().encode(pesan);
  return new Uint8Array(await signBytes(signer.keyPair.privateKey, bytes));
}

/** Memeriksa apakah `tandaTangan` atas `pesan` benar dibuat oleh pemilik `alamat`. */
export async function verifikasiPesan(alamat: Address, pesan: string, tandaTangan: Uint8Array): Promise<boolean> {
  if (tandaTangan.length !== 64) return false;
  const kunciPublik = await getPublicKeyFromAddress(alamat);
  const bytes = getUtf8Encoder().encode(pesan);
  return verifySignature(kunciPublik, signatureBytes(tandaTangan), bytes);
}
