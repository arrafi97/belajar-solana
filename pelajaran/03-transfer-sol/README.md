# Pelajaran 03 — Transfer SOL

**Tujuan:** memahami isi sebuah transaksi, menyusun dan menandatangani transfer SOL dengan Solana Kit, lalu menghitung biaya dan memeriksa saldo sebelum mengirim.

⏱️ Perkiraan waktu: 60 menit

---

## 1. Anatomi transaksi

Sebuah **transaksi** Solana berisi dua bagian:

1. **Tanda tangan**: satu atau lebih tanda tangan 64 byte dari akun-akun yang wajib menyetujui.
2. **Pesan** (*message*), yang berisi:
   - daftar semua akun yang dipakai, ditandai mana yang *signer* dan mana yang *writable* (saldonya atau datanya akan berubah),
   - **recent blockhash**, semacam "stempel waktu" yang membuat transaksi kedaluwarsa jika tidak segera diproses,
   - satu atau lebih **instruksi**.

Setiap **instruksi** memanggil satu program dan berisi:

| Bagian | Contoh untuk transfer SOL |
|---|---|
| Program yang dipanggil | System Program (`1111…1111`) |
| Akun yang dipakai | pengirim (signer, writable), penerima (writable) |
| Data | kode jenis instruksi (`2` = transfer) + jumlah lamport |

Instruksi-instruksi dalam satu transaksi dijalankan berurutan secara **atomik**: semuanya berhasil, atau semuanya dibatalkan.

Tanda tangan **pertama** adalah milik **fee payer**, yaitu akun yang membayar biaya transaksi. Tanda tangan pertama itu juga menjadi **ID transaksi** yang bisa kamu cari di explorer.

### Blockhash dan kedaluwarsa

Recent blockhash hanya berlaku selama **150 blok**. Dokumentasi resmi menyebut durasinya sekitar 30 detik, tetapi waktu sebenarnya tergantung kecepatan blok. Karena itu, simpan `lastValidBlockHeight` yang dikembalikan RPC `getLatestBlockhash`: setelah tinggi blok jaringan melewati angka itu, transaksi tidak akan pernah diproses lagi. Jadi transaksi harus disusun, ditandatangani, dan dikirim tidak lama setelah blockhash diambil. Blockhash juga mencegah transaksi yang sama diproses dua kali.

## 2. Menyusun transfer dengan Solana Kit

Solana Kit memakai fungsi `pipe()` untuk membangun pesan transaksi langkah demi langkah:

```ts
import {
  appendTransactionMessageInstruction, createTransactionMessage, lamports, pipe,
  setTransactionMessageFeePayerSigner, setTransactionMessageLifetimeUsingBlockhash,
  signTransactionMessageWithSigners,
} from "@solana/kit";
import { getTransferSolInstruction } from "@solana-program/system";

const { value: latestBlockhash } = await rpc.getLatestBlockhash().send();

const pesan = pipe(
  createTransactionMessage({ version: 0 }),
  (m) => setTransactionMessageFeePayerSigner(pengirim, m),
  (m) => setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, m),
  (m) => appendTransactionMessageInstruction(
    getTransferSolInstruction({ source: pengirim, destination: penerima, amount: lamports(10_000_000n) }),
    m,
  ),
);

const tx = await signTransactionMessageWithSigners(pesan);
```

Setelah ditandatangani, transaksi dikirim dengan `sendAndConfirmTransactionFactory({ rpc, rpcSubscriptions })`, yang mengirim lalu menunggu sampai transaksi terkonfirmasi. Lihat [`contoh.ts`](./contoh.ts) untuk alur lengkapnya di devnet.

> ℹ️ Kita memakai transaksi **versi 0**, yang didukung luas oleh RPC, wallet, dan explorer. Batas ukurannya 1.232 byte. Solana juga punya format baru **v1** (batas 4.096 byte) yang menurut dokumentasi resmi sudah aktif di mainnet, devnet, dan testnet. Karena masih baru, pastikan wallet dan alat yang kamu pakai sudah mendukungnya. Format v1 akan dibahas di pelajaran lanjutan.

