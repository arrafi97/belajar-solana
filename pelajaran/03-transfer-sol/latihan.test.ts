// Pemeriksa otomatis Pelajaran 03. Offline: transaksi disusun dan ditandatangani
// di memori dengan blockhash palsu, lalu dibongkar lagi untuk diperiksa.
import { describe, expect, it } from "vitest";
import {
  blockhash,
  createKeyPairSignerFromPrivateKeyBytes,
  decompileTransactionMessage,
  getBase64Encoder,
  getCompiledTransactionMessageDecoder,
  getTransactionDecoder,
} from "@solana/kit";
import { parseTransferSolInstruction, SYSTEM_PROGRAM_ADDRESS } from "@solana-program/system";

const m = process.env.LATIHAN ? await import("./latihan.js") : await import("./solusi.js");

const pengirim = await createKeyPairSignerFromPrivateKeyBytes(new Uint8Array(32).fill(1));
const penerima = (await createKeyPairSignerFromPrivateKeyBytes(new Uint8Array(32).fill(2))).address;
// Blockhash palsu: cukup untuk menyusun dan menandatangani, tidak bisa dikirim ke jaringan.
const lifetime = { blockhash: blockhash("11111111111111111111111111111111"), lastValidBlockHeight: 100n };

function bongkar(base64: string) {
  const tx = getTransactionDecoder().decode(getBase64Encoder().encode(base64));
  const pesan = decompileTransactionMessage(getCompiledTransactionMessageDecoder().decode(tx.messageBytes));
  return { tx, pesan };
}

describe("Pelajaran 03 — menyusun dan menandatangani transfer", () => {
  it("transaksi berisi satu instruksi transfer ke System Program", async () => {
    const { base64 } = await m.tandaTanganiTransfer({ pengirim, penerima, jumlahLamport: 1_000_000n, lifetime });
    const { pesan } = bongkar(base64);
    expect(pesan.instructions).toHaveLength(1);
    const ix = pesan.instructions[0]!;
    expect(ix.programAddress).toBe(SYSTEM_PROGRAM_ADDRESS);
    const parsed = parseTransferSolInstruction(ix as Parameters<typeof parseTransferSolInstruction>[0]);
    expect(parsed.data.amount).toBe(1_000_000n);
    expect(parsed.accounts.source.address).toBe(pengirim.address);
    expect(parsed.accounts.destination.address).toBe(penerima);
  });
  it("pengirim adalah fee payer dan satu-satunya penanda tangan", async () => {
    const { base64, tandaTangan } = await m.tandaTanganiTransfer({ pengirim, penerima, jumlahLamport: 5n, lifetime });
    const { tx, pesan } = bongkar(base64);
    expect(pesan.feePayer.address).toBe(pengirim.address);
    expect(Object.keys(tx.signatures)).toEqual([pengirim.address]);
    expect(tandaTangan.length).toBeGreaterThan(80); // base58 dari 64 byte
  });
  it("Ed25519 deterministik: input sama -> tanda tangan sama", async () => {
    const a = await m.tandaTanganiTransfer({ pengirim, penerima, jumlahLamport: 42n, lifetime });
    const b = await m.tandaTanganiTransfer({ pengirim, penerima, jumlahLamport: 42n, lifetime });
    expect(a.tandaTangan).toBe(b.tandaTangan);
  });
  it("menolak jumlah 0 atau negatif", async () => {
    await expect(m.tandaTanganiTransfer({ pengirim, penerima, jumlahLamport: 1n, lifetime })).resolves.toBeDefined();
    await expect(m.tandaTanganiTransfer({ pengirim, penerima, jumlahLamport: 0n, lifetime })).rejects.toThrow();
  });
});

describe("Pelajaran 03 — biaya dan saldo", () => {
  it("biaya dasar 5.000 lamport per tanda tangan", () => {
    expect(m.hitungBiayaDasar(1)).toBe(5_000n);
    expect(m.hitungBiayaDasar(3)).toBe(15_000n);
    expect(() => m.hitungBiayaDasar(0)).toThrow();
    expect(() => m.hitungBiayaDasar(1.5)).toThrow();
  });
  it("aturan saldo bebas sewa", () => {
    const minimumBebasSewa = 1_000_000n; // angka contoh saja; nilai asli diambil dari RPC
    expect(m.bisaTransfer({ saldo: 10_000_000n, jumlah: 1_000_000n, biaya: 5_000n, minimumBebasSewa })).toBe(true);
    // menghabiskan seluruh saldo (akun jadi 0) diperbolehkan
    expect(m.bisaTransfer({ saldo: 1_005_000n, jumlah: 1_000_000n, biaya: 5_000n, minimumBebasSewa })).toBe(true);
    // sisa 1 lamport: di bawah minimum bebas sewa -> ditolak
    expect(m.bisaTransfer({ saldo: 1_005_001n, jumlah: 1_000_000n, biaya: 5_000n, minimumBebasSewa })).toBe(false);
    // saldo kurang
    expect(m.bisaTransfer({ saldo: 1_000n, jumlah: 1_000_000n, biaya: 5_000n, minimumBebasSewa })).toBe(false);
  });
});
