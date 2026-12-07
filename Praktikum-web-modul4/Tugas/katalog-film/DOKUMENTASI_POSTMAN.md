# Panduan Pengujian Endpoint API di Postman (CineKu - Katalog Film)

Pastikan server Next.js berjalan (`npm run dev` pada `http://localhost:3000`) sebelum menjalankan pengujian berikut di Postman.

## Skenario Uji Lengkap (Sukses & Error)

| No | Skenario Uji | Metode & URL Endpoint | Body JSON / Params | Status & Hasil Diharapkan |
|----|--------------|-----------------------|--------------------|---------------------------|
| 1 | Ambil semua film | `GET http://localhost:3000/api/film` | Kosong (none) | **200 OK**, tampil 4 film awal dalam JSON |
| 2 | Cari film (query) | `GET http://localhost:3000/api/film?cari=nolan` | Params: `cari = nolan` | **200 OK**, tampil film *Interstellar* |
| 3 | Filter genre | `GET http://localhost:3000/api/film?genre=Animasi` | Params: `genre = Animasi` | **200 OK**, tampil film *Spirited Away* |
| 4 | Tambah film baru | `POST http://localhost:3000/api/film` | `{"judul":"Inception","sutradara":"Christopher Nolan","genre":"Sci-Fi","tahun":2010,"rating":8.8}` | **201 Created**, film baru tersimpan dengan `id: 5` |
| 5 | Validasi input salah/kosong | `POST http://localhost:3000/api/film` | `{"judul":"","tahun":0}` | **400 Bad Request**, ditolak dengan pesan validasi |
| 6 | Ambil detail film (ID ada) | `GET http://localhost:3000/api/film/1` | Kosong (none) | **200 OK**, tampil detail film ID 1 |
| 7 | Ubah status & rating film | `PATCH http://localhost:3000/api/film/3` | `{"sudahDitonton":true,"rating":9.0}` | **200 OK**, status dan rating ID 3 diperbarui |
| 8 | Validasi PATCH rating invalid | `PATCH http://localhost:3000/api/film/3` | `{"rating":15}` | **400 Bad Request**, ditolak dengan pesan validasi |
| 9 | Hapus film | `DELETE http://localhost:3000/api/film/4` | Kosong (none) | **200 OK**, film ID 4 berhasil dihapus |
| 10 | Cek ID fiktif (404) | `DELETE http://localhost:3000/api/film/999` | Kosong (none) | **404 Not Found**, pesan film tidak ditemukan |
