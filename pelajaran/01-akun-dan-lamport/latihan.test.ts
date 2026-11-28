// Pemeriksa otomatis Pelajaran 01.
// `npm test`           -> memeriksa solusi.ts (dipakai CI)
// `npm run cek:latihan` -> memeriksa latihan.ts (jawabanmu)
import { describe, expect, it } from "vitest";

const m = process.env.LATIHAN ? await import("./latihan.js") : await import("./solusi.js");

describe("Pelajaran 01 — solKeLamport", () => {
  it("mengubah SOL bulat", () => {
    expect(m.solKeLamport("1")).toBe(1_000_000_000n);
    expect(m.solKeLamport("0")).toBe(0n);
  });
  it("mengubah SOL desimal, titik atau koma", () => {
    expect(m.solKeLamport("1.5")).toBe(1_500_000_000n);
    expect(m.solKeLamport("0,25")).toBe(250_000_000n);
    expect(m.solKeLamport("0.000000001")).toBe(1n);
  });
  it("tidak kehilangan presisi untuk angka besar", () => {
    expect(m.solKeLamport("123456789.123456789")).toBe(123_456_789_123_456_789n);
  });
  it("menolak format yang salah", () => {
    expect(m.solKeLamport("2")).toBe(2_000_000_000n); // pastikan fungsi sudah diisi
    expect(() => m.solKeLamport("abc")).toThrow();
    expect(() => m.solKeLamport("-1")).toThrow();
    expect(() => m.solKeLamport("0.0000000001")).toThrow();
  });
});

describe("Pelajaran 01 — lamportKeSol", () => {
  it("memformat tanpa nol berlebih", () => {
    expect(m.lamportKeSol(1_500_000_000n)).toBe("1.5");
    expect(m.lamportKeSol(2_000_000_000n)).toBe("2");
    expect(m.lamportKeSol(1n)).toBe("0.000000001");
    expect(m.lamportKeSol(5_000n)).toBe("0.000005");
  });
  it("bolak-balik dengan solKeLamport", () => {
    for (const s of ["0.1", "3.14159", "42", "0.000123"]) {
      expect(m.lamportKeSol(m.solKeLamport(s))).toBe(s);
    }
  });
});

describe("Pelajaran 01 — adalahAlamatValid", () => {
  it("menerima alamat yang valid", () => {
    expect(m.adalahAlamatValid("11111111111111111111111111111111")).toBe(true);
    expect(m.adalahAlamatValid("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA")).toBe(true);
  });
  it("menolak teks yang bukan alamat", () => {
    expect(m.adalahAlamatValid("halo-solana")).toBe(false);
    expect(m.adalahAlamatValid("0OIl")).toBe(false); // 0, O, I, l tidak ada di base58
    expect(m.adalahAlamatValid("")).toBe(false);
  });
});

describe("Pelajaran 01 — jenisAkun", () => {
  it("mengenali program", () => {
    expect(
      m.jenisAkun({ lamports: 1n, owner: "BPFLoaderUpgradeab1e11111111111111111111111", executable: true, dataLength: 36 }),
    ).toBe("program");
  });
  it("mengenali wallet biasa", () => {
    expect(m.jenisAkun({ lamports: 10n, owner: m.SYSTEM_PROGRAM, executable: false, dataLength: 0 })).toBe("wallet");
  });
  it("mengenali akun data", () => {
    expect(
      m.jenisAkun({ lamports: 10n, owner: "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA", executable: false, dataLength: 165 }),
    ).toBe("akun-data");
  });
});
