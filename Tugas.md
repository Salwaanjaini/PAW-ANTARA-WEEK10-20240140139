Laporan Tugas PAW Week 10: Fitur Message History CS Bot AI – Toko Kita
Deskripsi

Pada tugas PAW Week 10 ini dikembangkan fitur penyimpanan riwayat percakapan (Message History) pada halaman Chat with AI aplikasi CS Bot AI – Toko Kita.

Aplikasi menyediakan chatbot Customer Service berbasis Gemini AI yang dapat membantu pengguna mendapatkan informasi mengenai produk toko, seperti harga, stok, ukuran, pembayaran, dan pengiriman.

Fitur Message History digunakan untuk menyimpan percakapan antara pengguna dan AI ke dalam database PostgreSQL apabila pengguna memberikan persetujuan melalui Consent Toggle "Simpan Riwayat Chat".

Selain fungsi chatbot, aplikasi juga menyediakan katalog produk dan halaman/modal untuk melihat kembali riwayat percakapan yang telah tersimpan.

(image.png)
1. Halaman Utama Chat with AI & Katalog Produk

Halaman utama aplikasi CS Bot AI – Toko Kita menyediakan antarmuka chatbot dengan tampilan modern menggunakan tema hijau telur asin.

Pada halaman ini terdapat beberapa komponen utama:

Header CS Bot AI – Toko Kita
Ikon tema 🎀 pita
Panel Simpan Riwayat Chat
Consent Toggle untuk mengaktifkan/menonaktifkan penyimpanan history
Status penyimpanan riwayat
Katalog produk
Informasi harga dan stok produk
Area percakapan antara User dan AI
Rekomendasi pertanyaan
Input pertanyaan
Tombol Kirim
Tombol Riwayat Chat

![alt text](image-1.png)
2. Modal Riwayat Percakapan Tersimpan

Ketika pengguna menekan tombol "Riwayat Chat", sistem menampilkan percakapan yang sebelumnya telah disimpan ke database.

Riwayat berisi:

Pesan dari User
Jawaban dari AI
Waktu percakapan
Data percakapan yang tersimpan berdasarkan session pengguna

Riwayat hanya tersimpan apabila pengguna mengaktifkan Simpan Riwayat Chat.

📑 Kontrak API (API Documentation)
1. Admin Authentication
Method	Endpoint	Auth	Body	Deskripsi
POST	/api/admin/login	Publik	{ "username", "password" }	Login administrator menggunakan session
POST	/api/admin/logout	Session	-	Menghapus session login administrator
2. Product Management
Method	Endpoint	Auth	Body	Deskripsi
GET	/api/products	Publik	-	Menampilkan seluruh katalog produk
POST	/api/products	Admin	{ "name", "description", "price", "stock" }	Menambahkan produk
PUT	/api/products/:id	Admin	{ "name"?, "description"?, "price"?, "stock"? }	Mengubah data produk
DELETE	/api/products/:id	Admin	-	Menghapus produk

Katalog produk digunakan oleh CS Bot AI sebagai sumber informasi mengenai produk yang tersedia di Toko Kita.

3. Chat with AI – CS Bot
Method	Endpoint	Auth	Body	Deskripsi
POST	/api/chat	Publik	{ "message", "saveHistory"?: boolean }	Mengirim pertanyaan pengguna kepada Gemini AI

Endpoint /api/chat digunakan untuk mengirim pertanyaan pengguna ke Gemini AI.

Parameter:

{
  "message": "Berapa harga kaos polos?",
  "saveHistory": true
}

Keterangan:

message → pertanyaan dari pengguna.
saveHistory → menentukan apakah percakapan disimpan.
true → percakapan disimpan ke database.
false → percakapan tidak disimpan.
Contoh Request
{
  "message": "Berapa harga kaos polos dan apakah ada stoknya?",
  "saveHistory": true
}
Contoh Response
{
  "code": 200,
  "success": true,
  "message": "Berhasil dapat balasan",
  "data": {
    "reply": "Kaos Polos Cotton Combed harganya Rp75.000 dan stok tersedia sebanyak 50 pcs.",
    "historySaved": true
  }
}
4. Message History

Fitur Message History merupakan fitur utama yang ditambahkan pada tugas Week 10.

Fitur ini memungkinkan percakapan antara pengguna dan AI disimpan ke dalam database PostgreSQL apabila pengguna memberikan persetujuan.

