const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Fungsi kecil untuk membuat token
const createToken = (_id) => {
  // 'maruneto-secret-key' adalah kunci rahasia, akan kita pindah ke .env
  // '3d' berarti token ini valid selama 3 hari
  return jwt.sign({ _id }, process.env.JWT_SECRET, { expiresIn: '3d' });
};

// Controller untuk LOGIN user
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Cari user berdasarkan email
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Email tidak ditemukan');
    }

    // Bandingkan password yang diinput dengan yang ada di database
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new Error('Password salah');
    }

    // Buat token jika berhasil
    const token = createToken(user._id);
    res.status(200).json({ email, token });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Controller untuk SIGNUP user
const signupUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Cek apakah email sudah terdaftar
    const exists = await User.findOne({ email });
    if (exists) {
      throw new Error('Email sudah terdaftar');
    }

    // Acak password sebelum disimpan
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Buat user baru di database
    const user = await User.create({ email, password: hashedPassword });

    // Buat token untuk user baru
    const token = createToken(user._id);
    res.status(201).json({ email, token });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { loginUser, signupUser };