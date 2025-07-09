//#region imports'
const logger = require("./middlewares/logger");
const express = require("express");
const booksRoute = require("./routes/book.route");
const autherRoute = require("./routes/auther.route");
const authRouter = require("./routes/auth.route");
const userRoute = require("./routes/users.route");
const mongoose = require("mongoose");
const appError = require("./middlewares/error");
//#endregion
require("dotenv").config();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB...👍"))
  .catch((err) => console.log(err + "☠️"));

const app = express();
app.use(express.json());
app.use(logger);

//#region routes
app.use("/api/auth", authRouter);
app.use("/api/books", booksRoute);
app.use("/api/authers", autherRoute);
app.use("/api/users", userRoute);
//#endregion

//#region error handling
app.use(appError.NotFoundPath);
app.use(appError.errorHandler);
//#endregion

app.listen(process.env.PORT || 3000, () =>
  console.log(`Listening on port ${process.env.PORT || 3000}...🌐`)
);
