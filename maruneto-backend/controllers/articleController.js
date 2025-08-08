const Article = require('../models/articleModel');
const mongoose = require('mongoose');

// Controller untuk MENDAPATKAN SEMUA artikel (GET /api/articles)
const getArticles = async (req, res) => {
  try {
    const articles = await Article.find({}).sort({ createdAt: -1 });
    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Controller untuk MENDAPATKAN SATU artikel (GET /api/articles/:id)
const getArticleById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such article' });
  }

  try {
    const article = await Article.findById(id);
    if (!article) {
      return res.status(404).json({ error: 'No such article' });
    }
    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Controller untuk MEMBUAT artikel baru (POST /api/articles)
const createArticle = async (req, res) => {
  const { title, content, author, category } = req.body;

  try {
    const article = await Article.create({ title, content, author, category });
    res.status(201).json(article); // 201 artinya 'Created'
  } catch (error) {
    res.status(400).json({ error: error.message }); // 400 artinya 'Bad Request'
  }
};

// Controller untuk MENGUBAH artikel (PUT /api/articles/:id)
const updateArticle = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such article' });
  }

  try {
    const article = await Article.findOneAndUpdate({ _id: id }, { ...req.body }, { new: true });
    if (!article) {
      return res.status(404).json({ error: 'No such article' });
    }
    res.status(200).json(article);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Controller untuk MENGHAPUS artikel (DELETE /api/articles/:id)
const deleteArticle = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'No such article' });
  }

  try {
    const article = await Article.findOneAndDelete({ _id: id });
    if (!article) {
      return res.status(404).json({ error: 'No such article' });
    }
    res.status(200).json({ message: 'Article deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};


module.exports = {
  createArticle,
  getArticles,
  getArticleById,
  deleteArticle,
  updateArticle
};