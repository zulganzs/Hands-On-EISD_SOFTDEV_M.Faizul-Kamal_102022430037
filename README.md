### Soal 1: Prioritas Perbaikan Website Pendaftaran Study Group

EISD Lab baru saja merilis website pendaftaran Study Group untuk batch terbaru. Karena ingin cepat dipakai, versi awalnya dibuat sederhana: peserta tinggal isi Nama, Email, Pilihan Kelas, lalu klik Daftar.

Di hari pertama pendaftaran, panitia menemukan beberapa kejadian :
 - Ada peserta yang panik karena halaman sempat loading lama, lalu menekan tombol Daftar berkali-kali yang mengakibatkan data masuk lebih dari sekali.
 - Ada yang mengisi asal: nama “.”, email “aaa”, atau bahkan mengosongkan form mengakibatkan data berantakan.
 - Di akhir hari, beberapa kelas yang kuotanya 25 orang ternyata terisi 30+ karena sistem tetap menerima pendaftaran.
 - Saat panitia mau rekap, muncul pertanyaan: “Kalau data dobel dan data tidak valid begini, mana yang dianggap resmi?”

Anggap kamu menjadi orang yang diminta membantu memikirkan perbaikan versi berikutnya, tapi waktu sangat terbatas dan panitia minta kamu menentukan prioritas. Jika kamu hanya boleh memperbaiki satu hal pada website tersebut, apa yang akan kamu perbaiki terlebih dahulu dan mengapa?

### Jawaban:

- Yang akan saya perbaiki terlebih dahulu adalah VALIDASI INPUT DATA (Frontend & Backend)

---

### Alasan:

#### 1. Root Cause dari Masalah Lain
Invalid data menjadi penyebab utama dari masalah-masalah lain:
- Data kosong/invalid membuat user bingung dan melakukan resubmit berulang
- Resubmit ini yang menyebabkan masalah duplicate entries
- Dengan validasi yang baik, user akan langsung tahu jika input salah, mengurangi kepanikan

#### 2. Mencegah Data yang Tidak Sesuai di Database
- Lebih baik mencegah data sampah masuk daripada membersihkannya nanti
- Data invalid akan membingungkan proses rekapitulasi
- Membersihkan data duplikat dan invalid jauh lebih sulit daripada mencegahnya

#### 3. Implementasi Relatif Cepat
- Validasi dapat diterapkan di frontend (UX) untuk feedback langsung
- Validasi di backend untuk security
- Bisa diimplementasikan dengan:
  - Required field validation
  - Email format validation
  - Input sanitization
  - Real-time error feedback

#### 4. Memberikan User Experience yang Lebih Baik
- Peserta langsung tahu jika input salah
- Mengurangi kebingungan dan kepanikan
- Meningkatkan kepercayaan terhadap sistem

#### 5. Foundation untuk Perbaikan Lain
- Setelah data valid, perbaikan lain (rate limiting, quota system) akan lebih mudah
- Data yang bersih memudahkan analisis dan improvement selanjutnya

---

### Prioritas Perbaikan Selanjutnya:

1. Rate Limiting: Mencegah klik tombol berulang
2. Quota Checking: Sistem cek kuota real-time
3. Deduplication Logic: Handle data duplikat yang sudah ada