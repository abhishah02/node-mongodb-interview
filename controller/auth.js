const User = require("../modal/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function login(req, res) {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            return res.status(404).json({
                st: false,
                msg: "User not found",
            });
        }

        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                st: false,
                msg: "Invalid password",
            });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

        return res.status(200).json({ token, data: user, st: true, msg: "Login successful" });

    } catch (err) {
        return res.json({
            st: false,
            msg: err.message,
        });
    }
}

module.exports = {
    login
}