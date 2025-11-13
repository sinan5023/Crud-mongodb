const saveHelper = require("../utils/saveHelper");
const checkUserHelper = require("../utils/checkUserHelper");
const readHelper = require("../utils/readHelper");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const crypto = require("node:crypto");
const User = require("../models/user");

async function loginController(req, res) {
  try {
    const { email, password } = req.body;
    let ExistingUserCheck = await User.findOne({email:email});
    if (ExistingUserCheck) {
      let user = await User.findOne({email:email}) 
      let passIsTrue = await bcrypt.compare(password, user.password);
      if (passIsTrue) {
        const JWT_payload = {
          _id: user._id,
          email: user.email,
        };
        const token = await jwt.sign(JWT_payload, process.env.JWT_SECRET, {
          expiresIn: "10m",
        });
        res.cookie("token", token);
        res.status(200).send("user logged in succesfully");
      } else {
        res.status(401).send("invalid credentials");
      }
    } else {
      res.status(200).send("This user is not regsitered");
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("internal server error");
  }
}

async function registerController(req, res) {
  try {
    const { firstName, lastName, age, gender, password } = req.body;
    let {email} = req.body
    email = email.toLowerCase()
    const hashedPassword = await bcrypt.hash(password, 10);
    let payload = {
      firstName,
      email,
      password: hashedPassword,
      lastName,
      age,
      gender,
    };
    try {
      let ExistingUserCheck = await User.findOne({ email: email });
      if (ExistingUserCheck) {
        res.status(400).send("user already exists");
      } else {
        const user = new User(payload);
        await user.save();
        res.status(200).send("user added succesfully");
      }
    } catch (error) {
      res.status(400).send({
        error: error.message,
      });
    }
  } catch (error) {
    res.status(500).send("internal server error");
    console.log(error.message);
  }
}

module.exports = {
  loginController,
  registerController,
};
