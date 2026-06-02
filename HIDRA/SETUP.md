# Panduan DuniaBabi — Cara Menambah Ras/Jenis Babi Baru

Dokumen ini menjelaskan cara menjalankan situs dan, yang paling penting, **cara menambah jenis babi baru** (data + gambar + deskripsi). Tidak perlu paham coding mendalam — cukup ikuti langkahnya.

---

## 1. Struktur Proyek

```
HIDRA/
├── index.html      # Halaman utama (struktur & teks)
├── styles.css      # Tampilan/desain
├── script.js       # Logika: pencarian, filter, kartu, modal detail
├── data.js         # ⭐ DI SINI semua data babi disimpan (yang kamu edit)
├── images/         # ⭐ Semua foto babi disimpan di sini
└── SETUP.md        # Panduan ini
```

Untuk menambah babi, kamu hanya menyentuh **dua tempat**:
1. Folder `images/` → taruh file foto.
2. File `data.js` → tambah satu blok data.

---

## 2. Menjalankan Situs di Komputer

Cukup buka file `index.html` lewat browser (klik dua kali).

Tapi karena gambar dimuat sebagai file lokal, lebih aman dijalankan lewat server kecil supaya semuanya tampil benar. Buka Terminal di folder `HIDRA` lalu jalankan salah satu:

```bash
python3 -m http.server 8000
```

Lalu buka browser ke: `http://localhost:8000`

Untuk berhenti: tekan `Ctrl + C` di Terminal.

---

## 3. Menambah Satu Jenis Babi — Langkah demi Langkah

### Langkah A — Siapkan Gambarnya

Punya 2 pilihan:

