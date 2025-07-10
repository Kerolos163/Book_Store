const express = require("express");
const router = express.Router();
const { verifytokenAndAdmin } = require("../middlewares/verifyToken");
const bookController = require("../controllers/book.controller");

router
  .route("/")
  .get(bookController.getAllBooks)
  .post(verifytokenAndAdmin, bookController.addBook);

router
  .route("/:id")
  .get(bookController.bookByID)
  .put(verifytokenAndAdmin, bookController.updateBook)
  .delete(verifytokenAndAdmin, bookController.deleteBook);

module.exports = router;
