const express = require('express');
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

const router = express.Router();

// Rute untuk mendapatkan SEMUA proyek
router.get('/', getProjects);

// Rute untuk mendapatkan SATU proyek berdasarkan ID
router.get('/:id', getProjectById);

// Rute untuk MEMBUAT proyek baru
router.post('/', createProject);

// Rute untuk MENGUBAH proyek berdasarkan ID
router.put('/:id', updateProject);

// Rute untuk MENGHAPUS proyek berdasarkan ID
router.delete('/:id', deleteProject);

module.exports = router;