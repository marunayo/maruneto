const mongoose = require('mongoose');

const Schema = mongoose.Schema;

// Ini adalah blueprint untuk setiap artikel di database kita
const articleSchema = new Schema({
  title: {
    type: String,
    required: true // Artinya, judul tidak boleh kosong
  },
  content: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true,
    default: 'Marunayo'
  },
  category: {
    type: String,
    required: true
  }
}, { 
  timestamps: true // Otomatis membuat field 'createdAt' dan 'updatedAt'
});

// Ekspor model ini agar bisa digunakan di bagian lain dari aplikasi kita
module.exports = mongoose.model('Article', articleSchema);