// Pemeriksa otomatis Pelajaran 02. Semua pengujian berjalan offline.
import { describe, expect, it } from "vitest";
import { generateKeyPairSigner } from "@solana/kit";

const m = process.env.LATIHAN ? await import("./latihan.js") : await import("./solusi.js");

// Seed contoh yang SENGAJA tidak rahasia. Jangan pernah dipakai untuk dana sungguhan.
const SEED_CONTOH = new Uint8Array(32).fill(1);

describe("Pelajaran 02 — URL klaster", () => {
  it("memberi URL RPC resmi", () => {
    expect(m.urlRpc("devnet")).toBe("https://api.devnet.solana.com");
    expect(m.urlRpc("testnet")).toBe("https://api.testnet.solana.com");
    expect(m.urlRpc("mainnet")).toBe("https://api.mainnet.solana.com");
    expect(m.urlRpc("localnet")).toBe("http://127.0.0.1:8899");
  });
  it("memberi URL WebSocket", () => {
    expect(m.urlWebSocket("devnet")).toBe("wss://api.devnet.solana.com");
    expect(m.urlWebSocket("localnet")).toBe("ws://127.0.0.1:8900");
  });
});

describe("Pelajaran 02 — keypair", () => {
  it("seed yang sama selalu menghasilkan alamat yang sama", async () => {
    const a = await m.buatSignerDariSeed(SEED_CONTOH);
    const b = await m.buatSignerDariSeed(SEED_CONTOH);
    expect(a.address).toBe(b.address);
    expect(a.address).toBe("AKnL4NNf3DGWZJS6cPknBuEGnVsV4A4m5tgebLHaRSZ9");
  });
  it("menolak seed yang panjangnya salah", async () => {
    await expect(m.buatSignerDariSeed(SEED_CONTOH)).resolves.toBeDefined(); // pastikan fungsi sudah diisi
    await expect(m.buatSignerDariSeed(new Uint8Array(31))).rejects.toThrow();
  });
  it("alamat <-> kunci publik bolak-balik", async () => {
    const signer = await generateKeyPairSigner();
    const bytes = m.kunciPublikDariAlamat(signer.address);
    expect(bytes.length).toBe(32);
    expect(m.alamatDariKunciPublik(bytes)).toBe(signer.address);
  });
  it("alamat System Program adalah 32 byte nol", () => {
    expect(m.alamatDariKunciPublik(new Uint8Array(32))).toBe("11111111111111111111111111111111");
  });
});

describe("Pelajaran 02 — tanda tangan pesan", () => {
  it("tanda tangan valid untuk pemilik dan pesan yang benar", async () => {
    const signer = await m.buatSignerDariSeed(SEED_CONTOH);
    const tt = await m.tandaTanganiPesan(signer, "Halo Solana!");
    expect(tt.length).toBe(64);
    expect(await m.verifikasiPesan(signer.address, "Halo Solana!", tt)).toBe(true);
  });
  it("tanda tangan gagal jika pesan diubah", async () => {
    const signer = await m.buatSignerDariSeed(SEED_CONTOH);
    const tt = await m.tandaTanganiPesan(signer, "Kirim 1 SOL");
    expect(await m.verifikasiPesan(signer.address, "Kirim 100 SOL", tt)).toBe(false);
  });
  it("tanda tangan gagal jika alamatnya orang lain", async () => {
    const signer = await m.buatSignerDariSeed(SEED_CONTOH);
    const lain = await generateKeyPairSigner();
    const tt = await m.tandaTanganiPesan(signer, "Halo");
    expect(await m.verifikasiPesan(lain.address, "Halo", tt)).toBe(false);
  });
});
