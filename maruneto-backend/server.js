// 1. Memanggil "perkakas" yang kita butuhkan
require('dotenv').config(); // Mengaktifkan dotenv untuk membaca file .env
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const articleRoutes = require('./routes/articleRoutes');
const projectRoutes = require('./routes/projectRoutes');
const taskRoutes = require('./routes/taskRoutes');
const journalEntryRoutes = require('./routes/journalEntryRoutes');

// 2. Membuat aplikasi express
const app = express();

// 3. Menggunakan middleware
app.use(cors()); // Mengizinkan akses dari domain lain
app.use(express.json()); // Memungkinkan server menerima data format JSON

app.use('/api/users', userRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/journals', journalEntryRoutes);

app.use((req, res, next) => {
  console.log(`INSPEKTUR RUTE: Menerima permintaan -> Method: ${req.method}, URL: ${req.originalUrl}`);
  next();
});

// 4. Proses Koneksi ke Database dan Menjalankan Server
console.log("Menyambungkan ke MongoDB...");

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    // Jika koneksi berhasil
    console.log("Berhasil terhubung ke MongoDB! ✅");

    // Jalankan server di port yang ditentukan di file .env
    app.listen(process.env.PORT, () => {
      console.log(`Server Maruneto berjalan di port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    // Jika koneksi gagal
    console.error("Koneksi database GAGAL! ❌", err);
  });