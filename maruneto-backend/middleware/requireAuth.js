const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const requireAuth = async (req, res, next) => {
  // 1. Verifikasi otentikasi
  const { authorization } = req.headers;

  if (!authorization) {
    return res.status(401).json({ error: 'Authorization token required' });
  }

  // Ambil token dari format "Bearer [token]"
  const token = authorization.split(' ')[1];

  try {
    // 2. Verifikasi token menggunakan kunci rahasia
    const { _id } = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Cari user berdasarkan ID dari token dan tambahkan ke request
    // Kita hanya mengambil ID-nya untuk efisiensi
    req.user = await User.findOne({ _id }).select('_id');

    // 4. Lanjutkan ke fungsi controller selanjutnya
    next();

  } catch (error) {
    console.log(error);
    res.status(401).json({ error: 'Request is not authorized' });
  }
};

module.exports = requireAuth;