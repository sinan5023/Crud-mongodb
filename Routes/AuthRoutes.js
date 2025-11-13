const express = require("express");
const router = express.Router();
const {
  loginController,
  registerController,
} = require("../controller/AuthController");
// controller for both authentication routes hs been given
// main purpose to register and to verify the jwt
router.post("/register", registerController);
router.post("/login", loginController);
module.exports = router;
