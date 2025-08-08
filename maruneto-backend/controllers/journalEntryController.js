const getJournals = async (req, res) => {
  const user_id = req.user._id;
  res.status(200).json({ message: `Welcome user ${user_id}. Here are your journals.` });
};

module.exports = { getJournals };