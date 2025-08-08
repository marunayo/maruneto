const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const journalEntrySchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  isPublic: { type: Boolean, default: false }, // false = private, true = publish
  mood: { type: String } // Fitur tambahan, misal: 'Happy', 'Sad'
}, { timestamps: true });

module.exports = mongoose.model('JournalEntry', journalEntrySchema);