const asyncHandler = require("express-async-handler");
const Author = require("../models/Author");
const httpStatus = require("../utils/http_state");
const validation = require("../validation/author.validation");

const getAllAuthors = asyncHandler(async (req, res) => {
  const limit = req.query.limit || 10;
  const page = req.query.page || 1;
  const authors = await Author.find({}, { __v: 0, createdAt: 0, updatedAt: 0 })
    .limit(limit)
    .skip((page - 1) * limit);
  res.status(200).json(authors);
});

const getAuthorByID = asyncHandler(async (req, res) => {
  const user = await Author.findById(req.params.id);
  if (!user) {
    res.status(404).json({ error: "The user with the given ID was not found" });
  }
  res.json(user);
});

const AddAuthor = asyncHandler(async (req, res) => {
  if (!validation(req.body)) {
    res.status(400).json({ error: validation.errors[0].message });
  }
  const author = new Author(req.body);
  const result = await author.save();
  res.status(201).json({
    state: httpStatus.success,
    data: {
      FirstName: result.firstName,
      LastName: result.lastName,
      Email: result.email,
    },
  });
});
const updateAuthor = asyncHandler(async (req, res) => {
  if (!validation(req.body)) {
    res.status(400).json({ error: validation.errors[0].message });
  }
  const updatedUser = await Author.findByIdAndUpdate(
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
});

const deleteAuthor = asyncHandler(async (req, res) => {
  const user = await Author.findById(req.params.id);
  if (!user) {
    return res.status(404).json({
      error: "The user with the given ID was not found",
    });
  }
  const result = await Author.findByIdAndDelete(req.params.id);
  res.status(200).json(result);
});

module.exports = {
  getAllAuthors,
  getAuthorByID,
  AddAuthor,
  updateAuthor,
  deleteAuthor,
};
