# Petualangan Ke Bawah Tanah Bumi

Game edukatif interaktif untuk anak usia 6-10 tahun tentang 4 lapisan bumi (Kerak, Mantel, Inti Luar, Inti Dalam), dibintangi karakter Molie si tikus tanah.

## Fitur
- Halaman nama wajib: tombol Mulai aktif setelah nama diisi minimal dua huruf
- Petunjuk penggunaan otomatis pada sesi pertama
- Poster teori interaktif (4 hotspot) sebelum bermain
- Peta 3 aktivitas dengan lock/unlock
- Level 1 drag and drop: seret nama lapisan ke petunjuk yang tepat
- Level 2 mengurutkan: susun lapisan dari luar ke dalam
- Level 3 mengelompokkan: pisahkan bahan batuan dan logam
- Umpan balik visual dan suara pada setiap langkah, ditambah nyawa, kombo, poin, dan kartu fakta
- Bintang, poin, dan lencana
- Profil dan pengaturan (suara/musik/narasi)
- Ekspor nilai aktivitas ke CSV
- Progres tersimpan di localStorage

## Alur Bermain
1. Isi nama (wajib) dan kelas (opsional).
2. Baca petunjuk penggunaan.
3. Ketuk empat titik pada poster materi.
4. Kerjakan tiga aktivitas berurutan: drag and drop, mengurutkan, mengelompokkan.
5. Lihat reward, lalu kembali ke peta atau lanjut ke aktivitas berikutnya.

## Cara Menjalankan
Game: buka `index.html` di browser modern (Chrome/Safari/Firefox). Tidak perlu build.

Kelas digital (LMS): buka `lms/index.html`, atau kunjungi `https://findi26.github.io/petualangan-bumi/lms/`.

## Kelas Digital (LMS)

LMS berisi login siswa dan guru, beranda dengan tujuan pembelajaran dan petunjuk belajar, materi (ebook, video, game), aktivitas dan connect (video animasi, game, scrapbook), diskusi, serta evaluasi pilihan ganda dan uraian.

Nilai Diskusi, Kuis, Project, dan Evaluasi dikirim ke Apps Script yang sama dengan kode aktivitas `lms-diskusi`, `lms-kuis`, `lms-project`, dan `lms-evaluasi`. Guru dapat membuka rekap nilai, mengisi nilai diskusi dan project, mengekspor CSV, serta memuat CSV dari Spreadsheet.

Konfigurasi akun, kode kelas, tautan materi, dan bobot nilai ada di `lms/config.js`. Dokumentasi lengkap ada di `lms/README.md`.

## Koneksi Nilai ke Spreadsheet

Nilai aktivitas dikirim otomatis ke Google Spreadsheet melalui Google Apps Script setiap kali siswa menyelesaikan aktivitas. Data yang dikirim: `id`, `waktu`, `nama`, `kelas`, `level`, `levelNama`, `aktivitas`, `bintang`, `salah`, `nyawa`, `kombo`, `skor`, dan `benar`.

- Endpoint penerima: `https://script.google.com/macros/s/AKfycbxCqm6Yl_5enBE5AZdyG7acGEhQTJCuqlxPm7d8D5yYJCcvh5OLvwEeTIb2_sTIR--2/exec`
- Setiap nilai memiliki `id` unik sehingga pengiriman ulang tidak membuat baris ganda.
- Jika koneksi terputus, nilai disimpan di antrean `localStorage` dan dikirim ulang saat halaman dibuka kembali atau saat tombol **Kirim ke Spreadsheet** ditekan di halaman Pengaturan.
- Tombol **Ekspor Nilai CSV** tetap tersedia sebagai cadangan.

Untuk mengganti tujuan spreadsheet, ubah konstanta `SCORE_ENDPOINT` di `index.html`.

## Lisensi
Hak cipta pemilik proyek.