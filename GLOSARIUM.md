# Glosarium Solana (Inggris → Indonesia)

223 istilah Solana dalam bahasa Inggris, padanan atau sebutannya dalam bahasa Indonesia, dan penjelasan singkat.
Banyak istilah teknis tetap dipakai dalam bahasa Inggris oleh developer Indonesia. Kolom kedua memberi padanan agar artinya mudah dipahami.

> Berkas ini dibuat otomatis dari [`data/glosarium.json`](./data/glosarium.json). Untuk menambah atau memperbaiki istilah, ubah berkas JSON itu, lalu jalankan `npm run glosarium`.

## Daftar kategori

- [Dasar](#dasar)
- [Akun dan data](#akun-dan-data)
- [Kunci dan wallet](#kunci-dan-wallet)
- [Transaksi](#transaksi)
- [Program](#program)
- [Token](#token)
- [Jaringan dan konsensus](#jaringan-dan-konsensus)
- [RPC dan alat developer](#rpc-dan-alat-developer)
- [DeFi dan ekosistem](#defi-dan-ekosistem)
- [Keamanan](#keamanan)

## Dasar

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Blockchain** | rantai blok | Buku besar digital yang disimpan bersama oleh banyak komputer. Data dikelompokkan dalam blok yang saling terhubung, sehingga riwayatnya sulit diubah. |
| **Censorship resistance** | tahan sensor | Sifat jaringan yang membuat transaksi sulit diblokir oleh pihak tertentu. |
| **Cluster** | klaster | Sekumpulan validator yang menjalankan satu buku besar yang sama, misalnya mainnet, devnet, atau testnet. |
| **dApp (decentralized application)** | aplikasi terdesentralisasi | Aplikasi yang logika utamanya berjalan di blockchain lewat program (smart contract). |
| **Decentralization** | desentralisasi | Keadaan ketika kendali jaringan tersebar ke banyak pihak, bukan dipegang satu perusahaan atau orang. |
| **Devnet** | jaringan pengembang | Klaster untuk developer bereksperimen. SOL di devnet gratis (dari faucet) dan tidak bernilai. |
| **Gas** | gas | Istilah dari Ethereum untuk biaya komputasi transaksi. Di Solana, padanannya adalah biaya transaksi dan compute unit. |
| **Latency** | latensi | Waktu tunggu antara mengirim transaksi dan transaksi itu diproses. |
| **Ledger** | buku besar | Catatan lengkap semua transaksi dan keadaan akun di sebuah blockchain. |
| **Localnet** | jaringan lokal | Validator yang berjalan di komputermu sendiri untuk pengujian, misalnya dengan solana-test-validator. |
| **Mainnet** | jaringan utama | Klaster utama Solana tempat SOL bernilai uang sungguhan. Dulu disebut mainnet-beta. |
| **Node** | node / simpul | Komputer yang menjalankan perangkat lunak Solana dan terhubung ke jaringan. |
| **Open source** | sumber terbuka | Kode yang bisa dilihat, dipakai, diubah, dan dibagikan ulang oleh siapa pun sesuai lisensinya. |
| **Permissionless** | tanpa izin | Siapa pun boleh ikut memakai atau membangun di jaringan tanpa perlu meminta izin. |
| **Public good** | barang publik | Sesuatu yang bermanfaat dan bisa dipakai semua orang secara gratis, misalnya kursus atau pustaka open source. |
| **Smart contract** | kontrak pintar | Kode yang disimpan dan dijalankan di blockchain. Di Solana disebut program. |
| **Testnet** | jaringan uji | Klaster tempat fitur validator baru diuji. Lebih sering direset dan kurang stabil. |
| **Throughput** | kapasitas proses | Jumlah transaksi yang bisa diproses jaringan per detik. |
| **Validator** | validator | Node yang ikut memeriksa transaksi, memberi suara, dan menghasilkan blok. Validator mendapat imbalan dari biaya dan staking. |
| **Web3** | Web3 | Sebutan untuk aplikasi internet yang memakai blockchain, sehingga pengguna memegang aset dan datanya sendiri. |

## Akun dan data

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Account** | akun | Tempat penyimpanan data di Solana. Setiap akun punya alamat, saldo lamport, data, pemilik (owner), dan penanda executable. |
| **Account data** | data akun | Deretan byte yang disimpan di akun. Isinya ditentukan oleh program pemilik akun. |
| **Account model** | model akun | Cara Solana menyimpan semua data di dalam akun yang terpisah dari kode program. |
| **Address** | alamat | Identitas unik akun sepanjang 32 byte, biasanya ditulis dalam base58. |
| **Base58** | base58 | Cara menulis byte sebagai teks memakai 58 karakter. Karakter yang mirip (0, O, I, l) sengaja dihilangkan. |
| **Base64** | base64 | Cara menulis byte sebagai teks memakai 64 karakter. Sering dipakai untuk mengirim transaksi lewat RPC. |
| **Close account** | menutup akun | Mengosongkan data akun dan menarik semua lamport-nya, sehingga deposit sewa kembali. |
| **Data account** | akun data | Akun yang bukan program, dipakai program untuk menyimpan keadaan (state). |
| **Executable** | dapat dijalankan | Penanda pada akun. Jika bernilai true, akun tersebut adalah program. |
| **Lamports** | lamport | Satuan terkecil SOL. 1 SOL = 1.000.000.000 lamport. Dinamai dari Leslie Lamport. |
| **Owner** | pemilik | Program yang berhak mengubah data akun dan mengurangi saldonya. Bukan orang, melainkan program. |
| **Program account** | akun program | Akun yang berisi kode program yang bisa dijalankan. |
| **Public key (Pubkey)** | kunci publik | Bagian keypair yang boleh dibagikan. Alamat akun biasa adalah kunci publiknya. |
| **Read-only account** | akun baca saja | Akun yang hanya dibaca dan tidak boleh berubah dalam transaksi tersebut. |
| **Rent** | sewa | Deposit SOL yang harus disimpan di akun sebanding dengan ukuran datanya. Kembali saat akun ditutup. |
| **Rent-exempt** | bebas sewa | Keadaan akun yang saldonya sudah mencapai saldo minimum, sehingga boleh tetap ada di jaringan. |
| **Rent-exempt minimum** | saldo minimum bebas sewa | Saldo minimum yang wajib dimiliki akun sesuai ukuran datanya. Tanyakan nilainya lewat RPC getMinimumBalanceForRentExemption. |
| **Space** | ukuran (space) | Jumlah byte data yang dialokasikan untuk sebuah akun. |
| **State** | keadaan | Data yang disimpan dan diubah oleh program dari waktu ke waktu. |
| **System account** | akun sistem | Akun yang dimiliki System Program, misalnya wallet biasa. Hanya akun seperti ini yang bisa membayar biaya transaksi. |
| **Sysvar** | variabel sistem | Akun khusus berisi informasi jaringan, misalnya waktu (Clock) atau tarif sewa (Rent). |
| **Writable account** | akun yang dapat ditulis | Akun yang ditandai boleh berubah (saldo atau datanya) dalam sebuah transaksi. |

## Kunci dan wallet

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Airdrop (devnet)** | airdrop (devnet) | Pengiriman SOL gratis untuk pengujian. Di devnet sekarang lewat faucet web resmi, bukan lewat RPC. |
| **Burner wallet** | wallet sekali pakai | Wallet sementara untuk percobaan, tanpa dana penting di dalamnya. |
| **Cold wallet / Hardware wallet** | dompet offline / dompet perangkat keras | Wallet yang kuncinya disimpan di perangkat terpisah yang tidak terhubung internet. |
| **Connect wallet** | menghubungkan wallet | Memberi situs izin melihat alamat wallet-mu. Bukan izin memindahkan dana. |
| **Custodial** | kustodian | Layanan yang memegang kunci untukmu, misalnya bursa. Kamu harus memercayai pihak tersebut. |
| **Derivation path** | jalur turunan | Aturan untuk menurunkan banyak kunci dari satu seed phrase. Wallet Solana umumnya memakai m/44'/501'/... |
| **Ed25519** | Ed25519 | Algoritma kriptografi kurva eliptik yang dipakai Solana untuk keypair dan tanda tangan. |
| **Faucet** | keran SOL uji | Layanan yang membagikan SOL devnet atau testnet secara gratis untuk pengujian. |
| **Hot wallet** | dompet online | Wallet yang kuncinya tersimpan di perangkat yang terhubung internet. Praktis, tetapi lebih berisiko. |
| **Keypair** | pasangan kunci | Pasangan kunci privat dan kunci publik. Kunci privat dipakai untuk menandatangani. |
| **Keypair file** | berkas keypair | Berkas JSON berisi 64 byte (kunci privat + kunci publik) yang dipakai Solana CLI. Jangan pernah di-commit ke Git. |
| **Multisig** | multitanda tangan | Akun atau program yang butuh persetujuan dari beberapa kunci sebelum dana bisa dipindahkan. |
| **Non-custodial / Self-custody** | nonkustodian / simpan sendiri | Kamu sendiri yang memegang kunci dan bertanggung jawab atas keamanannya. |
| **Private key / Secret key** | kunci privat | Kunci rahasia yang memberi kendali penuh atas akun. Jangan pernah dibagikan. |
| **Seed phrase / Mnemonic** | frasa pemulihan | Daftar 12 atau 24 kata yang bisa membuat ulang kunci-kunci wallet. Rahasiakan dan simpan offline. |
| **Sign message** | menandatangani pesan | Menandatangani teks biasa, misalnya untuk login ke situs. Tidak memindahkan dana, tetapi tetap baca isinya. |
| **Signature** | tanda tangan | Bukti kriptografis 64 byte bahwa pemilik kunci privat menyetujui sebuah pesan atau transaksi. |
| **Signer** | penanda tangan | Akun yang wajib menandatangani transaksi. Di Solana Kit, juga berarti objek yang bisa menandatangani. |
| **Vanity address** | alamat cantik | Alamat yang sengaja dicari agar diawali atau diakhiri huruf tertentu. |
| **Wallet** | dompet | Aplikasi yang menyimpan kunci privat dan membantu menandatangani transaksi, misalnya Phantom, Solflare, atau Backpack. |

## Transaksi

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Address Lookup Table (ALT)** | tabel pencarian alamat | Tabel di blockchain yang menyimpan daftar alamat, sehingga transaksi v0 bisa memuat lebih banyak akun. |
| **Atomic** | atomik | Semua instruksi dalam transaksi berhasil bersama, atau semuanya dibatalkan. |
| **Base fee** | biaya dasar | 5.000 lamport untuk setiap tanda tangan dalam transaksi. Separuh dibakar, separuh untuk validator. |
| **Blockhash** | blockhash | Sidik jari (hash) unik sebuah blok. |
| **Commitment** | tingkat komitmen | Seberapa pasti status yang diminta dari RPC: processed, confirmed, atau finalized. |
| **Compute budget** | anggaran komputasi | Batas unit komputasi yang boleh dipakai sebuah transaksi. |
| **Compute unit (CU)** | unit komputasi | Satuan kerja komputasi yang dipakai sebuah transaksi atau instruksi. |
| **Confirmed** | terkonfirmasi | Transaksi sudah disetujui mayoritas besar validator. |
| **Durable nonce** | nonce tahan lama | Pengganti recent blockhash agar transaksi bisa ditandatangani sekarang dan dikirim jauh kemudian. |
| **Fee payer** | pembayar biaya | Akun yang membayar biaya transaksi. Tanda tangannya selalu menjadi tanda tangan pertama. |
| **Finalized** | final | Transaksi sudah final dan praktis tidak mungkin dibatalkan. |
| **Instruction** | instruksi | Perintah untuk satu program: program yang dipanggil, akun yang dipakai, dan data masukan. |
| **Last valid block height** | tinggi blok valid terakhir | Batas tinggi blok setelah itu transaksi dengan blockhash tertentu tidak akan diproses lagi. |
| **Legacy transaction** | transaksi lama (legacy) | Format transaksi asli Solana sebelum ada versi. |
| **Message** | pesan transaksi | Bagian transaksi yang ditandatangani: daftar akun, recent blockhash, dan instruksi. |
| **Micro-lamport** | mikro-lamport | Sepersejuta lamport. Dipakai untuk menentukan harga per unit komputasi. |
| **Preflight** | pemeriksaan awal | Simulasi otomatis yang dilakukan RPC sebelum transaksi dikirim ke jaringan. |
| **Priority fee / Prioritization fee** | biaya prioritas | Biaya tambahan opsional agar transaksi didahulukan saat jaringan ramai. |
| **Processed** | diproses | Tingkat komitmen terendah. Transaksi sudah diproses node, tetapi masih bisa batal. |
| **Recent blockhash** | blockhash terbaru | Hash blok terbaru yang dicantumkan di transaksi sebagai stempel waktu. Berlaku selama 150 blok. |
| **Serialize / Deserialize** | serialisasi / deserialisasi | Mengubah data menjadi deretan byte, dan sebaliknya. |
| **Simulation** | simulasi | Menjalankan transaksi secara uji coba tanpa benar-benar mengirimkannya, untuk melihat hasil dan error. |
| **Transaction** | transaksi | Paket berisi satu atau lebih instruksi beserta tanda tangan yang menyetujuinya. Dijalankan secara atomik. |
| **Transaction logs** | log transaksi | Catatan pesan yang ditulis program saat transaksi dijalankan, berguna untuk mencari kesalahan. |
| **Transaction signature / Transaction ID** | ID transaksi | Tanda tangan pertama sebuah transaksi, dipakai untuk mencari transaksi tersebut di explorer. |
| **Transaction size limit** | batas ukuran transaksi | Ukuran maksimum transaksi: 1.232 byte untuk legacy dan v0, 4.096 byte untuk format v1. |
| **Versioned transaction** | transaksi berversi | Format transaksi dengan nomor versi (v0, v1) yang menambah kemampuan dibanding format lama (legacy). |
| **Wire format** | format kirim | Bentuk byte transaksi yang dikirim lewat jaringan. |

## Program

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Anchor** | Anchor | Framework populer untuk menulis program Solana dengan Rust secara lebih mudah dan aman. |
| **BPF Loader** | pemuat BPF | Program bawaan yang memuat dan menjalankan program buatan developer. |
| **Bump** | bump | Angka tambahan agar hasil perhitungan PDA tidak jatuh di kurva Ed25519. |
| **Compute Budget Program** | program anggaran komputasi | Program bawaan untuk mengatur batas unit komputasi dan biaya prioritas. |
| **Cross-Program Invocation (CPI)** | pemanggilan antarprogram | Ketika sebuah program memanggil program lain di dalam transaksi yang sama. |
| **Deploy** | menyebarkan (deploy) | Mengunggah program ke klaster agar bisa dipanggil. |
| **Discriminator** | pembeda | Beberapa byte di awal data instruksi atau akun yang menunjukkan jenisnya. |
| **IDL (Interface Definition Language)** | deskripsi antarmuka | Berkas yang menjelaskan instruksi dan akun sebuah program, sehingga klien bisa memanggilnya. |
| **Immutable program** | program permanen | Program yang otoritas pembaruannya sudah dihapus, sehingga kodenya tidak bisa diubah lagi. |
| **Memo program** | program Memo | Program sederhana untuk menempelkan catatan teks pada transaksi. |
| **Native program** | program bawaan | Program yang sudah tertanam di perangkat lunak validator, misalnya System Program. |
| **Program** | program | Kode yang berjalan di Solana, sebutan lain untuk smart contract. Program tidak menyimpan data di dalam dirinya. |
| **Program Derived Address (PDA)** | alamat turunan program | Alamat yang dihitung dari ID program dan seed. Tidak punya kunci privat, sehingga hanya program itu yang bisa menandatanganinya. |
| **Program ID** | ID program | Alamat akun program, dipakai untuk memanggil program tersebut. |
| **Program logs (msg!)** | log program | Pesan yang ditulis program selama berjalan, muncul di logMessages transaksi. |
| **Reentrancy** | pemanggilan ulang | Program yang dipanggil kembali sebelum pemanggilan pertamanya selesai. Solana membatasi pola ini. |
| **Rust** | Rust | Bahasa pemrograman yang paling umum dipakai untuk menulis program Solana. |
| **sBPF** | sBPF | Format bytecode program Solana, turunan dari eBPF. |
| **Seeds** | benih (seed) | Data masukan untuk menghitung PDA, misalnya teks dan alamat pengguna. |
| **System Program** | System Program | Program bawaan untuk membuat akun dan memindahkan SOL. Alamatnya 11111111111111111111111111111111. |
| **Upgrade authority** | otoritas pembaruan | Akun yang berhak memperbarui kode sebuah program. |

## Token

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Airdrop (token)** | airdrop token | Pembagian token gratis oleh sebuah proyek. Waspada penipuan yang meminta seed phrase atau tanda tangan. |
| **Associated Token Account (ATA)** | akun token terkait | Akun token "resmi" untuk pasangan wallet dan mint tertentu. Alamatnya bisa dihitung. |
| **Burn** | membakar | Menghancurkan token sehingga pasokannya berkurang. |
| **Compressed NFT (cNFT)** | NFT terkompresi | NFT yang datanya diringkas memakai pohon Merkle agar jauh lebih murah dibuat. |
| **Decimals** | desimal | Jumlah angka di belakang koma sebuah token. SOL punya 9 desimal. |
| **Freeze authority** | otoritas bekukan | Akun yang berhak membekukan akun token milik orang lain. |
| **Fungible** | dapat dipertukarkan | Setiap unitnya setara, seperti uang. Kebalikan dari NFT. |
| **Metadata** | metadata | Informasi tambahan sebuah token, misalnya nama, simbol, dan gambar. |
| **Mint** | mint | Akun yang mendefinisikan sebuah token: jumlah desimal, total pasokan, dan siapa yang boleh mencetak. |
| **Mint (verb)** | mencetak | Membuat token baru dan menambahkannya ke sebuah akun token. |
| **Mint authority** | otoritas cetak | Akun yang berhak mencetak token baru. |
| **NFT (Non-Fungible Token)** | token tak tergantikan | Token unik dengan jumlah 1 yang mewakili satu barang digital. |
| **SPL Token** | token SPL | Standar token di Solana (Solana Program Library). Dipakai untuk stablecoin, token proyek, dan NFT. |
| **Stablecoin** | koin stabil | Token yang nilainya dipatok ke aset lain, misalnya dolar AS (USDC, USDT, USDG). |
| **Supply** | pasokan | Jumlah total token yang sudah dicetak. |
| **Token account** | akun token | Akun yang menyimpan saldo satu jenis token milik seseorang. |
| **Token Program** | Token Program | Program yang mengelola token SPL. Alamatnya TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA. |
| **Token-2022 / Token Extensions** | Token-2022 / ekstensi token | Versi baru Token Program dengan fitur tambahan, misalnya metadata dan biaya transfer. |
| **Transfer hook** | kait transfer | Ekstensi Token-2022 yang menjalankan program tambahan setiap kali token ditransfer. |
| **Wrapped SOL (wSOL)** | SOL terbungkus | SOL yang dibungkus menjadi token SPL agar bisa dipakai seperti token lain. |

## Jaringan dan konsensus

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Agave** | Agave | Perangkat lunak klien validator Solana yang dikembangkan oleh Anza. |
| **Block** | blok | Kumpulan transaksi yang diproses dalam satu slot. |
| **Block height** | tinggi blok | Jumlah blok yang sudah dihasilkan sejak awal jaringan. Tidak sama dengan nomor slot, karena ada slot yang terlewat. |
| **Consensus** | konsensus | Proses validator menyepakati satu versi buku besar yang sama. |
| **Delegation** | delegasi | Menyerahkan bobot stake ke validator pilihan tanpa menyerahkan kepemilikan SOL. |
| **Epoch** | epoch | Periode yang terdiri dari banyak slot. Jadwal leader dan imbalan staking dihitung per epoch. |
| **Feature gate** | gerbang fitur | Saklar di jaringan untuk mengaktifkan perubahan protokol secara serentak. |
| **Firedancer** | Firedancer | Klien validator Solana kedua, dikembangkan oleh Jump Crypto. |
| **Fork** | percabangan | Keadaan ketika ada dua versi rantai blok yang bersaing untuk sementara. |
| **Gossip** | gossip | Protokol node untuk saling bertukar informasi jaringan. |
| **Gulf Stream** | Gulf Stream | Mekanisme Solana yang meneruskan transaksi langsung ke leader berikutnya. |
| **Inflation** | inflasi | Penambahan pasokan SOL baru dari waktu ke waktu sebagai imbalan staking. |
| **Leader** | pemimpin | Validator yang mendapat giliran menghasilkan blok pada slot tertentu. |
| **Leader schedule** | jadwal pemimpin | Daftar giliran validator yang menjadi leader di setiap slot. |
| **Liquid staking** | staking likuid | Staking yang memberimu token pengganti (misalnya mSOL atau jitoSOL) yang tetap bisa dipakai. |
| **Proof of History (PoH)** | bukti sejarah | Jam kriptografis Solana yang membuktikan urutan dan jarak waktu antarperistiwa. |
| **Proof of Stake (PoS)** | bukti kepemilikan | Mekanisme konsensus ketika bobot suara validator sebanding dengan SOL yang di-stake. |
| **SIMD** | SIMD | Solana Improvement Document: proposal resmi untuk mengubah protokol Solana. |
| **Slot** | slot | Jendela waktu singkat ketika seorang leader boleh menghasilkan blok. |
| **Stake** | stake | SOL yang dikunci dan didelegasikan ke validator untuk mengamankan jaringan. |
| **Stake account** | akun stake | Akun yang menyimpan SOL yang sedang di-stake. |
| **Staking** | staking | Mendelegasikan SOL ke validator untuk mendapat imbalan. |
| **Tower BFT** | Tower BFT | Algoritma konsensus Solana berbasis PoH untuk mencapai kesepakatan antarvalidator. |
| **TPS (transactions per second)** | transaksi per detik | Ukuran berapa banyak transaksi yang diproses jaringan setiap detik. |
| **Turbine** | Turbine | Protokol Solana untuk menyebarkan data blok ke validator secara efisien. |

## RPC dan alat developer

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **bigint** | bigint | Tipe bilangan bulat JavaScript tanpa batas ukuran, ditulis dengan akhiran n (misalnya 5000n). Dipakai untuk lamport. |
| **Blinks / Actions** | Blinks / Actions | Tautan yang bisa memicu transaksi Solana langsung dari situs atau media sosial. |
| **Codec** | codec | Fungsi untuk mengubah data menjadi byte (encode) dan sebaliknya (decode). |
| **Devnet SOL** | SOL devnet | SOL untuk pengujian di devnet. Gratis dan tidak bernilai uang. |
| **Encoder / Decoder** | pengode / pembaca kode | Bagian codec yang menulis byte (encoder) dan yang membaca byte (decoder). |
| **Explorer** | penjelajah blok | Situs untuk melihat akun dan transaksi, misalnya explorer.solana.com atau Solscan. |
| **getAccountInfo** | getAccountInfo | Metode RPC untuk membaca isi lengkap sebuah akun. |
| **getBalance** | getBalance | Metode RPC untuk membaca saldo sebuah akun dalam lamport. |
| **getLatestBlockhash** | getLatestBlockhash | Metode RPC untuk mengambil blockhash terbaru dan tinggi blok valid terakhirnya. |
| **getTransaction** | getTransaction | Metode RPC untuk membaca detail transaksi berdasarkan tanda tangannya. |
| **Indexer** | pengindeks | Layanan yang mengumpulkan dan merapikan data blockchain agar mudah dicari. |
| **JSON-RPC** | JSON-RPC | Format permintaan RPC berbentuk JSON yang dipakai Solana. |
| **LiteSVM** | LiteSVM | Mesin Solana ringan untuk menguji program dengan cepat tanpa validator penuh. |
| **Node.js** | Node.js | Lingkungan untuk menjalankan JavaScript/TypeScript di luar browser. |
| **npm** | npm | Pengelola paket Node.js untuk memasang pustaka seperti @solana/kit. |
| **Rate limit** | batas permintaan | Batas jumlah permintaan ke RPC dalam rentang waktu tertentu. Jika terlampaui, RPC membalas error 429. |
| **RPC (Remote Procedure Call)** | RPC | Cara aplikasi meminta data atau mengirim transaksi ke node Solana lewat internet. |
| **RPC endpoint** | alamat RPC | URL node RPC, misalnya https://api.devnet.solana.com. |
| **RPC provider** | penyedia RPC | Perusahaan yang menyediakan node RPC dengan batas akses lebih longgar, biasanya berbayar. |
| **SDK** | kit pengembangan | Kumpulan pustaka dan alat untuk membangun aplikasi. |
| **sendTransaction** | sendTransaction | Metode RPC untuk mengirim transaksi yang sudah ditandatangani. |
| **Solana CLI** | Solana CLI | Alat baris perintah resmi untuk mengelola keypair, klaster, dan program. |
| **Solana Kit (@solana/kit)** | Solana Kit | Pustaka JavaScript/TypeScript modern dari Anza untuk berinteraksi dengan Solana. Penerus web3.js 1.x. |
| **Solana Pay** | Solana Pay | Standar pembayaran memakai tautan atau kode QR untuk transfer SOL dan token. |
| **solana-test-validator** | validator uji lokal | Perintah untuk menjalankan validator Solana di komputermu sendiri. |
| **Subscription** | langganan | Meminta RPC memberi kabar otomatis saat sesuatu berubah, misalnya saat transaksi terkonfirmasi. |
| **SVM (Solana Virtual Machine)** | mesin virtual Solana | Lingkungan eksekusi tempat program Solana dijalankan. |
| **TypeScript** | TypeScript | JavaScript dengan tipe data, sehingga banyak kesalahan ketahuan sebelum kode dijalankan. |
| **web3.js** | web3.js | Pustaka JavaScript Solana versi lama yang masih banyak dipakai di proyek lama. |
| **WebSocket** | WebSocket | Koneksi dua arah yang tetap terbuka, dipakai untuk berlangganan pembaruan dari RPC. |

## DeFi dan ekosistem

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Aggregator** | agregator | Layanan yang mencari rute tukar terbaik di banyak DEX, misalnya Jupiter. |
| **AMM (Automated Market Maker)** | pembuat pasar otomatis | Jenis DEX yang menentukan harga dengan rumus berdasarkan isi liquidity pool. |
| **APY / APR** | APY / APR | Persentase imbal hasil tahunan, dengan bunga majemuk (APY) atau tanpa bunga majemuk (APR). |
| **Bounty** | bounty / hadiah tugas | Hadiah untuk menyelesaikan tugas tertentu, misalnya menulis kode atau konten. |
| **Bridge** | jembatan | Layanan untuk memindahkan aset antar-blockchain. Sering menjadi sasaran peretasan, jadi gunakan dengan hati-hati. |
| **Collateral** | jaminan | Aset yang dikunci sebagai jaminan saat meminjam. |
| **DAO (Decentralized Autonomous Organization)** | organisasi otonom terdesentralisasi | Organisasi yang keputusannya diambil lewat pemungutan suara di blockchain. |
| **DeFi (Decentralized Finance)** | keuangan terdesentralisasi | Layanan keuangan seperti tukar, pinjam, dan tabung yang berjalan lewat program di blockchain. |
| **DEX (Decentralized Exchange)** | bursa terdesentralisasi | Tempat menukar token tanpa perantara terpusat. |
| **Governance** | tata kelola | Cara komunitas mengambil keputusan atas sebuah protokol, misalnya lewat voting token. |
| **Grant** | hibah | Dana yang diberikan untuk membangun proyek yang bermanfaat, biasanya dibayar per milestone. |
| **Hackathon** | hackathon | Kompetisi membangun proyek dalam waktu terbatas, sering berhadiah. |
| **Jito tip** | tip Jito | Pembayaran tambahan ke validator yang menjalankan klien Jito agar transaksi didahulukan. |
| **Lending protocol** | protokol pinjaman | Program tempat pengguna bisa meminjamkan atau meminjam aset dengan jaminan. |
| **Liquidation** | likuidasi | Penjualan paksa jaminan ketika nilainya tidak lagi cukup menutupi pinjaman. |
| **Liquidity** | likuiditas | Seberapa mudah sebuah aset dibeli atau dijual tanpa banyak menggeser harganya. |
| **Liquidity pool** | kolam likuiditas | Kumpulan token yang disetor pengguna agar orang lain bisa bertukar token. |
| **Market cap** | kapitalisasi pasar | Harga token dikali jumlah token yang beredar. |
| **MEV (Maximal Extractable Value)** | nilai maksimal yang dapat diekstrak | Keuntungan yang didapat dengan mengatur urutan transaksi dalam blok. |
| **Oracle** | oracle | Layanan yang membawa data dari luar (misalnya harga) ke blockchain, seperti Pyth atau Switchboard. |
| **Slippage** | selip harga | Selisih antara harga yang diharapkan dan harga yang benar-benar didapat saat bertukar. |
| **Superteam** | Superteam | Komunitas builder Solana di berbagai negara, termasuk Superteam Indonesia. |
| **Swap** | tukar | Menukar satu token dengan token lain. |
| **TVL (Total Value Locked)** | total nilai terkunci | Total nilai aset yang disimpan di sebuah protokol DeFi. |
| **Yield** | imbal hasil | Keuntungan yang didapat dari menyetor atau meminjamkan aset. |

## Keamanan

| Istilah (Inggris) | Bahasa Indonesia | Penjelasan |
|---|---|---|
| **Approval / Delegate** | izin / delegasi token | Izin bagi pihak lain untuk memindahkan tokenmu. Cabut izin yang tidak lagi diperlukan. |
| **Audit** | audit | Pemeriksaan kode program oleh ahli keamanan untuk mencari celah sebelum dipakai publik. |
| **Bug bounty** | program hadiah celah | Hadiah dari sebuah proyek bagi siapa pun yang menemukan dan melaporkan celah keamanan. |
| **Drainer** | penguras wallet | Kode jahat yang menguras isi wallet setelah korban menandatangani transaksi tertentu. |
| **Exploit** | eksploitasi | Serangan yang memanfaatkan celah keamanan pada kode atau sistem. |
| **Owner check** | pemeriksaan pemilik | Pemeriksaan di program bahwa sebuah akun benar dimiliki program yang diharapkan. |
| **Phishing** | phishing | Penipuan yang meniru situs atau orang tepercaya untuk mencuri kunci atau membuat korban menandatangani transaksi jahat. |
| **Rug pull** | rug pull | Penipuan ketika pembuat proyek tiba-tiba menarik semua dana dan menghilang. |
| **Scam token** | token penipuan | Token yang dikirim tanpa diminta untuk memancing korban membuka situs jahat. |
| **Signer check** | pemeriksaan penanda tangan | Pemeriksaan di program bahwa akun tertentu benar-benar menandatangani transaksi. |
| **Social engineering** | rekayasa sosial | Teknik menipu orang (bukan sistem) agar menyerahkan informasi rahasia. |
| **Transaction preview** | pratinjau transaksi | Tampilan wallet yang menunjukkan perkiraan hasil transaksi sebelum kamu menandatanganinya. |
