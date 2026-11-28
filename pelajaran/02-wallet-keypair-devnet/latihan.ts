// Latihan Pelajaran 02 — Wallet, keypair, dan devnet.
// Isi setiap TODO, lalu jalankan: npm run cek:latihan
import type { Address, KeyPairSigner } from "@solana/kit";

export type Klaster = "devnet" | "testnet" | "mainnet" | "localnet";

/** TODO: kembalikan URL RPC publik resmi untuk klaster (lihat tabel di README). */
export function urlRpc(klaster: Klaster): string {
  void klaster;
  throw new Error("Belum dikerjakan: urlRpc");
}

/** TODO: URL WebSocket. Klaster publik: https -> wss. localnet: ws://127.0.0.1:8900. */
export function urlWebSocket(klaster: Klaster): string {
  void klaster;
  throw new Error("Belum dikerjakan: urlWebSocket");
}

/** TODO: buat signer dari 32 byte seed. Tolak seed yang panjangnya bukan 32. Petunjuk: createKeyPairSignerFromPrivateKeyBytes. */
export async function buatSignerDariSeed(seed: Uint8Array): Promise<KeyPairSigner> {
  void seed;
  throw new Error("Belum dikerjakan: buatSignerDariSeed");
}

/** TODO: 32 byte kunci publik -> alamat base58. Petunjuk: getAddressDecoder. */
export function alamatDariKunciPublik(bytes: Uint8Array): Address {
  void bytes;
  throw new Error("Belum dikerjakan: alamatDariKunciPublik");
}

/** TODO: alamat base58 -> 32 byte. Petunjuk: getAddressEncoder. */
export function kunciPublikDariAlamat(alamat: Address): Uint8Array {
  void alamat;
  throw new Error("Belum dikerjakan: kunciPublikDariAlamat");
}

/** TODO: tanda tangani pesan teks UTF-8. Petunjuk: getUtf8Encoder + signBytes. */
export async function tandaTanganiPesan(signer: KeyPairSigner, pesan: string): Promise<Uint8Array> {
  void signer;
  void pesan;
  throw new Error("Belum dikerjakan: tandaTanganiPesan");
}

/** TODO: periksa tanda tangan. Petunjuk: getPublicKeyFromAddress + verifySignature. */
export async function verifikasiPesan(alamat: Address, pesan: string, tandaTangan: Uint8Array): Promise<boolean> {
  void alamat;
  void pesan;
  void tandaTangan;
  throw new Error("Belum dikerjakan: verifikasiPesan");
}
