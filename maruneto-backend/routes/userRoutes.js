console.log('>>> File userRoutes.js BERHASIL DI-LOAD ✅');

const express = require('express');
const { loginUser, signupUser } = require('../controllers/userController');
const router = express.Router();

// Rute untuk login
router.post('/login', loginUser);

// Rute untuk signup
router.post('/signup', signupUser);

module.exports = router;