APLIKASI HP FORM SARWA (PWA) - cara memasang lewat GitHub Pages

Isi folder ini: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png

A. Siapkan server (sekali saja, di Apps Script)
   1. Tempel Code.gs terbaru dan file HTML (Web, Unggah, Pengaturan) di proyek Apps Script.
   2. Isi Kode akses di menu Form Sarwa > Atur API key.
   3. Terapkan > Penerapan baru > Aplikasi web. Jalankan sebagai: Saya. Yang memiliki akses: Siapa saja.
   4. Salin URL yang berakhiran /exec.

B. Pasang aplikasi di GitHub Pages
   1. Masuk ke github.com, klik New repository, beri nama mis. form-sarwa, pilih Public, klik Create.
   2. Klik "uploading an existing file", seret SEMUA file di folder ini (bukan zip-nya), lalu Commit changes.
   3. Buka Settings > Pages. Di Build and deployment pilih Deploy from a branch, branch main, folder /(root), Save.
   4. Tunggu 1-2 menit. Alamat aplikasi: https://NAMA-GITHUB-ANDA.github.io/form-sarwa/

C. Pakai di HP
   1. Buka alamat itu di Chrome (Android) atau Safari (iPhone).
   2. Tempel URL /exec di kolom "Alamat server" dan isi Kode akses, tekan Tes sambungan.
   3. Chrome: menu titik tiga > Instal aplikasi / Tambahkan ke layar utama. Safari: Bagikan > Tambah ke Layar Utama.
   4. Ikon "Form Sarwa" muncul di layar HP. Buka, tekan Ambil foto atau Galeri/dokumen, lalu Kirim dan baca.

D. Opsional: membuat file APK
   Alamat GitHub Pages di atas bisa dibungkus menjadi APK lewat layanan seperti PWABuilder (pwabuilder.com).
   Langkah dan syaratnya bisa berubah, dan menginstal APK di luar Play Store perlu mengizinkan sumber tidak dikenal.
   Untuk pemakaian harian, ikon di layar utama dari langkah C sudah berfungsi seperti aplikasi.

Catatan keamanan: halaman ini publik, tetapi data hanya bisa dikirim jika Kode akses benar. Jangan tulis kode akses atau API key di file mana pun di GitHub.
