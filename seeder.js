const Book = require("./models/Books");
const Author = require("./models/Author");
const { books, authors } = require("./data");

const connectToDB = require("./config/db");
require("dotenv").config();

connectToDB();

//! import Books
const importBooks = async () => {
  try {
    await Book.insertMany(books);
    console.log("Data imported...👍");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

//? import Authors
const importAuthors = async () => {
  try {
    await Author.insertMany(authors);
    console.log("Data imported...👍");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

//! remove data
const removeBooks = async () => {
  try {
    await Book.deleteMany();
    console.log("Data removed...☠️");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

//? remove Authors
const removeAuthers = async () => {
  try {
    await Author.deleteMany();
    console.log("Data removed...☠️");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

if (process.argv[2] === "-i") importBooks();
else if (process.argv[2] === "-d") removeBooks();
else if (process.argv[2] === "-ia") importAuthors();
else if (process.argv[2] === "-da") removeAuthers();
