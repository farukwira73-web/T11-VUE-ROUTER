# Tugas 11 - Front End Dasar (Vue)

## Identitas
- Nama : Muhammad Faruk Wira Prabuana Jamaludin
- NIM  : F1D02310147
- Tema data : Destinasi Wisata Lombok

## Cara Menjalankan
```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil di folder dist (tidak di-commit)
```

## Halaman dan Rute
| Rute | Halaman | Isi |
|------|---------|-----|
| `/` | Beranda | Sambutan singkat dan tautan ke daftar |
| `/destinasi` | Daftar | 7 destinasi ditampilkan dengan `v-for` + `:key`, tiap kartu punya tautan ke detail |
| `/destinasi/:id` | Detail | Semua field satu destinasi; bila id tidak ada tampil pesan "tidak ditemukan" dan tautan kembali |
| `/tentang` | Tentang | Nama, NIM, dan jumlah data (dihitung dari `destinasiAwal.length`) |
| `/:pathMatch(.*)*` | 404 | Halaman tidak ditemukan |

## Pengujian
> Ganti nama file sesuai screenshot kamu. Semua screenshot harus menampilkan nama/NIM.

- `screenshot/beranda.png` - halaman Beranda, tautan "Beranda" aktif.
- `screenshot/daftar.png` - halaman Daftar berisi 7 kartu.
- `screenshot/detail.png` - detail destinasi yang diklik dari daftar.
- `screenshot/detail-999.png` - `/destinasi/999` menampilkan pesan tidak ditemukan dan tautan kembali.
- `screenshot/tentang.png` - halaman Tentang berisi nama, NIM, jumlah data.
- `screenshot/404.png` - `/asal-asalan` menampilkan halaman 404.
- `screenshot/build.png` - `npm run build` berhasil.

## Deklarasi Penggunaan AI
> Sesuaikan dengan kenyataan. Yang dinilai kejujuran.

| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|--------|---------|-------------------|------------------------------|
| Kerangka project, router, view | Claude | Membuat struktur project Vue + Vue Router sesuai instruksi tugas | Menjalankan `npm run dev` dan menguji tiga skenario pengujian |
| data/destinasi.js | Claude | Membuat 7 data contoh destinasi | Memeriksa nama dan lokasi satu per satu |
| DetailView.vue | Claude | Membuat halaman detail dengan `useRoute()` dan pesan tidak ditemukan | Membuka `/destinasi/1` dan `/destinasi/999` |
| README | Claude | Draf jawaban kesimpulan | Saya baca ulang dan sesuaikan |

Contoh prompt: "Buatkan project Vue 3 + Vue Router dengan 4 halaman (beranda, daftar, detail :id, tentang) dan halaman 404 untuk tema destinasi wisata, dengan v-for + :key dan menu tautan aktif."

Pernyataan: Saya menggunakan AI pada bagian yang tertulis di tabel. Bagian lain (menjalankan, menguji, screenshot) saya kerjakan sendiri.

## Kesimpulan & Kendala

1. **Beda RouterLink dengan `<a href>` biasa:** `<a href>` membuat browser memuat ulang seluruh halaman dari server, sehingga state aplikasi hilang. `RouterLink` mencegah muat ulang: Vue Router hanya mengganti komponen yang ditampilkan di `RouterView` dan memperbarui URL lewat History API. `RouterLink` juga otomatis memberi class aktif pada tautan halaman yang sedang dibuka.
2. **Kenapa `route.params.id` diubah menjadi angka:** nilai dari URL selalu bertipe teks (`"3"`), sedangkan `id` di data berupa angka (`3`). Perbandingan ketat `===` antara `"3"` dan `3` hasilnya `false`, sehingga data tidak akan ditemukan. Karena itu dipakai `Number(route.params.id)` sebelum `find`.

**Kendala dan solusi:** [ISI KENDALA KAMU SENDIRI]
