# Kelas Digital Petualangan ke Bawah Tanah Bumi

Halaman LMS untuk siswa dan guru. Game utama tetap berada di `index.html`, sedangkan LMS berada di `lms/` agar tautan game yang sudah dibagikan tidak berubah.

Alamat setelah dipasang di GitHub Pages:

`https://findi26.github.io/petualangan-bumi/lms/`

## Fitur

- Login siswa dengan nama, kelas, dan kode kelas.
- Login guru dengan nama pengguna dan kata sandi.
- Beranda berisi sapaan, tujuan pembelajaran, dan petunjuk belajar.
- Materi berisi ebook flipbook, video, dan game.
- Aktivitas dan Connect berisi video animasi, game interaktif, scrapbook, dan refleksi.
- Diskusi dengan jawaban siswa dan penilaian dari guru.
- Kuis materi dengan penilaian otomatis.
- Evaluasi akhir berisi pilihan ganda dan uraian. Pilihan ganda dinilai otomatis, uraian diperiksa guru.
- Nilai Diskusi, Kuis, Project, dan Evaluasi dengan bobot yang dapat diatur.
- Rekap nilai guru, edit nilai diskusi dan project, ekspor CSV, dan muat CSV dari Spreadsheet.
- Setiap nilai dikirim ke Google Apps Script yang sudah dipakai game.

## Konfigurasi

Semua pengaturan ada di `lms/config.js`.

| Pengaturan | Keterangan |
|---|---|
| `teacher.username` | Nama pengguna guru. Bawaan: `guru` |
| `teacher.password` | Kata sandi guru. Bawaan: `guru123` |
| `studentCode` | Kode kelas untuk siswa. Bawaan: `BUMI2026` |
| `scoreEndpoint` | URL Apps Script penerima nilai. Sudah terisi. |
| `scoreCsvUrl` | Tautan CSV Spreadsheet yang sudah di-publish. Opsional. |
| `spreadsheetUrl` | Tautan Spreadsheet untuk tombol buka spreadsheet. Opsional. |
| `weights` | Bobot nilai. Bawaan: diskusi 20, kuis 25, project 25, evaluasi 30. |
| `links` | Tautan ebook, video, dan game. |

Ganti kata sandi dan kode kelas sebelum dipakai di kelas.

## Kode Aktivitas di Spreadsheet

| Kode | Komponen | Bobot bawaan |
|---|---|---|
| `lms-diskusi` | Skor Diskusi | 20% |
| `lms-kuis` | Skor Kuis | 25% |
| `lms-project` | Skor Project | 25% |
| `lms-evaluasi` | Skor Evaluasi | 30% |

Nilai game tetap memakai kode `drag`, `urut`, dan `kelompok`. Nilai LMS memakai awalan `lms-` agar mudah dibedakan di Spreadsheet.

## Menghubungkan Rekap Nilai

Endpoint Apps Script yang ada hanya menerima nilai, belum bisa membaca kembali isi Spreadsheet. Agar guru bisa memuat rekap dari perangkat siswa lain, lakukan langkah berikut:

1. Buka Google Spreadsheet tempat nilai masuk.
2. Pilih **File**, lalu **Share**, lalu **Publish to web**.
3. Pilih sheet nilai dan format **Comma-separated values (CSV)**.
4. Salin tautan CSV.
5. Tempel tautan tersebut di `scoreCsvUrl` pada `lms/config.js`.
6. Muat ulang halaman LMS, lalu tekan **Muat dari Spreadsheet**.

Kolom Spreadsheet yang dikenali: `Nama Siswa`, `Kelas`, `Aktivitas`, `Skor`, dan `Waktu`. Kolom `Nama Level` bersifat opsional.

## Catatan Login

Login pada versi ini berjalan di sisi halaman, bukan akun server. Kode kelas membatasi siapa yang boleh masuk, tetapi bukan sistem keamanan penuh. Kata sandi guru juga tersimpan di berkas konfigurasi yang dapat dibaca dari browser.

Untuk akun yang lebih ketat, perlu backend Apps Script dengan autentikasi dan token sesi. Struktur data di LMS sudah dipisahkan agar dapat dihubungkan ke backend tersebut nanti.

## Struktur Berkas

| Berkas | Fungsi |
|---|---|
| `lms/index.html` | Kerangka halaman LMS |
| `lms/config.js` | Pengaturan akun, tautan, dan bobot nilai |
| `lms/data.js` | Tujuan pembelajaran, materi, soal kuis, dan soal evaluasi |
| `lms/styles.css` | Tampilan responsif |
| `lms/app.js` | Login, navigasi, kuis, nilai, dan pengiriman ke Spreadsheet |

## Penyimpanan Data

- Sesi login, nilai, dan tugas siswa tersimpan di `localStorage` browser.
- Nilai juga dikirim ke Apps Script melalui `fetch` dengan tipe `text/plain` agar tidak memicu preflight CORS.
- Jika koneksi terputus, nilai masuk antrean `lms_pending_v1` dan dikirim ulang saat halaman dibuka kembali atau koneksi pulih.
