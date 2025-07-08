const validation = require("../validation/user.validation");
const express = require("express");
const { users } = require("../data_sourse");
const Auther = require("../models/Auther");
const httpStatus = require("../utils/http_state");

const router = express.Router();
router
  .route("/")
  .get(async (req, res) => {
    const limit = req.query.limit || 10;
    const page = req.query.page || 1;
    try {
      const authers = await Auther.find(
        {},
        { __v: 0, createdAt: 0, updatedAt: 0 }
      )
        .limit(limit)
        .skip((page - 1) * limit);
      res.status(200).json(authers);
    } catch (err) {
      res.status(500).json({
        state: httpStatus.fail,
        message: err.message,
      });
    }
  })
  .post(async (req, res) => {
    if (!validation(req.body)) {
      res.status(400).json({ error: validation.errors[0].message });
    }
    try {
      const auther = new Auther(req.body);
      const result = await auther.save();
      res.status(201).json({
        state: httpStatus.success,
        data: {
          FirstName: result.firstName,
          LastName: result.lastName,
          Email: result.email,
        },
      });
    } catch (err) {
      res.status(500).json({
        state: httpStatus.fail,
        message: err.message,
      });
    }
  });

router
  .route("/:id")
  .get(async (req, res) => {
    try {
      const user = await Auther.findById(req.params.id);
      if (!user) {
        res
          .status(404)
          .json({ error: "The user with the given ID was not found" });
      }
      res.json(user);
    } catch (err) {
      res.status(500).json({
        state: httpStatus.fail,
        message: err.message,
      });
    }
  })
  .put(async (req, res) => {
    if (!validation(req.body)) {
      res.status(400).json({ error: validation.errors[0].message });
    }

    const updatedUser = await Auther.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          ...req.body,
        },
      },
      { new: true }
    );
    if (!updatedUser) {
      return res
        .status(404)
        .json({ error: "The user with the given ID was not found" });
    }
    res.status(200).json(updatedUser);
  })
  .delete(async (req, res) => {
    try {
      const user = await Auther.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          error: "The user with the given ID was not found",
        });
      }
      const result = await Auther.findByIdAndDelete(req.params.id);
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        state: httpStatus.fail,
        message: err.message,
      });
    }
  });

module.exports = router;
