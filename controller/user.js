const User = require("../modal/user");
const ObjectId = require("mongoose");

async function createUser(req, res) {
    try {
        const userData = req.body;
        if (req.file) {
            userData.profilepic = req.file.filename;
        }
        const user = await User.create(userData)

        return res.status(201).json({
            st: true,
            msg: "User Successfully Created.",
            data: user
        });
    } catch (err) {
        return res.status(500).json({
            st: false,
            msg: err.message,
        });
    }
}

async function listUsers(req, res) {
    try {
        const { page, per_page } = req.body;

        const total_user = await User.countDocuments();
        const users = await User.find()
            .limit(per_page * 1)
            .skip((page - 1) * per_page)
            .exec();

        return res.status(200).json({
            st: true,
            total_page: Math.ceil(total_user / per_page),
            data: users,
        });
    } catch (err) {
        return res.status(500).json({
            st: false,
            msg: err.message,
        });
    }
}

async function updateUser(req, res) {
    try {
        let updateData = req.body;
        if (req.file) {
            updateData.profilepic = req.file.filename;
        }
        const user = await User.findOneAndUpdate(
            { _id: _id },
            { ...updateData },
            { new: true }
        );

        return res.status(200).json({ st: true, msg: "User Updated Successfully.", data: user });
    } catch (err) {
        return res.status(500).json({
            st: false,
            msg: err.message,
        });
    }
}

async function deleteUser(req, res) {
    try {
        const { _id } = req.body;
        await User.findOneAndDelete({ _id: _id });

        return res.status(200).json({ st: true, msg: "User Deleted Successfully." });
    } catch (err) {
        return res.status(500).json({
            st: false,
            msg: err.message,
        });
    }
}

module.exports = {
    createUser,
    listUsers,
    updateUser,
    deleteUser,
};  