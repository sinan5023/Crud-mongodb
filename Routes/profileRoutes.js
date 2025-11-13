const express = require("express");
const router = express.Router();
const profileViewController = require("../controller/ProfileViewControler");
const { userAuth } = require("../middlewares/auth");
const updateUser= require("../controller/updateController")
const deleteUser = require("../controller/deleteController")
router.get("/profiles", userAuth, profileViewController);
router.put("/edit-profiles",userAuth,updateUser)
router.delete("/delete-profiles/:id",userAuth,deleteUser)
module.exports = router;
