const jwt = require("jsonwebtoken");
const httpStatus = require("../utils/http_state");
const role = require("../utils/role");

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
    console.log(decoded);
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

const verifytokenAndAuthorization = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.id === req.params.id || req.user.role === role.admin) {
      next();
    } else {
      res.status(403);
      return next(new Error("you don't have permission to update this user"));
    }
  });
};
const verifytokenAndAdmin = (req, res, next) => {
  verifyToken(req, res, () => {

    if (req.user.role === role.admin) {
      next();
    } else {
      res.status(403);
      return next(
        new Error(
          "you don't have permission to update this user, you are not admin"
        )
      );
    }
  });
};

module.exports = {
  verifyToken,
  verifytokenAndAuthorization,
  verifytokenAndAdmin,
};
