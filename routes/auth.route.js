const express = require("express");
const Auth = require("../models/User");
const asyncHandler = require("express-async-handler");
const registerValidation = require("../validation/register.validation");
const loginValidation = require("../validation/login.validation");
const httpStatus = require("../utils/http_state");
const bcrypt = require("bcryptjs");
const generateJWT = require("../utils/generateJWT");
const router = express.Router();

router.post(
  "/register",
  asyncHandler(async (req, res, next) => {
    if (!registerValidation(req.body)) {
      return next(new Error(registerValidation.errors[0].message));
    }
    const ExistUser = await Auth.findOne({ email: req.body.email });
    if (ExistUser) {
      return next(new Error("User already exists"));
    }

    const hashPassword = await bcrypt.hash(req.body.password, 10);
    const newUser = await new Auth({
      ...req.body,
      password: hashPassword,
    }).save();
    const token = await generateJWT({
      id: newUser._id,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      role: newUser.role,
      email: newUser.email,
    });
    res.status(201).json({
      state: httpStatus.success,
      data: {
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role: newUser.role,
        email: newUser.email,
        token,
      },
    });
  })
);

router.post(
  "/login",
  asyncHandler(async (req, res, next) => {
    if (!loginValidation(req.body)) {
      return next(new Error(loginValidation.errors[0].message));
    }
    const ExistUser = await Auth.findOne({ email: req.body.email });
    if (!ExistUser) {
      res.status(404);
      return next(new Error("Invalid email or password"));
    }

    const isMatched = await bcrypt.compare(
      req.body.password,
      ExistUser.password
    );

    if (!isMatched) {
      return next(new Error("Invalid email or password"));
    }

    const token = await generateJWT({
      id: ExistUser._id,
      firstName: ExistUser.firstName,
      lastName: ExistUser.lastName,
      role: ExistUser.role,
      email: ExistUser.email,
    });

    res.status(200).json({
      state: httpStatus.success,
      data: {
        firstName: ExistUser.firstName,
        lastName: ExistUser.lastName,
        role: ExistUser.role,
        email: ExistUser.email,
        token,
      },
    });
  })
);
module.exports = router;
