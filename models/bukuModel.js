const db = require('../config/database');

// Mengambil seluruh data buku
const getAllBuku = async () => {
    const [rows] = await db.execute(`
        SELECT
            id,
            judul,
            penulis,
            penerbit,
            tahun_terbit,
            stok
        FROM buku
        ORDER BY id ASC
    `);

    return rows;
};

module.exports = {
    getAllBuku
};