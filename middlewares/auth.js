const jwt = require("jsonwebtoken");
const checkUserHelper = require("../utils/checkUserHelper");
const Token = require("../models/blacklistTokens");
const User = require("../models/user")

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    const decodedToken = jwt.decode(token)
    const {_id} = decodedToken
    if (!token) {
      throw new Error("token is not valid");
    } else {
      const userexist = await User.findById({ _id: _id });
      if (!userexist) {
        throw new Error("invalid token");
      } else {
        const decoded = await jwt.verify(token, process.env.JWT_SECRET);
        next();
      }
    }
  } catch (error) {
    res.send({ error: error.message });
  }
};
module.exports = {
  userAuth,
};
