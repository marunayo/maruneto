const express = require('express');
const {
  createArticle,
  getArticles,
  getArticleById,
  deleteArticle,
  updateArticle
} = require('../controllers/articleController');

const router = express.Router();

// Rute untuk mendapatkan SEMUA artikel
// GET /api/articles/
router.get('/', getArticles);

// Rute untuk mendapatkan SATU artikel berdasarkan ID
// GET /api/articles/:id
router.get('/:id', getArticleById);

// Rute untuk MEMBUAT artikel baru
// POST /api/articles/
router.post('/', createArticle);

// Rute untuk MENGHAPUS artikel berdasarkan ID
// DELETE /api/articles/:id
router.delete('/:id', deleteArticle);

// Rute untuk MENGUBAH artikel berdasarkan ID
// PUT /api/articles/:id
router.put('/:id', updateArticle);

module.exports = router;