const asyncHandler = require("express-async-handler");
const Books = require("../models/Books");
const validation = require("../validation/book.validation");
const httpStatus = require("../utils/http_state");

const getAllBooks = asyncHandler(async (req, res, next) => {
  const { minPrice, maxPrice } = req.query;
  const limit = req.query.limit || 10;
  const page = req.query.page || 1;
  let books;
  if (minPrice && maxPrice) {
    books = await Books.find(
      { price: { $gte: minPrice, $lte: maxPrice } },
      { __v: 0, createdAt: 0, updatedAt: 0 }
    )
      .populate("author", ["_id", "firstName", "lastName"])
      .limit(limit)
      .skip((page - 1) * limit);
  } else {
    books = await Books.find({}, { __v: 0, createdAt: 0, updatedAt: 0 })
      .populate("author", ["_id", "firstName", "lastName"])
      .limit(limit)
      .skip((page - 1) * limit);
  }
  res.status(200).json(books);
});
const bookByID = asyncHandler(async (req, res) => {
  const book = await Books.findById(req.params.id)
    .select("-__v -createdAt -updatedAt")
    .populate("author", ["_id", "firstName", "lastName"]);
  if (!book) res.status(404).json({ error: "Book not found" });
  res.status(200).send({
    state: httpStatus.success,
    data: book,
  });
});

const addBook = asyncHandler(async (req, res) => {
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
});

const updateBook = asyncHandler(async (req, res) => {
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
});

const deleteBook = asyncHandler(async (req, res) => {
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
});

module.exports = {
  getAllBooks,
  bookByID,
  addBook,
  updateBook,
  deleteBook,
};
