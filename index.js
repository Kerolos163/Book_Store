//#region imports
const express = require("express");
const booksRoute = require("./routes/book.route");
const userRoute = require("./routes/user.route");
const mongoose = require("mongoose");
//#endregion
require("dotenv").config();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB...👍"))
  .catch((err) => console.log(err + "☠️"));

const app = express();

app.use(express.json());

app.use("/api/books", booksRoute);
app.use("/api/users", userRoute);

app.listen(process.env.PORT || 3000, () =>
  console.log("Listening on port 3000")
);
