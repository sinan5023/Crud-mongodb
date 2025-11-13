const jwt = require("jsonwebtoken");
const readHelper = require("../utils/readHelper");
const User = require("../models/user")
async function profileViewController(req, res) {
  try {
    let {token} = req.cookies;
    const decodedData = await jwt.decode(token);
    let {_id} = decodedData
    let data = await User.findById(_id)
    res.send(data)
    
  } catch (error) {
    res.send({
        error:error.message
    })
  }
}

module.exports = profileViewController;
