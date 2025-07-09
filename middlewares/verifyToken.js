const jwt = require("jsonwebtoken");
const httpStatus = require("../utils/http_state");

function verifyToken(req, res, next) {
  const authorization = req.headers.authorization;
  //* if no token
  if (!authorization) {
    return res.status(403).json({
      state: httpStatus.forbidden,
      error: {
        message: "No token provided",
      },
    });
  }

  const token = authorization.split(" ")[1];
  console.log(token);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    //? if invalid token
    return res.status(401).json({
      state: httpStatus.error,
      error: {
        message: "Invalid token",
      },
    });
  }
}

module.exports = verifyToken;
