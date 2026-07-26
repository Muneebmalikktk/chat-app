const { User } = require("../models/user.js");
const { getHashed } = require("../utils/hashing.js");
const JWT = require('jsonwebtoken')
require("dotenv").config();

async function register(req, res, next) {
    try {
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
        console.log(user)
        await user.save();

       let token = JWT.sign({userId: user._id}, process.env.JWT_SECRET, 
        {
            expiresIn: '7d'
        })
        console.log(token)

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
