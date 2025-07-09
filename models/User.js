const mongoose = require("mongoose");
const validator = require("validator");
const role = require("../utils/role");

const userSchema = new mongoose.Schema(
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
    password: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
    },
    role: {
      type: String,
      enum: [role.admin, role.user],
      default: role.user,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema, "users");