**Pilihan 1: Cari foto berlisensi terbuka (disarankan)**
Cari di [Wikimedia Commons](https://commons.wikimedia.org). Pakai foto yang lisensinya bebas dipakai (CC BY, CC BY-SA, CC0, atau Domain Publik).

**Pilihan 2: Pakai foto sendiri**
Kalau foto milikmu sendiri, kamu bebas memakainya. Tulis dirimu sebagai `author`.

> ⚠️ **Jangan asal comot foto dari Google Images.** Banyak yang berhak cipta. Pakai sumber berlisensi terbuka, dan **selalu** cantumkan sumber + lisensi (situs ini memang menampilkan kredit di bawah tiap foto).

### Langkah B — Simpan Gambar ke Folder `images/`

- Beri nama file sederhana: huruf kecil, pakai tanda hubung, tanpa spasi.
  - ✅ Bagus: `landrace.jpg`, `babi-hitam-bali.jpg`
  - ❌ Hindari: `Babi Hitam (2).JPG`, `foto babi.jpg`
- Format: `.jpg` atau `.png`.
- Ukuran ideal: lebar sekitar **800–1200 px**. Foto terlalu kecil akan pecah; terlalu besar bikin situs lambat.

Taruh file di dalam folder `images/`. Misalnya: `images/landrace.jpg`.

### Langkah C — Tambah Data di `data.js`

Buka `data.js`. Kamu akan lihat daftar besar diawali `const PIGS = [` dan diakhiri `];`.
Setiap babi adalah satu blok di antara tanda `{ ... }`, dipisah koma.

**Tambahkan blok baru sebelum tanda `];` paling bawah.** Salin template ini dan isi:

```javascript
  {
    id: "landrace",
    name: "Landrace",
    sci: "Sus scrofa domesticus",
    category: "ternak",
    origin: "Denmark",
    size: "Babi besar",
    status: "Ras ternak umum",
    img: "images/landrace.jpg",
    short: "Ringkasan satu kalimat yang muncul di kartu.",
    desc: "Deskripsi lengkap (2-4 kalimat) yang muncul saat kartu diklik.",
    credit: {
      author: "Nama Fotografer",
      source: "https://commons.wikimedia.org/wiki/File:Contoh.jpg",
      license: "CC BY-SA 4.0"
    }
  }
```

> 💡 **PENTING soal koma:** Setiap blok `{ ... }` dipisah dengan koma `,`.
> Kalau blok baru kamu **bukan** yang terakhir, beri koma setelah `}` penutupnya.
> Lihat contoh lengkap di bagian 5.

### Langkah D — Cek Hasilnya

Refresh halaman di browser. Babi baru langsung muncul di koleksi, bisa dicari dan difilter. Klik kartunya untuk melihat deskripsi lengkap + sumber foto.

---

## 4. Penjelasan Tiap Kolom (Field)

| Field | Wajib? | Penjelasan | Contoh |
|---|---|---|---|
| `id` | ✅ | Kode unik, huruf kecil & tanda hubung. **Tidak boleh sama** dengan babi lain. | `"landrace"` |
| `name` | ✅ | Nama yang ditampilkan. | `"Landrace"` |
| `sci` | ✅ | Nama ilmiah (ditampilkan miring). | `"Sus scrofa domesticus"` |
| `category` | ✅ | Salah satu dari **3 pilihan**: `"liar"`, `"ternak"`, atau `"peliharaan"`. | `"ternak"` |
| `origin` | ✅ | Daerah/negara asal. | `"Denmark"` |
| `size` | ✅ | Ukuran/berat singkat. | `"Babi besar"` atau `"250–350 kg"` |
| `status` | ✅ | Status (konservasi atau jenis ras). | `"Ras ternak umum"` |
| `img` | ✅ | Path foto. **Harus** diawali `images/`. | `"images/landrace.jpg"` |
| `short` | ✅ | Ringkasan 1 kalimat (tampil di kartu). | `"Babi putih panjang..."` |
| `desc` | ✅ | Deskripsi lengkap (tampil di pop-up detail). | `"Landrace adalah..."` |
| `credit.author` | ✅ | Nama fotografer / sumber. | `"David Merrett"` |
| `credit.source` | ✅ | URL halaman foto. | `"https://commons.wikimedia.org/..."` |
| `credit.license` | ✅ | Lisensi foto. | `"CC BY 2.0"` |

### Pilihan `category` (penting!)
- `"liar"` → spesies babi liar (badge hijau). Contoh: Babi Hutan, Warthog, Babirusa.
- `"ternak"` → ras babi peternakan (badge oranye). Contoh: Duroc, Landrace, Berkshire.
- `"peliharaan"` → ras babi peliharaan/mini (badge ungu). Contoh: Kunekune, Minipig.

Kalau kamu mengetik kata lain (mis. `"hewan"`), babi tetap muncul di "Semua" tapi **tidak punya tombol filter** dan badge-nya tidak berwarna. Pakai salah satu dari 3 nilai di atas.

---

## 5. Contoh Nyata: Menambah "Landrace"

Misalkan di akhir `data.js` saat ini seperti ini (entri terakhir adalah "Babi Tibet"):

```javascript
  {
    id: "tibetan",
    name: "Babi Tibet",
    // ... field lainnya ...
    credit: { author: "Popolon", source: "https://...", license: "CC BY-SA 3.0" }
  }
];
```

Untuk menambah Landrace **setelah** Babi Tibet:

1. Tambahkan koma `,` setelah `}` milik Babi Tibet.
2. Sisipkan blok Landrace baru sebelum `];`.

Hasilnya:

```javascript
  {
    id: "tibetan",
    name: "Babi Tibet",
    // ... field lainnya ...
    credit: { author: "Popolon", source: "https://...", license: "CC BY-SA 3.0" }
  },                                          ← tambahkan koma ini
  {                                           ← blok baru mulai di sini
    id: "landrace",
    name: "Landrace",
    sci: "Sus scrofa domesticus",
    category: "ternak",
    origin: "Denmark",
    size: "Babi besar, 250–350 kg",
    status: "Ras ternak umum",
    img: "images/landrace.jpg",
    short: "Babi putih bertubuh panjang, banyak dipakai dalam persilangan komersial.",
    desc: "Landrace adalah kelompok ras babi putih bertubuh panjang dengan telinga terkulai, berasal dari Denmark dan menyebar ke banyak negara. Dikenal sebagai induk yang produktif dan banyak digunakan sebagai dasar persilangan babi pedaging komersial.",
    credit: {
      author: "Nama Fotografer",
      source: "https://commons.wikimedia.org/wiki/File:Landrace_example.jpg",
      license: "CC BY-SA 4.0"
    }
  }
];
```

Selesai. Refresh browser → Landrace muncul.

---

## 6. Cara Mengambil Foto + Lisensi dari Wikimedia (Manual)

1. Buka [commons.wikimedia.org](https://commons.wikimedia.org), cari nama ras babi (mis. "Landrace pig").
2. Klik foto yang kamu suka.
3. Untuk **menyimpan gambar**: klik kanan gambar → "Simpan gambar sebagai" → simpan ke folder `images/` dengan nama sederhana.
4. Untuk **kredit**, di halaman foto cari bagian:
   - **Author / Penulis** → isi ke `credit.author`.
   - **Licensing / Lisensi** (mis. "CC BY-SA 4.0") → isi ke `credit.license`.
   - **URL halaman** (alamat di address bar yang diawali `https://commons.wikimedia.org/wiki/File:...`) → isi ke `credit.source`.

### (Opsional) Cara cepat lewat Terminal
Untuk mengunduh langsung dari Wikimedia dengan nama rapi:

```bash
curl -L "https://commons.wikimedia.org/wiki/Special:FilePath/NAMA_FILE_DI_WIKIMEDIA.jpg?width=1000" -o images/landrace.jpg
```

Ganti `NAMA_FILE_DI_WIKIMEDIA.jpg` dengan nama berkas asli di Wikimedia (spasi diganti `_`).
Jika muncul error rate-limit (kode 429), tunggu beberapa detik lalu ulangi.

---

## 7. Menambah KATEGORI Baru (Lanjutan / Opsional)

Kalau suatu saat mau kategori baru selain liar/ternak/peliharaan (misal `"langka"`), perlu 3 penyesuaian kecil:

1. **`index.html`** — tambah tombol filter (cari bagian `<div class="filters"`):
   ```html
   <button class="filter-btn" data-filter="langka">Babi Langka</button>
   ```
2. **`script.js`** — tambah label kategori (cari `const categoryLabel`):
   ```javascript
   const categoryLabel = { liar: "Spesies Liar", ternak: "Ras Ternak", peliharaan: "Ras Peliharaan", langka: "Babi Langka" };
   ```
3. **`styles.css`** — tambah warna badge (cari `.badge-peliharaan`):
   ```css
   .badge-langka { background: #c0392b; }
   ```

Lalu pakai `category: "langka"` di `data.js`.

---

## 8. Checklist Sebelum Selesai

- [ ] File foto sudah ada di folder `images/` dengan nama sederhana (tanpa spasi).
- [ ] `img:` di `data.js` mengarah ke nama file yang benar (mis. `"images/landrace.jpg"`).
- [ ] `id` unik (tidak sama dengan babi lain).
- [ ] `category` berisi `"liar"`, `"ternak"`, atau `"peliharaan"`.
- [ ] Setiap blok `{ }` dipisah koma; blok terakhir tidak diakhiri koma berlebih sebelum `];`.
- [ ] `credit` lengkap: `author`, `source`, `license`.
- [ ] Sudah refresh browser dan babi baru muncul + bisa diklik.

---

## 9. Masalah Umum & Solusi

| Gejala | Kemungkinan Penyebab | Solusi |
|---|---|---|
| Halaman jadi kosong/blank setelah edit | Salah tanda baca di `data.js` (koma kurang/lebih, kutip belum ditutup) | Periksa blok yang baru diedit. Pastikan tiap `"teks"` ditutup, dan ada koma antar blok. |
| Babi muncul tapi gambar tidak tampil (kotak kosong) | Path/nama file `img` salah | Cek ejaan & huruf besar-kecil harus sama persis dengan nama file di `images/`. |
| Gambar pecah/buram | Resolusi foto terlalu kecil | Ganti foto dengan lebar ≥ 800 px. |
| Tombol filter baru tidak menyaring | Nilai `category` salah ketik | Samakan persis dengan nilai di tombol filter. |
| Foto tidak tampil walau path benar | Buka lewat `file://` langsung | Jalankan via `python3 -m http.server` (lihat bagian 2). |

> **Tips aman:** Sebelum mengedit `data.js`, salin dulu (backup) jadi `data.js.bak`. Kalau ada yang rusak, tinggal kembalikan.

---

## 10. Catatan Etika & Lisensi Foto

- Selalu pakai foto yang **boleh digunakan ulang** (CC BY, CC BY-SA, CC0, Domain Publik, atau milik sendiri).
- **Selalu** isi `credit` dengan benar — ini bukan sekadar formalitas, tapi syarat lisensi CC.
- Jangan menghapus kredit foto dari tampilan situs.

Selamat menambah koleksi! 🐖
