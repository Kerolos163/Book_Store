const validator = require('validator');
const mongoose = require("mongoose");

const AutherSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 50,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      validate: [validator.isEmail, "Filed must be a valid email address"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Auther", AutherSchema, "Auther");
