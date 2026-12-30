const express = require('express');
const router = express.Router();

const bukuController = require('../controllers/bukuController');

// Menampilkan daftar buku
router.get('/', bukuController.index);

module.exports = router;