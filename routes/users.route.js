const express = require("express");
const userController = require("../controllers/user.controller");
const {
  verifytokenAndAuthorization,
  verifytokenAndAdmin,
} = require("../middlewares/verifyToken");

const router = express.Router();
router
  .route("/:id")
  .put(verifytokenAndAuthorization, userController.updateUser)
  .get(verifytokenAndAdmin, userController.getUserById)
  .delete(verifytokenAndAdmin, userController.deleteUser);

router.get("/", verifytokenAndAdmin, userController.getAllUsers);

module.exports = router;
