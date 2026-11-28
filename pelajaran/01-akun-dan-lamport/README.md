# Pelajaran 01 — Apa itu Solana? Akun dan lamport

**Tujuan:** setelah pelajaran ini kamu paham bahwa *semua hal di Solana adalah akun*, tahu isi sebuah akun, dan bisa menghitung SOL ↔ lamport tanpa salah pembulatan.

⏱️ Perkiraan waktu: 30–45 menit · 🧰 Butuh: Node.js 22.12 atau lebih baru

---

## 1. Solana dalam satu paragraf

Solana adalah blockchain publik: sebuah "buku besar" yang disimpan dan diperiksa bersama oleh ribuan komputer (disebut **validator**). Siapa pun bisa membaca isinya, dan siapa pun yang punya kunci yang benar bisa mengirim **transaksi** untuk mengubahnya. Program (sebutan *smart contract* di Solana) juga disimpan di buku besar itu dan dijalankan oleh para validator.

## 2. Semua hal adalah akun

Di Solana, data disimpan di dalam **akun**. Wallet-mu adalah akun. Program adalah akun. Saldo token juga disimpan di akun. Setiap akun punya **alamat** unik, yaitu 32 byte yang biasanya ditulis dalam format **base58**, misalnya:

```
11111111111111111111111111111111              <- System Program
TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA   <- Token Program
```

Setiap akun menyimpan beberapa kolom penting:

| Kolom | Arti |
|---|---|
| `lamports` | Saldo akun dalam lamport |
| `data` | Byte data yang disimpan akun (bisa kosong) |
| `owner` | Alamat **program pemilik** akun ini |
| `executable` | `true` jika akun ini adalah program yang bisa dijalankan |

Aturan pentingnya: **hanya program pemilik (`owner`) yang boleh mengubah data akun atau mengurangi saldonya.** Wallet biasa dimiliki oleh *System Program*. Karena itu, untuk memindahkan SOL dari wallet-mu, kamu "meminta" System Program melakukannya lewat sebuah instruksi yang kamu tanda tangani. Ini dibahas di Pelajaran 03.

Program di Solana tidak menyimpan data di dalam dirinya sendiri. Datanya disimpan di akun-akun lain yang dimiliki program itu. Pemisahan antara *kode* dan *data* ini adalah salah satu ciri khas Solana.

## 3. SOL dan lamport

**SOL** adalah mata uang asli Solana. Satuan terkecilnya disebut **lamport** (diambil dari nama ilmuwan komputer Leslie Lamport):

```
1 SOL = 1.000.000.000 lamport (10^9)
```

Di jaringan, semua saldo dan biaya dihitung dalam lamport, dalam bentuk bilangan bulat. Contohnya, biaya dasar satu tanda tangan adalah 5.000 lamport = 0,000005 SOL.

### Kenapa jangan pakai `number` untuk uang?

Di JavaScript, `0.1 + 0.2` hasilnya `0.30000000000000004`. Tipe `number` adalah bilangan desimal *floating point* yang bisa membulatkan nilai. Untuk uang, itu berbahaya. Karena itu Solana Kit memakai **`bigint`** untuk lamport (ditulis dengan akhiran `n`, misalnya `5000n`), dan kita mengubah teks SOL ke lamport secara manual: bagian bulat × 10^9 ditambah bagian desimal yang dilengkapi nol sampai 9 angka.

```ts
solKeLamport("1.5");      // 1500000000n
lamportKeSol(5000n);      // "0.000005"
```

## 4. Jenis-jenis akun

Dengan melihat kolom-kolom tadi, kita bisa menebak jenis sebuah akun:

- `executable` bernilai `true` → **program**
- pemiliknya System Program dan datanya kosong → **wallet** biasa
- selain itu → **akun data** (misalnya akun token, yang dimiliki Token Program)

## 5. Jalankan contohnya

```bash
npm run contoh:01               # offline
npm run contoh:01 -- --devnet   # membaca akun sungguhan dari devnet
```

Pada mode devnet, contoh ini memanggil RPC `getAccountInfo` untuk System Program dan Token Program, lalu menampilkan saldo, pemilik, dan jenisnya.

## 6. Latihan

Buka [`latihan.ts`](./latihan.ts) dan isi empat fungsi berikut:

1. `solKeLamport(sol)`: menerima `"1.5"` atau `"0,25"`. Tolak teks yang bukan angka, angka negatif, dan angka dengan lebih dari 9 desimal.
2. `lamportKeSol(lamport)`: tanpa nol berlebih (`2000000000n` → `"2"`).
3. `adalahAlamatValid(teks)`: petunjuk: `isAddress` dari `@solana/kit`.
4. `jenisAkun(info)`: sesuai aturan di bagian 4.

Periksa jawabanmu:

```bash
npm run cek:latihan
```

Kalau masih bingung, lihat [`solusi.ts`](./solusi.ts).

## Rangkuman

- Semua data di Solana disimpan di **akun** yang punya alamat 32 byte (base58).
- Setiap akun punya `lamports`, `data`, `owner`, dan `executable`. Hanya `owner` yang boleh mengubah data atau mengurangi saldonya.
- 1 SOL = 10^9 lamport. Selalu hitung uang dengan `bigint`, jangan dengan `number`.

📚 Bacaan lanjut (bahasa Inggris): [Solana Docs — Accounts](https://solana.com/developers/docs/core/accounts)

➡️ Berikutnya: [Pelajaran 02 — Wallet, keypair, dan devnet](../02-wallet-keypair-devnet/README.md)
