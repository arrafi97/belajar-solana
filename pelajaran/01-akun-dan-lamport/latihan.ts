// Latihan Pelajaran 01 — Akun dan lamport.
// Isi setiap fungsi yang bertanda TODO, lalu jalankan: npm run cek:latihan
// Petunjuk ada di README.md pelajaran ini. Jangan intip solusi.ts dulu, ya!
import { isAddress } from "@solana/kit";

export const LAMPORTS_PER_SOL = 1_000_000_000n;
export const SYSTEM_PROGRAM = "11111111111111111111111111111111";

/** TODO: ubah teks SOL ("1.5", "0,25") menjadi lamport. Tolak format salah dan lebih dari 9 desimal. */
export function solKeLamport(sol: string): bigint {
  void sol;
  throw new Error("Belum dikerjakan: solKeLamport");
}

/** TODO: ubah lamport menjadi teks SOL tanpa nol berlebih (1500000000n -> "1.5"). */
export function lamportKeSol(lamport: bigint): string {
  void lamport;
  throw new Error("Belum dikerjakan: lamportKeSol");
}

/** TODO: kembalikan true jika teks adalah alamat Solana yang valid. Petunjuk: isAddress. */
export function adalahAlamatValid(teks: string): boolean {
  void teks;
  void isAddress;
  throw new Error("Belum dikerjakan: adalahAlamatValid");
}

export type InfoAkun = {
  lamports: bigint;
  owner: string;
  executable: boolean;
  dataLength: number;
};

export type JenisAkun = "program" | "wallet" | "akun-data";

/** TODO: kembalikan "program", "wallet", atau "akun-data" sesuai aturan di README. */
export function jenisAkun(info: InfoAkun): JenisAkun {
  void info;
  throw new Error("Belum dikerjakan: jenisAkun");
}
