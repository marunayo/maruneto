const express = require('express');
const { getJournals } = require('../controllers/journalEntryController');
const requireAuth = require('../middleware/requireAuth'); // <-- Impor middleware

const router = express.Router();

// Lindungi semua rute jurnal
router.use(requireAuth);

// GET /api/journals/
router.get('/', getJournals);

module.exports = router;