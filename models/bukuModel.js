const db = require('../config/database');

exports.getAllBuku = async () => {
    const [rows] = await db.execute(
        'SELECT id, judul, penulis, penerbit, tahun_terbit, stok FROM buku ORDER BY id'
    );
    return rows;
};

exports.tambah = async (values) => {
    const [result] = await db.execute(
        'INSERT INTO buku (judul, penulis, penerbit, tahun_terbit, stok) VALUES (?, ?, ?, ?, ?)',
        values
    );
    return result.insertId;
};

exports.ubah = async (id, values) => {
    const [result] = await db.execute(
        'UPDATE buku SET judul=?, penulis=?, penerbit=?, tahun_terbit=?, stok=? WHERE id=?',
        [...values, id]
    );
    if (result.affectedRows) return true;
    // Perubahan tanpa selisih juga sah jika baris masih ada.
    const [rows] = await db.execute('SELECT id FROM buku WHERE id=?', [id]);
    return rows.length > 0;
};

exports.hapus = async (id) => {
    const [result] = await db.execute('DELETE FROM buku WHERE id=?', [id]);
    return result.affectedRows > 0;
};
