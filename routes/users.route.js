const express = require("express");
const asyncHandler = require("express-async-handler");
const validation = require("../validation/update.validation");
const User = require("../models/User");
const httpStatus = require("../utils/http_state");
const bcrypt = require("bcryptjs");
const verifyToken = require("../middlewares/verifyToken");

const router = express.Router();
router.put(
  "/:id",
  verifyToken,
  asyncHandler(async (req, res, next) => {
    if (req.user.id !== req.params.id) {
      res.status(403);
      return next(new Error("you don't have permission to update this user"));
    }

    if (!validation(req.body)) {
      return next(new Error(validation.errors[0].message));
    }
    console.log(req.headers);

    if (req.body.password) {
      const hashPassword = await bcrypt.hash(req.body.password, 10);
      req.body.password = hashPassword;
    }

    const updateUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...req.body,
        },
      },
      { new: true }
    ).select("-__v -createdAt -updatedAt -password");

    if (!updateUser) {
      return next(new Error("User not found"));
    }

    res.status(200).json({
      state: httpStatus.success,
      data: updateUser,
    });
  })
);

module.exports = router;
