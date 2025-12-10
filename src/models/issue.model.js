const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  issuedAt: { type: Date, default: Date.now },
  returnDate: Date,
});

module.exports = mongoose.model("Issue", issueSchema);
