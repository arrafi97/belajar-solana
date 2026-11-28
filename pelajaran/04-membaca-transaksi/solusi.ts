// Solusi Pelajaran 04 — Membaca transaksi dan RPC.
import {
  decompileTransactionMessage,
  getBase64Encoder,
  getCompiledTransactionMessageDecoder,
  getTransactionDecoder,
  type Instruction,
} from "@solana/kit";
import { identifySystemInstruction, SYSTEM_PROGRAM_ADDRESS, SystemInstruction } from "@solana-program/system";

export type RingkasanInstruksi = { program: string; jenis: string };

export type RingkasanTransaksi = {
  versi: "legacy" | 0 | 1;
  feePayer: string;
  penandaTangan: string[];
  instruksi: RingkasanInstruksi[];
};

/** Membongkar transaksi base64 (format "wire") menjadi ringkasan yang mudah dibaca. */
export function ringkasTransaksi(base64: string): RingkasanTransaksi {
  const tx = getTransactionDecoder().decode(getBase64Encoder().encode(base64));
  const compiled = getCompiledTransactionMessageDecoder().decode(tx.messageBytes);
  const pesan = decompileTransactionMessage(compiled);
  const daftarInstruksi: readonly Instruction[] = pesan.instructions;
  return {
    versi: pesan.version,
    feePayer: pesan.feePayer.address,
    penandaTangan: Object.keys(tx.signatures),
    instruksi: daftarInstruksi.map((ix) => {
      if (ix.programAddress !== SYSTEM_PROGRAM_ADDRESS) {
        return { program: ix.programAddress, jenis: "tidak-dikenal" };
      }
      if (!ix.data) return { program: "System Program", jenis: "tidak-dikenal" };
      try {
        return { program: "System Program", jenis: SystemInstruction[identifySystemInstruction(ix.data)] };
      } catch {
        return { program: "System Program", jenis: "tidak-dikenal" };
      }
    }),
  };
}

/** Bentuk sederhana respons RPC `getTransaction` dengan encoding "json". */
export type ResponsGetTransaction = {
  meta: {
    err: unknown;
    fee: number | bigint;
    preBalances: Array<number | bigint>;
    postBalances: Array<number | bigint>;
    loadedAddresses?: { writable: string[]; readonly: string[] };
  } | null;
  transaction: {
    signatures: string[];
    message: { accountKeys: string[] };
  };
};

/** "berhasil" jika meta.err bernilai null, "gagal" jika ada error. */
export function statusTransaksi(respons: ResponsGetTransaction): "berhasil" | "gagal" | "tidak-diketahui" {
  if (!respons.meta) return "tidak-diketahui";
  return respons.meta.err === null ? "berhasil" : "gagal";
}

/**
 * Menghitung perubahan saldo (lamport) setiap akun: postBalances - preBalances.
 * Urutan akun = accountKeys, lalu (untuk transaksi v0) alamat dari lookup table:
 * loadedAddresses.writable kemudian loadedAddresses.readonly.
 * Akun yang saldonya tidak berubah tidak dimasukkan.
 */
export function perubahanSaldo(respons: ResponsGetTransaction): Record<string, bigint> {
  const meta = respons.meta;
  if (!meta) return {};
  const kunci = [
    ...respons.transaction.message.accountKeys,
    ...(meta.loadedAddresses?.writable ?? []),
    ...(meta.loadedAddresses?.readonly ?? []),
  ];
  const hasil: Record<string, bigint> = {};
  kunci.forEach((alamat, i) => {
    const selisih = BigInt(meta.postBalances[i] ?? 0) - BigInt(meta.preBalances[i] ?? 0);
    if (selisih !== 0n) hasil[alamat] = selisih;
  });
  return hasil;
}

/** Tautan Solana Explorer untuk sebuah tanda tangan transaksi. */
export function tautanExplorer(tandaTangan: string, klaster: "devnet" | "testnet" | "mainnet"): string {
  const dasar = `https://explorer.solana.com/tx/${tandaTangan}`;
  return klaster === "mainnet" ? dasar : `${dasar}?cluster=${klaster}`;
}
