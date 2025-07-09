const asyncHandler = require("express-async-handler");
const Books = require("../models/Books");
const validation = require("../validation/book.validation");
const httpStatus = require("../utils/http_state");
const express = require("express");
const router = express.Router();
const { verifytokenAndAdmin } = require("../middlewares/verifyToken");

router
  .route("/")
  .get(
    asyncHandler(async (req, res, next) => {
      const limit = req.query.limit || 10;
      const page = req.query.page || 1;
      const books = await Books.find({}, { __v: 0, createdAt: 0, updatedAt: 0 })
        .populate("author", ["_id", "firstName", "lastName"])
        .limit(limit)
        .skip((page - 1) * limit);
      res.status(200).json(books);
    })
  )
  .post(
    verifytokenAndAdmin,
    asyncHandler(async (req, res) => {
      if (!validation(req.body)) {
        return res.status(400).json({ error: validation.errors[0].message });
      }
      const result = new Books(req.body).save();

      res.status(201).json({
        state: httpStatus.success,
        data: {
          ...req.body,
        },
      });
    })
  );

router
  .route("/:id")
  .get(
    asyncHandler(async (req, res) => {
      const book = await Books.findById(req.params.id)
        .select("-__v -createdAt -updatedAt")
        .populate("author", ["_id", "firstName", "lastName"]);
      if (!book)
        res.status(404).send("The book with the given ID was not found");
      res.status(200).send({
        state: httpStatus.success,
        data: book,
      });
    })
  )
  .put(
    verifytokenAndAdmin,
    asyncHandler(async (req, res) => {
      if (!validation(req.body)) {
        return res.status(400).json({ error: validation.errors[0].message });
      }
      const result = await Books.findByIdAndUpdate(
        req.params.id,
        {
          $set: {
            ...req.body,
          },
        },
        { new: true }
      ).select("-__v -createdAt -updatedAt");
      if (!result) {
        return res
          .status(404)
          .json({ error: "The book with the given ID was not found" });
      }
      res.status(200).json({
        state: httpStatus.success,
        data: result,
      });
    })
  )
  .delete(
    verifytokenAndAdmin,
    asyncHandler(async (req, res) => {
      const result = await Books.findByIdAndDelete(req.params.id).select(
        "-__v -createdAt -updatedAt"
      );
      if (!result) {
        return res
          .status(404)
          .json({ error: "The book with the given ID was not found" });
      }
      res.status(200).json({
        state: httpStatus.success,
        data: result,
      });
    })
  );

module.exports = router;
