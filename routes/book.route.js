const validation = require("../validation/book.validation");
const { Books } = require("../data_sourse");
const express = require("express");
const router = express.Router();

router
  .route("/")
  .get((req, res) => {
    res.json(Books);
  })
  .post((req, res) => {
    if (!validation(req.body)) {
      return res.status(400).json({ error: validation.errors[0].message });
    }

    const book = {
      id: Books.length + 1,
      title: req.body.title,
    };
    Books.push(book);
    res.status(201).json(Books);
  });

router
  .route("/:id")
  .get((req, res) => {
    const book = Books.find((b) => b.id === +req.params.id);
    if (!book) res.status(404).send("The book with the given ID was not found");
    res.status(200).send(book);
  })
  .put((req, res) => {
    if (!validation(req.body)) {
      return res.status(400).json({ error: validation.errors[0].message });
    }

    const book = Books.find((b) => b.id === +req.params.id);
    if (!book) {
      return res
        .status(404)
        .json({ error: "The book with the given ID was not found" });
    }
    Books.forEach((b) => {
      if (b.id === +req.params.id) {
        b.title = req.body.title;
      }
    });
    res.status(200).json(Books);
  })
  .delete((req, res) => {
    const book = Books.find((b) => b.id === +req.params.id);
    if (!book) {
      return res
        .status(404)
        .json({ error: "The book with the given ID was not found" });
    }
    const index = Books.indexOf(book);
    Books.splice(index, 1);
    res.status(200).json(Books);
  });

module.exports = router;
