require('dotenv').config();

const express = require('express');
const path = require('path');
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Konfigurasi view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes buku
const bukuRoutes = require('./routes/bukuRoutes');

app.use('/', bukuRoutes);

// Pemeriksaan status server dan database
app.get('/health', async (req, res) => {
    try {
        await db.query('SELECT 1');

        res.status(200).json({
            status: 'success',
            application: 'BookSpace',
            server: 'Running',
            database: 'Connected'
        });

    } catch (error) {
        console.error(error.message);

        res.status(503).json({
            status: 'error',
            database: 'Disconnected'
        });
    }
});

// Menjalankan aplikasi
async function startServer() {
    try {
        const [rows] = await db.query(`
            SELECT
                COUNT(*) AS total_buku,
                COALESCE(SUM(stok), 0) AS total_stok,
                COUNT(DISTINCT penulis) AS total_penulis
            FROM buku
        `);

        console.log('====================================');
        console.log('       BOOKSPACE APPLICATION');
        console.log('====================================');
        console.log('Koneksi MySQL berhasil!');
        console.log('Database      :', process.env.DB_NAME);
        console.log('Total Buku    :', rows[0].total_buku);
        console.log('Total Stok    :', rows[0].total_stok);
        console.log('Total Penulis :', rows[0].total_penulis);

        app.listen(PORT, () => {
            console.log(`Server berjalan di http://localhost:${PORT}`);
            console.log('====================================');
        });

    } catch (error) {
        console.error('Koneksi database gagal:', error.message);
        process.exit(1);
    }
}

startServer();