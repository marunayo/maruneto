// Controller placeholder untuk Task
const getTasks = async (req, res) => {
  // Ambil ID user dari request yang sudah ditambahkan oleh middleware
  const user_id = req.user._id;
  // Nantinya kita akan mencari task milik user_id ini
  res.status(200).json({ message: `Welcome user ${user_id}. Here are your tasks.` });
};

module.exports = { getTasks };