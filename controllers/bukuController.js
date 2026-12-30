const model = require('../models/bukuModel');

exports.index = async (req, res, next) => {
    try {
        const daftarBuku = await model.getAllBuku();
        const totalStok = daftarBuku.reduce((n, b) => n + Number(b.stok), 0);
        const totalPenulis = new Set(daftarBuku.map(b => b.penulis)).size;
        res.set('Cache-Control', 'no-store');
        res.render('index', { daftarBuku, totalStok, totalPenulis });
    } catch (err) {
        console.error('Gagal membaca buku', err.code);
        res.status(500).send('Daftar buku belum dapat dimuat.');
    }
};

function validasi(data) {
    const values = [];
    for (const [key, max] of [['judul',150], ['penulis',100], ['penerbit',100]]) {
        const val = typeof data[key] === 'string' ? data[key].trim() : '';
        if (!val || val.length > max) return { error: 'Isi ' + key + ' antara 1 dan ' + max + ' karakter.' };
        values.push(val);
    }
    for (const [key, min, max] of [['tahun_terbit', 1, 9999], ['stok', 0, 2147483647]]) {
        const val = data[key];
        if (!['string','number'].includes(typeof val) || !/^\d+$/.test(String(val)) ||
            Number(val) < min || Number(val) > max) {
            return { error: 'Periksa ' + key.replace('_',' ') + '. Masukkan bilangan bulat dari ' + min + ' sampai ' + max + '.' };
        }
        values.push(Number(val));
    }
    return { values };
}

exports.simpan = async (req, res) => {
    const id = Number(req.params.id);
    if (req.method !== 'POST' && (!Number.isInteger(id) || id < 1 || id > 2147483647))
        return res.status(400).json({message:'ID buku tidak valid.'});
    try {
        let ok;
        if (req.method === 'DELETE') {
            ok = await model.hapus(id);
        } else {
            const {error, values} = validasi(req.body || {});
            if (error) return res.status(400).json({message:error});
            if (req.method === 'POST') {
                const newId = await model.tambah(values);
                return res.status(201).json({message:'Buku berhasil ditambahkan.', id:newId});
            }
            ok = await model.ubah(id, values);
        }
        if (!ok) return res.status(404).json({message:'Buku tidak ditemukan. Muat ulang halaman.'});
        res.json({message: req.method === 'DELETE' ? 'Buku berhasil dihapus.' : 'Perubahan buku berhasil disimpan.'});
    } catch (err) {
        console.error('Gagal menyimpan buku', err.code);
        res.status(500).json({message:'Gagal menyimpan. Periksa koneksi database.'});
    }
};
