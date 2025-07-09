const express = require("express");
const asyncHandler = require("express-async-handler");
const validation = require("../validation/update.validation");
const User = require("../models/User");
const httpStatus = require("../utils/http_state");
const bcrypt = require("bcryptjs");
const {
  verifytokenAndAuthorization,
  verifytokenAndAdmin,
} = require("../middlewares/verifyToken");

const router = express.Router();
router
  .route("/:id")
  .put(
    verifytokenAndAuthorization,
    asyncHandler(async (req, res, next) => {
      if (!validation(req.body)) {
        return next(new Error(validation.errors[0].message));
      }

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
  )
  .get(
    verifytokenAndAdmin,
    asyncHandler(async (req, res, next) => {
      const users = await User.findById(req.params.id).select(
        "-__v -createdAt -updatedAt -password"
      );
      if (!users) {
        res.status(404);
        return next(new Error("User not found"));
      }

      res.status(200).json({
        state: httpStatus.success,
        data: users,
      });
    })
  )
  .delete(
    verifytokenAndAdmin,
    asyncHandler(async (req, res, next) => {
      const user = await User.findByIdAndDelete(req.params.id).select(
        "-__v -createdAt -updatedAt -password"
      );
      if (!user) {
        res.status(404);
        return next(new Error("User not found"));
      }

      res.status(200).json({
        state: httpStatus.success,
        data: user,
      });
    })
  );

router.get(
  "/",
  verifytokenAndAdmin,
  asyncHandler(async (req, res, next) => {
    const users = await User.find({}).select(
      "-__v -createdAt -updatedAt -password"
    );
    res.status(200).json({
      state: httpStatus.success,
      data: users,
    });
  })
);

module.exports = router;
