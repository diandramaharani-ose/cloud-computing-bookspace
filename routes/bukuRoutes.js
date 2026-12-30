const router = require('express').Router();
const buku = require('../controllers/bukuController');

router.get('/', buku.index);
router.post('/buku', buku.simpan);
router.put('/buku/:id', buku.simpan);
router.delete('/buku/:id', buku.simpan);

module.exports = router;