Endpoint Message History
Method	Endpoint	Auth	Body	Deskripsi
POST	/api/chat/history	Publik	{ "message", "reply"?, "saveHistory": true }	Menyimpan percakapan ke database
GET	/api/chat/history	Publik	-	Mengambil riwayat percakapan
4.1 Create Message History

Endpoint:

POST /api/chat/history

Digunakan untuk menyimpan pesan pengguna dan jawaban AI ke database.

Contoh Request
{
  "message": "Berapa harga kaos polos?",
  "reply": "Kaos Polos Cotton Combed harganya Rp75.000.",
  "saveHistory": true
}

Apabila:

"saveHistory": true

maka data disimpan ke database.

Apabila:

"saveHistory": false

maka data tidak disimpan.

4.2 Read Message History

Endpoint:

GET /api/chat/history

Digunakan untuk mengambil data percakapan yang telah tersimpan.

Contoh Response
{
  "code": 200,
  "success": true,
  "message": "Berhasil mengambil riwayat percakapan",
  "data": [
    {
      "id": 1,
      "sessionId": "default",
      "userMessage": "Berapa harga kaos polos?",
      "botResponse": "Kaos Polos Cotton Combed harganya Rp75.000.",
      "isSaved": true,
      "createdAt": "2026-08-20T13:45:00.000Z",
      "updatedAt": "2026-08-20T13:45:00.000Z"
    }
  ]
}
🗄️ 5. Model Message History

Untuk mendukung fitur penyimpanan percakapan, ditambahkan model:

models/
└── chatHistory.model.js

Model tersebut digunakan untuk menyimpan data:

Field	Keterangan
id	ID riwayat
sessionId	Identitas session pengguna
userMessage	Pesan yang dikirim pengguna
botResponse	Jawaban dari Gemini AI
isSaved	Status persetujuan penyimpanan
createdAt	Waktu data dibuat
updatedAt	Waktu data diperbarui

Data tersebut disimpan pada database PostgreSQL.

🎛️ 6. Consent Toggle – Simpan Riwayat Chat

Pada halaman utama terdapat toggle:

Simpan Riwayat Chat

Toggle digunakan untuk meminta persetujuan pengguna sebelum percakapan disimpan.

Jika ON 🟢
Simpan Riwayat Chat
        ↓
       ON
        ↓
User mengirim pertanyaan
        ↓
Gemini memberikan jawaban
        ↓
Percakapan disimpan
Jika OFF ⚪
Simpan Riwayat Chat
        ↓
       OFF
        ↓
User mengirim pertanyaan
        ↓
Gemini memberikan jawaban
        ↓
Percakapan tidak disimpan

Dengan demikian, pengguna tetap dapat menggunakan chatbot meskipun tidak menyetujui penyimpanan riwayat.

🤖 7. Integrasi Gemini AI

Aplikasi CS Bot AI – Toko Kita tetap menggunakan Gemini AI sebagai layanan kecerdasan buatan.

Alur proses chat:

User
  ↓
Input pertanyaan
  ↓
POST /api/chat
  ↓
Gemini AI
  ↓
Jawaban AI
  ↓
saveHistory?
  ↓
┌───────────────┐
│               │
YES             NO
│               │
↓               ↓
Database        Tidak disimpan
│
↓
Message History

Gemini digunakan untuk memberikan respons berdasarkan pertanyaan pengguna mengenai produk dan layanan Toko Kita.

🛍️ 8. Katalog Produk

Pada bagian kiri halaman terdapat Katalog Produk.

Informasi yang ditampilkan meliputi:

Nama produk
Deskripsi produk
Harga
Stok
Tombol Tanya ini

Contoh produk:

Kaos Polos Cotton Combed
Rp75.000
Stok: 50


Kemeja Flanel Kotak-kotak
Rp150.000
Stok: 20


Celana Chino Slim Fit
Rp180.000
Stok: 15


Sepatu Sneakers
Rp220.000

Katalog tersebut berasal dari database PostgreSQL.

🛠️ 9. Cara Menjalankan Aplikasi
1. Install dependency
npm install
2. Konfigurasi .env

Contoh:

PORT=3000


DB_HOST=localhost
DB_PORT=5432
DB_NAME=CS_bot_db
DB_USER=postgres
DB_PASS=PASSWORD_POSTGRES


SESSION_SECRET=rahasia-session


GEMINI_API_KEY=API_KEY_GEMINI
GEMINI_MODEL=MODEL_GEMINI


STORE_NAME=Toko Kita

API key jangan ditampilkan atau di-upload ke repository GitHub.

3. Jalankan server
npm run dev

Jika berhasil, server dapat diakses melalui:

http://localhost:3000