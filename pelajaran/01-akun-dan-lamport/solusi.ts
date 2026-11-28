// Solusi Pelajaran 01 — Akun dan lamport.
// Bandingkan dengan jawabanmu di latihan.ts setelah kamu mencoba sendiri.
import { isAddress } from "@solana/kit";

/** 1 SOL = 1.000.000.000 lamport (10^9). */
export const LAMPORTS_PER_SOL = 1_000_000_000n;

/** Alamat System Program, pemilik semua akun wallet biasa. */
export const SYSTEM_PROGRAM = "11111111111111111111111111111111";

/**
 * Mengubah jumlah SOL dalam bentuk teks (misalnya "1.5" atau "0,25")
 * menjadi lamport (bigint). Kita sengaja tidak memakai `number`,
 * karena bilangan desimal (floating point) bisa membulatkan nilai uang.
 */
export function solKeLamport(sol: string): bigint {
  const teks = sol.trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(teks)) {
    throw new Error(`Format SOL tidak valid: "${sol}"`);
  }
  const [utuh = "0", pecahan = ""] = teks.split(".");
  if (pecahan.length > 9) {
    throw new Error("SOL hanya punya 9 angka di belakang koma");
  }
  return BigInt(utuh) * LAMPORTS_PER_SOL + BigInt(pecahan.padEnd(9, "0"));
}

/** Mengubah lamport menjadi teks SOL tanpa nol berlebih, misalnya 1500000000n -> "1.5". */
export function lamportKeSol(lamport: bigint): string {
  if (lamport < 0n) throw new Error("Lamport tidak boleh negatif");
  const utuh = lamport / LAMPORTS_PER_SOL;
  const sisa = lamport % LAMPORTS_PER_SOL;
  if (sisa === 0n) return utuh.toString();
  const pecahan = sisa.toString().padStart(9, "0").replace(/0+$/, "");
  return `${utuh}.${pecahan}`;
}

/** Benar jika teks adalah alamat Solana yang valid (base58, 32 byte). */
export function adalahAlamatValid(teks: string): boolean {
  return isAddress(teks);
}

export type InfoAkun = {
  lamports: bigint;
  owner: string;
  executable: boolean;
  dataLength: number;
};

export type JenisAkun = "program" | "wallet" | "akun-data";

/**
 * Menebak jenis akun dari informasinya:
 * - executable = true            -> "program"
 * - owner System Program, data 0 -> "wallet"
 * - selain itu                   -> "akun-data"
 */
export function jenisAkun(info: InfoAkun): JenisAkun {
  if (info.executable) return "program";
  if (info.owner === SYSTEM_PROGRAM && info.dataLength === 0) return "wallet";
  return "akun-data";
}
