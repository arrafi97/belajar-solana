// Latihan Pelajaran 04 — Membaca transaksi dan RPC.
// Isi setiap TODO, lalu jalankan: npm run cek:latihan

export type RingkasanInstruksi = { program: string; jenis: string };

export type RingkasanTransaksi = {
  versi: "legacy" | 0 | 1;
  feePayer: string;
  penandaTangan: string[];
  instruksi: RingkasanInstruksi[];
};

/**
 * TODO: bongkar transaksi base64. Petunjuk: getTransactionDecoder,
 * getCompiledTransactionMessageDecoder, decompileTransactionMessage,
 * identifySystemInstruction + SystemInstruction untuk nama instruksi System Program.
 * Program selain System Program -> jenis "tidak-dikenal".
 */
export function ringkasTransaksi(base64: string): RingkasanTransaksi {
  void base64;
  throw new Error("Belum dikerjakan: ringkasTransaksi");
}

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

/** TODO: "berhasil" jika meta.err === null, "gagal" jika tidak, "tidak-diketahui" jika meta null. */
export function statusTransaksi(respons: ResponsGetTransaction): "berhasil" | "gagal" | "tidak-diketahui" {
  void respons;
  throw new Error("Belum dikerjakan: statusTransaksi");
}

/** TODO: postBalances - preBalances per akun (accountKeys lalu loadedAddresses). Lewati yang 0. */
export function perubahanSaldo(respons: ResponsGetTransaction): Record<string, bigint> {
  void respons;
  throw new Error("Belum dikerjakan: perubahanSaldo");
}

/** TODO: https://explorer.solana.com/tx/<sig>, tambahkan ?cluster=<klaster> kecuali mainnet. */
export function tautanExplorer(tandaTangan: string, klaster: "devnet" | "testnet" | "mainnet"): string {
  void tandaTangan;
  void klaster;
  throw new Error("Belum dikerjakan: tautanExplorer");
}
