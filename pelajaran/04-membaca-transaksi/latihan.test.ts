// Pemeriksa otomatis Pelajaran 04. Semua data contoh tersedia offline.
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  appendTransactionMessageInstructions,
  blockhash,
  createKeyPairSignerFromPrivateKeyBytes,
  createTransactionMessage,
  getBase64EncodedWireTransaction,
  lamports,
  pipe,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  signTransactionMessageWithSigners,
  address,
} from "@solana/kit";
import { getTransferSolInstruction } from "@solana-program/system";

const m = process.env.LATIHAN ? await import("./latihan.js") : await import("./solusi.js");

const respons = JSON.parse(readFileSync(new URL("./respons-contoh.json", import.meta.url), "utf8"));
const A = "AKnL4NNf3DGWZJS6cPknBuEGnVsV4A4m5tgebLHaRSZ9";
const B = "9hSR6S7WPtxmTojgo6GG3k4yDPecgJY292j7xrsUGWBu";

async function transaksiContoh(dengan2Instruksi = false) {
  const a = await createKeyPairSignerFromPrivateKeyBytes(new Uint8Array(32).fill(1));
  const lifetime = { blockhash: blockhash("11111111111111111111111111111111"), lastValidBlockHeight: 1n };
  const transfer = getTransferSolInstruction({ source: a, destination: address(B), amount: lamports(10n) });
  // Instruksi ke program Memo (bukan System Program)
  const memo = { programAddress: address("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"), data: new TextEncoder().encode("halo") };
  const msg = pipe(
    createTransactionMessage({ version: 0 }),
    (x) => setTransactionMessageFeePayerSigner(a, x),
    (x) => setTransactionMessageLifetimeUsingBlockhash(lifetime, x),
    (x) => appendTransactionMessageInstructions(dengan2Instruksi ? [transfer, memo] : [transfer], x),
  );
  return getBase64EncodedWireTransaction(await signTransactionMessageWithSigners(msg));
}

describe("Pelajaran 04 — ringkasTransaksi", () => {
  it("membaca versi, fee payer, dan penanda tangan", async () => {
    const r = m.ringkasTransaksi(await transaksiContoh());
    expect(r.versi).toBe(0);
    expect(r.feePayer).toBe(A);
    expect(r.penandaTangan).toEqual([A]);
  });
  it("mengenali instruksi TransferSol dan program lain", async () => {
    const r = m.ringkasTransaksi(await transaksiContoh(true));
    expect(r.instruksi).toEqual([
      { program: "System Program", jenis: "TransferSol" },
      { program: "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr", jenis: "tidak-dikenal" },
    ]);
  });
});

describe("Pelajaran 04 — respons RPC getTransaction", () => {
  it("status berhasil/gagal", () => {
    expect(m.statusTransaksi(respons)).toBe("berhasil");
    expect(m.statusTransaksi({ ...respons, meta: { ...respons.meta, err: { InstructionError: [0, { Custom: 1 }] } } })).toBe("gagal");
    expect(m.statusTransaksi({ ...respons, meta: null })).toBe("tidak-diketahui");
  });
  it("perubahan saldo: pengirim membayar jumlah + biaya", () => {
    expect(m.perubahanSaldo(respons)).toEqual({ [A]: -10_005_000n, [B]: 10_000_000n });
  });
  it("ikut menghitung alamat dari lookup table (v0)", () => {
    const L = "SysvarRent111111111111111111111111111111111";
    const W = "So11111111111111111111111111111111111111112";
    const r = {
      ...respons,
      meta: {
        ...respons.meta,
        preBalances: [100, 0, 1, 50, 7],
        postBalances: [90, 0, 1, 55, 7],
        loadedAddresses: { writable: [W], readonly: [L] },
      },
    };
    expect(m.perubahanSaldo(r)).toEqual({ [A]: -10n, [W]: 5n });
  });
});

describe("Pelajaran 04 — tautanExplorer", () => {
  it("menambahkan klaster kecuali mainnet", () => {
    expect(m.tautanExplorer("abc", "devnet")).toBe("https://explorer.solana.com/tx/abc?cluster=devnet");
    expect(m.tautanExplorer("abc", "mainnet")).toBe("https://explorer.solana.com/tx/abc");
  });
});
