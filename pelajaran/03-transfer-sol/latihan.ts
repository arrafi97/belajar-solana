// Latihan Pelajaran 03 — Transfer SOL.
// Isi setiap TODO, lalu jalankan: npm run cek:latihan
import type { Address, Blockhash, KeyPairSigner } from "@solana/kit";

export const BIAYA_PER_TANDA_TANGAN = 5_000n;

export type Lifetime = { blockhash: Blockhash; lastValidBlockHeight: bigint };

export type ParameterTransfer = {
  pengirim: KeyPairSigner;
  penerima: Address;
  jumlahLamport: bigint;
  lifetime: Lifetime;
};

/**
 * TODO: susun pesan transaksi versi 0 dengan pipe():
 * fee payer = pengirim, lifetime = blockhash, satu instruksi getTransferSolInstruction.
 * Tolak jumlah <= 0.
 */
export function buatPesanTransfer(p: ParameterTransfer) {
  void p;
  throw new Error("Belum dikerjakan: buatPesanTransfer");
}

/** TODO: tandatangani pesan, kembalikan { tandaTangan, base64 }. */
export async function tandaTanganiTransfer(p: ParameterTransfer): Promise<{ tandaTangan: string; base64: string }> {
  void p;
  throw new Error("Belum dikerjakan: tandaTanganiTransfer");
}

/** TODO: 5.000 lamport x jumlah tanda tangan. Tolak angka < 1 atau bukan bilangan bulat. */
export function hitungBiayaDasar(jumlahTandaTangan: number): bigint {
  void jumlahTandaTangan;
  throw new Error("Belum dikerjakan: hitungBiayaDasar");
}

export type CekSaldo = {
  saldo: bigint;
  jumlah: bigint;
  biaya: bigint;
  minimumBebasSewa: bigint;
};

/** TODO: sisa = saldo - jumlah - biaya. Boleh jika sisa === 0 atau sisa >= minimumBebasSewa. */
export function bisaTransfer(c: CekSaldo): boolean {
  void c;
  throw new Error("Belum dikerjakan: bisaTransfer");
}
