const Book = require("./models/Books");
const { books } = require("./data");

const connectToDB = require("./config/db");
require("dotenv").config();

connectToDB();

//! import data
const importBooks = async () => {
  try {
    await Book.insertMany(books);
    console.log("Data imported...👍");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

//! remove data
const removeBooks = async () => {
  try {
    await Book.deleteMany(books);
    console.log("Data removed...☠️");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

if (process.argv[2] === "-i") importBooks();
else if (process.argv[2] === "-d") removeBooks();
