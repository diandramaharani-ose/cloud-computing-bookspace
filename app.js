require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Konfigurasi view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Halaman awal aplikasi
app.get('/', (req, res) => {
    res.render('index');
});

// Pemeriksaan status server
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        application: 'BookSpace',
        message: 'Server berjalan dengan baik'
    });
});

// Menjalankan server
app.listen(PORT, () => {
    console.log('=================================');
    console.log('BookSpace - Manajemen Data Buku');
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log('=================================');
});