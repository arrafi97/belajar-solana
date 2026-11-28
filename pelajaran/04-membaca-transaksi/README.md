# Pelajaran 04 — Membaca transaksi dan RPC

**Tujuan:** tahu cara aplikasi "berbicara" dengan Solana lewat RPC, membongkar transaksi mentah, membaca respons `getTransaction`, dan menghitung siapa kehilangan atau mendapat berapa lamport.

⏱️ Perkiraan waktu: 60 menit

---

## 1. Apa itu RPC?

Aplikasimu tidak terhubung langsung ke semua validator. Ia mengirim permintaan **JSON-RPC** lewat HTTP ke sebuah **node RPC**, misalnya `https://api.devnet.solana.com`. Contoh permintaan mentahnya:

```json
{ "jsonrpc": "2.0", "id": 1, "method": "getBalance", "params": ["<alamat>"] }
```

Solana Kit membungkus semua itu menjadi fungsi bertipe:

```ts
const rpc = createSolanaRpc("https://api.devnet.solana.com");
const { value } = await rpc.getBalance(address("…")).send();
```

Beberapa metode RPC yang sering dipakai:

| Metode | Kegunaan |
|---|---|
| `getBalance` | Saldo sebuah akun (lamport) |
| `getAccountInfo` | Isi lengkap akun: lamports, owner, data, executable |
| `getLatestBlockhash` | Blockhash terbaru untuk menyusun transaksi |
| `sendTransaction` | Mengirim transaksi yang sudah ditandatangani |
| `getSignaturesForAddress` | Daftar tanda tangan transaksi yang melibatkan sebuah alamat |
| `getTransaction` | Detail transaksi berdasarkan tanda tangannya |
| `getMinimumBalanceForRentExemption` | Saldo minimum bebas sewa untuk ukuran data tertentu |

### Tingkat komitmen (*commitment*)

Saat bertanya ke RPC, kamu bisa memilih seberapa "pasti" data yang diinginkan:

- `processed`: sudah diproses oleh node, tetapi masih bisa batal.
- `confirmed`: sudah disetujui mayoritas besar validator. Pilihan yang umum.
- `finalized`: sudah final dan praktis tidak mungkin dibatalkan.

## 2. Membongkar transaksi mentah

Transaksi yang dikirim lewat jaringan berbentuk byte (format *wire*), biasanya ditulis dalam base64. Dengan Solana Kit kita bisa membongkarnya kembali:

```ts
const tx = getTransactionDecoder().decode(getBase64Encoder().encode(base64));
const compiled = getCompiledTransactionMessageDecoder().decode(tx.messageBytes);
const pesan = decompileTransactionMessage(compiled);
// pesan.feePayer, pesan.instructions, pesan.version …
```

Untuk instruksi milik System Program, `identifySystemInstruction(data)` memberi tahu jenisnya, misalnya `TransferSol`. Kemampuan ini penting untuk **keamanan**: sebelum menandatangani sesuatu, kamu (atau wallet-mu) bisa memeriksa apa yang sebenarnya akan dilakukan transaksi itu.

## 3. Membaca respons `getTransaction`

Lihat [`respons-contoh.json`](./respons-contoh.json). Contoh ini disusun manual mengikuti format respons RPC dengan encoding `json`. Bagian terpentingnya:

- `transaction.signatures[0]`: ID transaksi.
- `transaction.message.accountKeys`: daftar akun, **urutannya penting**.
- `meta.err`: `null` berarti **berhasil**. Jika gagal, isinya keterangan error.
- `meta.fee`: biaya yang dibayar fee payer.
- `meta.preBalances` dan `meta.postBalances`: saldo setiap akun **sebelum** dan **sesudah** transaksi, dengan urutan yang sama seperti `accountKeys`.
- `meta.logMessages`: catatan log dari program yang dijalankan.

Dengan begitu, perubahan saldo akun ke-*i* adalah:

```
postBalances[i] - preBalances[i]
```

Pada contoh, pengirim berkurang 10.005.000 lamport (10.000.000 dikirim + 5.000 biaya), sedangkan penerima bertambah 10.000.000.

### Transaksi versi 0 dan *lookup table*

Transaksi versi 0 bisa memakai **Address Lookup Table** supaya muat lebih banyak akun. Akun-akun dari lookup table tidak ada di `accountKeys`, melainkan di `meta.loadedAddresses`. Urutan lengkapnya: `accountKeys`, lalu `loadedAddresses.writable`, lalu `loadedAddresses.readonly`. Fungsi `perubahanSaldo` di latihan harus memperhitungkan urutan ini.

Saat memanggil `getTransaction`, isi `maxSupportedTransactionVersion`. Tanpa parameter ini, RPC hanya mengembalikan transaksi *legacy* dan menolak transaksi dengan versi yang lebih baru. Isi `0` untuk menerima transaksi v0, atau `1` agar transaksi format v1 yang baru juga ikut dikembalikan.

## 4. Solana Explorer

Setiap transaksi bisa dilihat di <https://explorer.solana.com>. Untuk devnet, tambahkan `?cluster=devnet`:

```
https://explorer.solana.com/tx/<tanda_tangan>?cluster=devnet
```

## 5. Jalankan contohnya

```bash
npm run contoh:04                          # baca respons-contoh.json
npm run contoh:04 -- --devnet              # ambil transaksi terbaru program Memo di devnet
npm run contoh:04 -- --devnet <tanda_tangan>   # baca transaksi tertentu, misalnya hasil Pelajaran 03
```

## 6. Latihan

Isi fungsi-fungsi di [`latihan.ts`](./latihan.ts):

1. `ringkasTransaksi(base64)`: kembalikan versi, fee payer, daftar penanda tangan, dan jenis setiap instruksi. Program selain System Program → `"tidak-dikenal"`.
2. `statusTransaksi(respons)`: `"berhasil"`, `"gagal"`, atau `"tidak-diketahui"` (jika `meta` bernilai `null`).
3. `perubahanSaldo(respons)`: dalam lamport (`bigint`), lewati akun yang saldonya tidak berubah, dan jangan lupa `loadedAddresses`.
4. `tautanExplorer(tandaTangan, klaster)`.

```bash
npm run cek:latihan
```

## Rangkuman

- Aplikasi berbicara dengan Solana lewat JSON-RPC. Solana Kit menyediakan fungsi bertipe untuk setiap metode.
- Transaksi mentah bisa dibongkar untuk melihat apa isinya sebelum ditandatangani.
- `meta.err`, `meta.fee`, serta `preBalances`/`postBalances` menceritakan apa yang terjadi dalam sebuah transaksi.

🎉 Selamat, kamu sudah menyelesaikan Milestone 1! Pelajaran berikutnya (token SPL, PDA, dan lainnya) sedang disiapkan.

📚 Bacaan lanjut: [Solana Docs — RPC HTTP Methods](https://solana.com/developers/docs/rpc/http)

⬅️ [Pelajaran 03](../03-transfer-sol/README.md) · 🏠 [Kembali ke daftar isi](../../README.md)