Yang menarik: semua langkah sampai `signTransactionMessageWithSigners` bisa dilakukan **offline**. Pemeriksa latihan memakai blockhash palsu supaya bisa berjalan tanpa internet. Transaksi seperti itu sah secara format, tetapi akan ditolak jaringan.

## 3. Biaya transaksi

- **Biaya dasar:** 5.000 lamport untuk *setiap tanda tangan*. Transfer biasa punya 1 tanda tangan, jadi biayanya 5.000 lamport (0,000005 SOL). Separuh biaya dasar dibakar dan separuhnya diberikan kepada validator.
- **Priority fee** (opsional): tambahan biaya supaya transaksi didahulukan saat jaringan ramai. Dihitung dari *compute unit*, dibahas di pelajaran lanjutan.
- Biaya tetap ditagih **walaupun transaksinya gagal**.

## 4. Saldo minimum (bebas sewa)

Setiap akun harus menyimpan saldo minimum yang sebanding dengan ukuran datanya. Saldo ini disebut **rent-exempt minimum** (saldo minimum bebas sewa). Ini bukan biaya, melainkan deposit yang kembali saat akun ditutup.

Akibatnya, saat mentransfer SOL, sisa saldo pengirim harus:

- **tepat 0** (akun dikosongkan), atau
- **minimal sebesar saldo bebas sewa** untuk akun berukuran 0 byte.

Kalau sisanya di antara keduanya, misalnya tinggal 1 lamport, transaksi akan ditolak.

> ⚠️ Jangan menghafal angka saldo minimum. Besarnya ditentukan jaringan dan bisa berubah. Saat ini nilainya sedang diturunkan bertahap lewat proposal SIMD-0437. Selalu tanyakan ke RPC:
>
> ```ts
> const minimum = await rpc.getMinimumBalanceForRentExemption(0n).send();
> ```

Akun penerima yang baru pertama kali menerima SOL juga harus menerima minimal sebesar saldo bebas sewa itu.

## 5. Jalankan contohnya

```bash
npm run contoh:03               # offline: susun dan tanda tangani dengan blockhash palsu
npm run contoh:03 -- --devnet   # sungguhan: kirim 0,01 SOL dari keypair latihan devnet
```

Mode devnet memakai keypair latihan dari Pelajaran 02, jadi isi dulu saldonya lewat <https://faucet.solana.com>. Setelah berhasil, contoh ini mencetak tautan Solana Explorer. Buka tautannya, lalu cocokkan apa yang kamu lihat dengan bagian 1.

## 6. Latihan

Isi fungsi-fungsi di [`latihan.ts`](./latihan.ts):

1. `buatPesanTransfer(p)`: susun pesan seperti di bagian 2, dan tolak jumlah ≤ 0.
2. `tandaTanganiTransfer(p)`: kembalikan `{ tandaTangan, base64 }`. Petunjuk: `getSignatureFromTransaction`, `getBase64EncodedWireTransaction`.
3. `hitungBiayaDasar(n)`: 5.000 × jumlah tanda tangan.
4. `bisaTransfer(c)`: aturan saldo di bagian 4.

```bash
npm run cek:latihan
```

## Rangkuman

- Transaksi = tanda tangan + pesan (akun, recent blockhash, instruksi). Instruksi dijalankan secara atomik.
- Transfer SOL adalah instruksi ke System Program, ditandatangani pengirim.
- Biaya dasar 5.000 lamport per tanda tangan. Sisa saldo harus 0 atau ≥ saldo minimum bebas sewa, dan nilai minimum itu diambil dari RPC.

📚 Bacaan lanjut: [Solana Docs — Transactions](https://solana.com/developers/docs/core/transactions) · [Fees](https://solana.com/developers/docs/core/fees)

⬅️ [Pelajaran 02](../02-wallet-keypair-devnet/README.md) · ➡️ [Pelajaran 04 — Membaca transaksi](../04-membaca-transaksi/README.md)
