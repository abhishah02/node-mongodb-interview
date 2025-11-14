const User = require("../modal/user");
const ObjectId = require("mongoose");

async function createUser(req, res) {
    try {
        await User.create(req.body)

        return res.json({
            st: true,
            msg: "User Successfully Created.",
        });
    } catch (err) {
        return res.json({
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

        return res.json({
            st: true,
            total_page: Math.ceil(total_user / per_page),
            data: users,
        });
    } catch (err) {
        return res.json({
            st: false,
            msg: err.message,
        });
    }
}

async function updateUser(req, res) {
    try {
        const { _id, name, email } = req.body;
        await User.findOneAndUpdate(
            { _id: _id },
            { name: name, email: email }
        );

        return res.json({ st: true, msg: "User Updated Successfully." });
    } catch (err) {
        return res.json({
            st: false,
            msg: err.message,
        });
    }
}

async function deleteUser(req, res) {
    try {
        const { _id } = req.body;
        await User.findOneAndDelete({ _id: _id });

        return res.json({ st: true, msg: "User Deleted Successfully." });
    } catch (err) {
        return res.json({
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