const { User } = require("../models/user.js");
const { getHashed } = require("../utils/hashing.js");

async function register(req, res, next) {
  try {
    console.log("route got hit");
    const { name, email, password } = req.body;
    let isExist = await User.findOne({ email });

    if (isExist) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashpassword = await getHashed(password);
    const user = new User({ name, email, password: hashpassword });
    await user.save();

    return res.status(201).json({
      success: true,
      message: "Account created",
    });

  } catch (err) {
    console.log("err", err);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

module.exports = { register };
