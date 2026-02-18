const mongoose = require("mongoose");

const tipSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
    trim: true,
  },
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500,
  },
  email: {
    type: String,
    trim: true,
    default: "",
  },
  status: {
    type: String,
    enum: ["new", "processed", "rejected"],
    default: "new",
  },
  dateAdded: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Tip", tipSchema, "Tips");
