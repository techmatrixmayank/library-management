const Issue = require("../models/issue.model");

exports.issueBook = async (req, res) => {
  try {
    const issue = await Issue.create(req.body);
    res.status(201).json(issue);
  } catch (err) {
    res.status(400).json({ message: "Failed to issue book", error: err.message });
  }
};
