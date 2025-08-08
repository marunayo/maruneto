const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const projectSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: [{ type: String }], // Array of strings
  projectUrl: { type: String },
  githubUrl: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
  mainImage: { type: String } // URL to image
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);