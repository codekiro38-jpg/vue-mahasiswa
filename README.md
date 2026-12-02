# vue-mahasiswa

Project Vue 3 hasil akhir **Materi 11** (Pemrograman Web Lanjut, Teknik Informatika, Universitas Mataram, 2026):
component, props dan emit, list dan kondisi, data binding dan form, serta routing (`vue-router`).

Data **masih tiruan** (`src/data`) dan belum tersambung ke API. Project ini dipakai sebagai contoh
frontend statis pada **Materi 14 (build produksi dan rilis)**. Versi yang sudah tersambung ke API ada di
[`vue-mahasiswa-api`](https://github.com/pahrulirfan/vue-mahasiswa-api).

Materi lengkap: <https://pahrulirfan.github.io/pwl/>

## Download dan Install

**Yang perlu disiapkan**

| Kebutuhan | Keterangan |
|---|---|
| Node.js 22.12 atau lebih baru | Syarat Vite 8 (atau Node 20.19+). Materi memakai Node 24. Cek dengan `node -v`. |
| Git | Hanya bila memilih cara A. |

**Cara A: `git clone`.**

```bash
git clone https://github.com/pahrulirfan/vue-mahasiswa.git
cd vue-mahasiswa
```

**Cara B: ZIP.** Buka <https://github.com/pahrulirfan/vue-mahasiswa>, klik **Code → Download ZIP**,
ekstrak, lalu buka terminal di folder hasil ekstrak (`vue-mahasiswa-main`).

**Install dependency:**

```bash
npm install
```

Untuk mengikuti Materi 14, pakai `npm ci` supaya versi paketnya persis sama dengan `package-lock.json`.
Kalau ingin menyimpan perubahan sendiri di GitHub, klik **Fork** dulu di halaman repository, lalu clone hasil fork itu.

## Menjalankan

```bash
npm run dev
```

Buka <http://localhost:5173>.

## Build dan coba hasilnya

```bash
npm run build      # hasil di folder dist/ (tidak ikut Git)
npm run preview    # coba hasil build di http://localhost:4173
```

## Halaman

| Alamat | Isi |
|---|---|
| `/` | Daftar mahasiswa (filter semester, hapus) |
| `/mahasiswa/:id` | Detail satu mahasiswa |
| `/matakuliah` | Daftar matakuliah dan form tambah |
| `/tentang` | Info kurikulum |
| lainnya | Halaman 404 |
