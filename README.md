# Belajar Solana 🇮🇩

[![CI](https://github.com/arrafi97/belajar-solana/actions/workflows/ci.yml/badge.svg)](https://github.com/arrafi97/belajar-solana/actions/workflows/ci.yml)
[![Lisensi: MIT](https://img.shields.io/badge/lisensi-MIT-blue.svg)](./LICENSE)

**Kursus developer Solana berbahasa Indonesia yang gratis dan open source.**

Hampir semua materi belajar Solana ditulis dalam bahasa Inggris. Banyak pemula di Indonesia, terutama mahasiswa dan developer di luar kota besar, berhenti di konsep-konsep yang sulit seperti model akun, sewa (*rent*), transaksi, dan token. Belajar Solana menjelaskan konsep-konsep itu dalam bahasa Indonesia yang santai tetapi tepat. Setiap pelajaran dilengkapi contoh kode TypeScript yang bisa dijalankan dan latihan yang diperiksa otomatis.

## Isi kursus

| # | Pelajaran | Yang dipelajari | Status |
|---|---|---|---|
| 01 | [Apa itu Solana? Akun dan lamport](./pelajaran/01-akun-dan-lamport/README.md) | Model akun, owner, SOL ↔ lamport dengan `bigint` | ✅ |
| 02 | [Wallet, keypair, dan devnet](./pelajaran/02-wallet-keypair-devnet/README.md) | Ed25519, alamat, klaster, faucet, tanda tangan pesan | ✅ |
| 03 | [Transfer SOL](./pelajaran/03-transfer-sol/README.md) | Anatomi transaksi, Solana Kit `pipe()`, biaya, saldo minimum | ✅ |
| 04 | [Membaca transaksi dan RPC](./pelajaran/04-membaca-transaksi/README.md) | JSON-RPC, commitment, membongkar transaksi, perubahan saldo | ✅ |
| 05–08 | Token SPL, Token-2022 dan metadata, PDA, membaca data program | | 🛠️ direncanakan |
| 09–12 | Solana Pay, klien Anchor, keamanan dan anti-penipuan, proyek akhir | | 🛠️ direncanakan |

📖 **[Glosarium Solana](./GLOSARIUM.md)**: lebih dari 200 istilah Solana (Inggris → Indonesia) dengan penjelasan singkat, supaya kamu siap membaca dokumentasi berbahasa Inggris.

## Cara memakai

### 1. Siapkan alat

- [Node.js](https://nodejs.org) **22.12 atau lebih baru**
- Git dan editor kode (misalnya VS Code)

### 2. Unduh dan pasang

```bash
git clone https://github.com/arrafi97/belajar-solana.git
cd belajar-solana
npm install
```

### 3. Belajar

Untuk setiap pelajaran:

1. Baca `README.md` di folder pelajaran.
2. Jalankan contohnya, misalnya `npm run contoh:01`. Sebagian besar contoh berjalan **offline**. Tambahkan `-- --devnet` untuk mencobanya di jaringan devnet.
3. Kerjakan latihan di `latihan.ts`, lalu periksa jawabanmu:

   ```bash
   npm run cek:latihan
   ```

   Awalnya semua tes akan gagal. Itu wajar, karena latihannya memang belum diisi. Kerjakan satu per satu sampai semuanya hijau ✅.
4. Kalau buntu, bandingkan dengan `solusi.ts`.

### Perintah lain

| Perintah | Fungsi |
|---|---|
| `npm test` | Menjalankan pemeriksa terhadap `solusi.ts` (dipakai CI) |
| `npm run typecheck` | Memeriksa tipe TypeScript |
| `npm run lint` | Memeriksa glosarium, struktur pelajaran, dan tautan |
| `npm run test:devnet` | Tes opsional yang benar-benar membaca data dari devnet |
| `npm run glosarium` | Membuat ulang `GLOSARIUM.md` dari `data/glosarium.json` |

## Keamanan dulu

- Kursus ini **hanya memakai devnet**. SOL devnet gratis dan tidak bernilai.
- Contoh kode membuat keypair **sementara**. Contoh devnet menyimpan satu keypair latihan di folder `.belajar-solana/` yang tidak ikut masuk ke Git.
- **Jangan pernah** menempelkan kunci privat atau *seed phrase* wallet sungguhan ke kode, terminal, chat, atau situs apa pun.

## Struktur repositori

```
pelajaran/
  01-akun-dan-lamport/
    README.md          materi
    contoh.ts          contoh yang bisa dijalankan
    latihan.ts         latihan untukmu (isi bagian TODO)
    solusi.ts          contoh jawaban
    latihan.test.ts    pemeriksa otomatis
  _bersama/            utilitas devnet yang dipakai bersama
data/glosarium.json    sumber data glosarium
GLOSARIUM.md           glosarium (dibuat otomatis)
scripts/               skrip lint dan pembuat glosarium
```

## Ikut berkontribusi

Kontribusi sangat diterima, termasuk dari kamu yang baru mulai belajar!

- **Menemukan salah ketik, penjelasan yang membingungkan, atau kode yang error?** Buka *issue* atau kirim *pull request*.
- **Menambah atau memperbaiki istilah glosarium:** ubah `data/glosarium.json`, jalankan `npm run glosarium`, lalu sertakan kedua berkas dalam pull request.
- **Sebelum mengirim pull request**, pastikan perintah berikut lolos:

  ```bash
  npm run lint && npm run typecheck && npm test
  ```

- **Gaya bahasa:** bahasa Indonesia yang santai tetapi baku dan tepat. Pakai "kamu". Istilah teknis yang umum dipakai developer (misalnya *transaction*, *signer*, *RPC*) boleh tetap dalam bahasa Inggris, tetapi jelaskan saat pertama kali muncul dan tambahkan ke glosarium.
- **Akurasi:** setiap fakta teknis sebaiknya bisa dicek di [dokumentasi resmi Solana](https://solana.com/developers/docs). Kalau ada angka yang bisa berubah (misalnya saldo minimum bebas sewa), ajarkan cara menanyakannya ke jaringan, bukan angkanya.

## Transparansi: dibuat dengan bantuan AI

Materi dan kode kursus ini disusun dengan bantuan agen AI (asisten pemrograman), di bawah arahan dan tinjauan manusia. Semua contoh kode diuji otomatis di CI, dan fakta teknis dicocokkan dengan dokumentasi resmi Solana. Tetap saja, kesalahan bisa terjadi. Kalau kamu menemukannya, mohon laporkan lewat *issue*. Terima kasih!

## Lisensi

[MIT](./LICENSE). Bebas dipakai, disalin, diubah, dan diterjemahkan, termasuk untuk kelas, bootcamp, dan komunitas kampus.
