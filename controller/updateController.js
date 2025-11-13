const jwt = require("jsonwebtoken");
// dont know what this error is it is saying
// because of the capital letter of the file name
const User = require("../models/user");

async function updateUser(req, res) {
  try {
    const { token } = req.cookies;
    let decodedData = jwt.decode(token);
    const { email, password, ...filteredBody } = req.body;
    const { _id, mail } = decodedData;
    const userCheck = await User.findOne({ _id: _id });
    if (userCheck) {
      try {
        await User.findByIdAndUpdate(_id, filteredBody);
        res.send({
          msg: "youre updates have been succesfull",
        });
      } catch (error) {
        throw new Error("unable to update youre data");
      }
    } else {
      throw new Error("this user does not exist");
    }
  } catch (error) {
    throw new Error(error.message);
  }
}

module.exports = updateUser;
