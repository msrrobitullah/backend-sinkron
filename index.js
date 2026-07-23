const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Koneksi ke Database
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10
});

// Endpoint 1: Tes Server
app.get('/', (req, res) => {
    res.send('API Sinkronisasi Barang Berhasil Jalan!');
});

// Endpoint 2: Ambil Semua Barang (GET)
app.get('/api/barang', (req, res) => {
    // Ganti 'barang' dengan nama tabel di database kamu jika berbeda
    const query = 'SELECT * FROM barang'; 
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ status: 'success', data: results });
    });
});

// Endpoint 3: Tambah Barang Baru (POST)
app.post('/api/barang', (req, res) => {
    // Sesuaikan nama field 'nama_barang' dan 'jumlah' dengan kolom di tabel kamu
    const { nama_barang, jumlah } = req.body; 
    const query = 'INSERT INTO barang (nama_barang, jumlah) VALUES (?, ?)';
    
    db.query(query, [nama_barang, jumlah], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ status: 'success', message: 'Barang berhasil ditambahkan', id: result.insertId });
    });
});

// Menjalankan Server di Port Dinamis
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server API berjalan di port ${PORT}`);
});