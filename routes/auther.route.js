const validation = require("../validation/auther.validation");
const express = require("express");
const asyncHandler = require("express-async-handler");
const Auther = require("../models/Auther");
const httpStatus = require("../utils/http_state");
const { verifytokenAndAdmin } = require("../middlewares/verifyToken");

const router = express.Router();
router
  .route("/")
  .get(
    asyncHandler(async (req, res) => {
      const limit = req.query.limit || 10;
      const page = req.query.page || 1;
      const authers = await Auther.find(
        {},
        { __v: 0, createdAt: 0, updatedAt: 0 }
      )
        .limit(limit)
        .skip((page - 1) * limit);
      res.status(200).json(authers);
    })
  )
  .post(
    verifytokenAndAdmin,
    asyncHandler(async (req, res) => {
      if (!validation(req.body)) {
        res.status(400).json({ error: validation.errors[0].message });
      }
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
    })
  );

router
  .route("/:id")
  .get(
    asyncHandler(async (req, res) => {
      const user = await Auther.findById(req.params.id);
      if (!user) {
        res
          .status(404)
          .json({ error: "The user with the given ID was not found" });
      }
      res.json(user);
    })
  )
  .put(
    verifytokenAndAdmin,
    asyncHandler(async (req, res) => {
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
  )
  .delete(
    verifytokenAndAdmin,
    asyncHandler(async (req, res) => {
      const user = await Auther.findById(req.params.id);
      if (!user) {
        return res.status(404).json({
          error: "The user with the given ID was not found",
        });
      }
      const result = await Auther.findByIdAndDelete(req.params.id);
      res.status(200).json(result);
    })
  );

module.exports = router;
