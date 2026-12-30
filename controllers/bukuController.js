const bukuModel = require('../models/bukuModel');

// Menampilkan halaman utama
const index = async (req, res) => {
    try {
        const daftarBuku = await bukuModel.getAllBuku();

        const totalStok = daftarBuku.reduce(
            (total, buku) => total + Number(buku.stok),
            0
        );

        const totalPenulis = new Set(
            daftarBuku.map(buku => buku.penulis)
        ).size;

        res.render('index', {
            daftarBuku,
            totalStok,
            totalPenulis
        });

    } catch (error) {
        console.error('Gagal mengambil data buku:', error);

        res.status(500).send(
            'Terjadi kesalahan saat mengambil data buku.'
        );
    }
};

module.exports = {
    index
};