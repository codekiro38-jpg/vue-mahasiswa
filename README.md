# vue-mahasiswa

Project Vue 3 hasil akhir **Materi 11** (Pemrograman Web Lanjut, Teknik Informatika, Universitas Mataram, 2026):
component, props dan emit, list dan kondisi, data binding dan form, serta routing (`vue-router`).

Data **masih tiruan** (`src/data`) dan belum tersambung ke API. Project ini dipakai sebagai contoh
frontend statis pada **Materi 14 (build produksi dan rilis)**. Versi yang sudah tersambung ke API ada di
[`vue-mahasiswa-api`](https://github.com/pahrulirfan/vue-mahasiswa-api).

Materi lengkap: <https://pahrulirfan.github.io/pwl/>

## Menjalankan

```bash
npm install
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
