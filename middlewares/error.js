const httpStatus = require("../utils/http_state");

const NotFoundPath = (req, res, next) => {
  const err = new Error(`Not Found ${req.originalUrl}`);
  res.status(404);
  next(err);
};

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    state: httpStatus.error,
    error: {
      message: err.message,
    },
  });
};

module.exports = { NotFoundPath, errorHandler };
