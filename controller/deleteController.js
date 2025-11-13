const jwt = require("jsonwebtoken");
const User = require("../models/user");
const Token = require("../models/blacklistTokens");

async function deleteUser(req, res) {
  try {
    const { token } = req.cookies;
    const { id } = req.params;
    const usercheck = await User.findById(id);
    if (usercheck) {
       await User.findByIdAndDelete({_id:id})
       const blacklistToken = new Token({token})
       await blacklistToken.save()
       res.send("user succesfully deleted")
    } else {
        res.status(404).send("user not found")
    }
  } catch (error) {
    throw new Error(error.message)
  }
}

module.exports = deleteUser;
