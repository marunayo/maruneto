const Project = require('../models/projectModel');
const mongoose = require('mongoose');

// Controller untuk MENDAPATKAN SEMUA proyek
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({}).sort({ startDate: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Controller untuk MENDAPATKAN SATU proyek berdasarkan ID
const getProjectById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such project' });
  }

  try {
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ error: 'No such project' });
    }
    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Controller untuk MEMBUAT proyek baru
const createProject = async (req, res) => {
  // Ambil semua field yang mungkin dari body
  const { title, description, techStack, projectUrl, githubUrl, startDate, endDate, mainImage } = req.body;

  try {
    const project = await Project.create({ title, description, techStack, projectUrl, githubUrl, startDate, endDate, mainImage });
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Controller untuk MENGUBAH proyek
const updateProject = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such project' });
  }

  try {
    const project = await Project.findOneAndUpdate({ _id: id }, { ...req.body }, { new: true });
    if (!project) {
      return res.status(404).json({ error: 'No such project' });
    }
    res.status(200).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Controller untuk MENGHAPUS proyek
const deleteProject = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such project' });
  }

  try {
    const project = await Project.findOneAndDelete({ _id: id });
    if (!project) {
      return res.status(404).json({ error: 'No such project' });
    }
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
};