# Pelajaran 02 — Wallet, keypair, dan devnet

**Tujuan:** paham hubungan antara *kunci privat*, *kunci publik*, dan *alamat*; bisa membuat keypair sementara di kode; tahu bedanya devnet, testnet, dan mainnet; serta bisa menandatangani dan memverifikasi pesan.

⏱️ Perkiraan waktu: 45 menit

---

## 1. Keypair: kunci privat dan kunci publik

Solana memakai kriptografi **Ed25519**. Sebuah *keypair* terdiri dari:

- **Kunci privat** (32 byte): rahasia. Siapa pun yang memegangnya bisa menguasai akun tersebut.
- **Kunci publik** (32 byte): boleh dibagikan. **Alamat Solana adalah kunci publik itu sendiri**, ditulis dalam base58.

```
kunci privat ──(matematika satu arah)──▶ kunci publik ──(base58)──▶ alamat
```

Dari kunci privat kita bisa menghitung kunci publik, tetapi tidak sebaliknya. Karena itu alamat aman dibagikan, sedangkan kunci privat tidak boleh.

> ⚠️ **Aturan emas:** jangan pernah menempelkan kunci privat atau *seed phrase* wallet sungguhan ke kode, chat, atau situs web. Semua contoh di kursus ini memakai keypair **sementara** yang dibuat di memori dan hilang saat program selesai.

### Wallet dan seed phrase

Aplikasi wallet (Phantom, Solflare, Backpack, dan lainnya) menyimpan kunci privat untukmu. Biasanya kunci itu diturunkan dari **seed phrase** berisi 12 atau 24 kata. Siapa pun yang tahu seed phrase-mu bisa membuat ulang semua kuncimu. Simpan seed phrase secara offline, dan jangan pernah memberikannya kepada siapa pun, termasuk "admin" atau "support".

### Keypair di kode

Dengan Solana Kit, keypair sementara dibuat seperti ini:

```ts
import { generateKeyPairSigner } from "@solana/kit";

const signer = await generateKeyPairSigner();
console.log(signer.address); // alamat base58
```

`signer` disebut **signer**: objek yang tahu alamatnya dan bisa menandatangani. Untuk pengujian kita kadang butuh keypair yang *sama setiap kali dijalankan*. Untuk itu kita membuatnya dari 32 byte *seed* tetap dengan `createKeyPairSignerFromPrivateKeyBytes`. Seed seperti `new Uint8Array(32).fill(1)` sama sekali tidak rahasia. Pakai **hanya** untuk latihan.

## 2. Klaster: devnet, testnet, mainnet

Solana punya beberapa jaringan (disebut **klaster**):

| Klaster | Untuk apa | URL RPC publik |
|---|---|---|
| `mainnet` | Jaringan utama, SOL bernilai uang sungguhan (dulu disebut *mainnet-beta*) | `https://api.mainnet.solana.com` |
| `devnet` | Tempat developer bereksperimen; SOL gratis dan **tidak bernilai** | `https://api.devnet.solana.com` |
| `testnet` | Uji coba fitur validator baru | `https://api.testnet.solana.com` |
| `localnet` | Validator lokal di komputermu (`solana-test-validator`) | `http://127.0.0.1:8899` |

Untuk *subscription* (misalnya menunggu konfirmasi transaksi), dipakai WebSocket: ganti `https` menjadi `wss` untuk klaster publik, atau `ws://127.0.0.1:8900` untuk validator lokal.

**Kursus ini hanya memakai devnet.** URL RPC publik di atas punya batas jumlah permintaan (*rate limit*), jadi cocok untuk belajar tetapi tidak untuk aplikasi produksi.

### Mendapatkan SOL devnet

SOL devnet gratis diminta lewat **faucet web resmi** di <https://faucet.solana.com>. Airdrop lewat RPC (`requestAirdrop`) sudah **ditutup** di devnet dan testnet, jadi faucet web adalah jalan resminya. Faucet juga membatasi jumlah permintaan, jadi mintalah secukupnya.

Karena SOL devnet harus diisi lewat faucet, kursus ini memakai **satu keypair latihan khusus devnet** yang disimpan di folder `.belajar-solana/` di komputermu (folder ini tidak ikut masuk ke Git). Jalankan `npm run contoh:02 -- --devnet` untuk membuatnya, lalu tempel alamatnya di faucet.

## 3. Menandatangani pesan

Kunci privat dipakai untuk membuat **tanda tangan digital** (64 byte). Siapa pun yang punya alamatmu bisa memeriksa bahwa:

1. tanda tangan itu dibuat oleh pemilik alamat tersebut, dan
2. pesannya tidak diubah sedikit pun.

```ts
const tt = await tandaTanganiPesan(signer, "Halo Solana!");
await verifikasiPesan(signer.address, "Halo Solana!", tt);   // true
await verifikasiPesan(signer.address, "Halo Solana?", tt);   // false
```

Fitur "Sign message" di wallet bekerja persis seperti ini. Situs web sering memakainya untuk login ("buktikan bahwa kamu pemilik alamat ini"). Sebelum menyetujui, selalu baca isi pesannya. Menandatangani *pesan* biasa tidak memindahkan dana, tetapi menandatangani *transaksi* bisa.

## 4. Jalankan contohnya

```bash
npm run contoh:02               # buat keypair sementara, tanda tangani pesan
npm run contoh:02 -- --devnet   # + siapkan keypair latihan devnet dan cek saldonya
```

## 5. Latihan

Isi fungsi-fungsi di [`latihan.ts`](./latihan.ts):

1. `urlRpc(klaster)` dan `urlWebSocket(klaster)`, sesuai tabel di atas.
2. `buatSignerDariSeed(seed)`: tolak seed yang panjangnya bukan 32 byte.
3. `alamatDariKunciPublik(bytes)` dan `kunciPublikDariAlamat(alamat)`: petunjuk: `getAddressDecoder` dan `getAddressEncoder`.
4. `tandaTanganiPesan` dan `verifikasiPesan`: petunjuk: `getUtf8Encoder`, `signBytes`, `getPublicKeyFromAddress`, `verifySignature`, `signatureBytes`.

```bash
npm run cek:latihan
```

Bonus: coba jalankan `alamatDariKunciPublik(new Uint8Array(32))`. Kenapa hasilnya alamat System Program?

## Rangkuman

- Alamat = kunci publik Ed25519 (32 byte) dalam base58. Kunci privat harus selalu dirahasiakan.
- Devnet adalah tempat latihan dengan SOL gratis. Mainnet memakai uang sungguhan.
- Tanda tangan membuktikan siapa penandatangannya dan bahwa pesannya tidak diubah.

📚 Bacaan lanjut: [Solana Docs — Clusters and Public RPC Endpoints](https://solana.com/developers/docs/references/clusters)

⬅️ [Pelajaran 01](../01-akun-dan-lamport/README.md) · ➡️ [Pelajaran 03 — Transfer SOL](../03-transfer-sol/README.md)
