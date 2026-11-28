// Solusi Pelajaran 03 — Transfer SOL.
import {
  appendTransactionMessageInstruction,
  createTransactionMessage,
  getBase64EncodedWireTransaction,
  getSignatureFromTransaction,
  lamports,
  pipe,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  signTransactionMessageWithSigners,
  type Address,
  type Blockhash,
  type KeyPairSigner,
} from "@solana/kit";
import { getTransferSolInstruction } from "@solana-program/system";

/** Biaya dasar Solana: 5.000 lamport untuk setiap tanda tangan dalam transaksi. */
export const BIAYA_PER_TANDA_TANGAN = 5_000n;

export type Lifetime = { blockhash: Blockhash; lastValidBlockHeight: bigint };

export type ParameterTransfer = {
  pengirim: KeyPairSigner;
  penerima: Address;
  jumlahLamport: bigint;
  lifetime: Lifetime;
};

/** Menyusun pesan transaksi (belum ditandatangani) berisi satu instruksi transfer SOL. */
export function buatPesanTransfer(p: ParameterTransfer) {
  if (p.jumlahLamport <= 0n) throw new Error("Jumlah transfer harus lebih dari 0");
  return pipe(
    createTransactionMessage({ version: 0 }),
    (m) => setTransactionMessageFeePayerSigner(p.pengirim, m),
    (m) => setTransactionMessageLifetimeUsingBlockhash(p.lifetime, m),
    (m) =>
      appendTransactionMessageInstruction(
        getTransferSolInstruction({ source: p.pengirim, destination: p.penerima, amount: lamports(p.jumlahLamport) }),
        m,
      ),
  );
}

/**
 * Menandatangani transfer lalu mengembalikan tanda tangan (ID transaksi)
 * dan transaksi dalam bentuk base64, siap dikirim lewat RPC `sendTransaction`.
 */
export async function tandaTanganiTransfer(p: ParameterTransfer): Promise<{ tandaTangan: string; base64: string }> {
  const tx = await signTransactionMessageWithSigners(buatPesanTransfer(p));
  return { tandaTangan: getSignatureFromTransaction(tx), base64: getBase64EncodedWireTransaction(tx) };
}

/** Biaya dasar transaksi = 5.000 lamport x jumlah tanda tangan (tanpa priority fee). */
export function hitungBiayaDasar(jumlahTandaTangan: number): bigint {
  if (!Number.isInteger(jumlahTandaTangan) || jumlahTandaTangan < 1) {
    throw new Error("Transaksi minimal punya 1 tanda tangan");
  }
  return BIAYA_PER_TANDA_TANGAN * BigInt(jumlahTandaTangan);
}

export type CekSaldo = {
  saldo: bigint;
  jumlah: bigint;
  biaya: bigint;
  /** Saldo minimum bebas sewa untuk akun 0 byte, ambil dari RPC getMinimumBalanceForRentExemption(0). */
  minimumBebasSewa: bigint;
};

/**
 * Apakah transfer bisa diproses? Sisa saldo pengirim setelah transfer + biaya
 * harus 0 (akun ditutup) atau minimal sebesar saldo bebas sewa.
 */
export function bisaTransfer(c: CekSaldo): boolean {
  const sisa = c.saldo - c.jumlah - c.biaya;
  if (sisa < 0n) return false;
  return sisa === 0n || sisa >= c.minimumBebasSewa;
}
