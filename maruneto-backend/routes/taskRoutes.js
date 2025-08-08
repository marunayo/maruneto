const express = require('express');
const { getTasks } = require('../controllers/taskController');
const requireAuth = require('../middleware/requireAuth'); // <-- Impor middleware

const router = express.Router();

// Gunakan middleware ini untuk SEMUA rute di bawahnya
router.use(requireAuth);

// Rute ini sekarang terlindungi
// GET /api/tasks/
router.get('/', getTasks);

// Nanti kita akan tambahkan POST, PUT, DELETE di sini. Semuanya otomatis terlindungi.

module.exports = router;