//#region imports'
const logger = require("./middlewares/logger");
const express = require("express");
const connectDB = require("./config/db");
const appError = require("./middlewares/error");
const path = require("path");
const helmet = require("helmet");
var cors = require("cors");
//#endregion

require("dotenv").config();
//! connect to DB
connectDB();

const app = express();

//? Static Folder
app.use(express.static(path.join(__dirname, "images")));

app.use(express.json());
app.use(logger);

app.use(helmet());
app.use(cors());

//#region routes
app.use("/api/auth", require("./routes/auth.route"));
app.use("/api/books", require("./routes/book.route"));
app.use("/api/authors", require("./routes/author.route"));
app.use("/api/users", require("./routes/users.route"));
app.use("/api/upload", require("./routes/upload.route"));
//#endregion

//#region error handling
app.use(appError.NotFoundPath);
app.use(appError.errorHandler);
//#endregion

app.listen(process.env.PORT || 3000, () =>
  console.log(`Listening on port ${process.env.PORT || 3000}...🌐`)
);
