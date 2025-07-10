const authorController = require("../controllers/author.controller");
const express = require("express");
const { verifytokenAndAdmin } = require("../middlewares/verifyToken");

const router = express.Router();
router
  .route("/")
  .get(authorController.getAllAuthors)
  .post(verifytokenAndAdmin, authorController.AddAuthor);

router
  .route("/:id")
  .get(authorController.getAuthorByID)
  .put(verifytokenAndAdmin, authorController.updateAuthor)
  .delete(verifytokenAndAdmin, authorController.deleteAuthor);

module.exports = router;
