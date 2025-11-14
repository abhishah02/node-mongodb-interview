const Task = require("../modal/task");

async function createTask(req, res) {
    try {
        const task = await Task.create({ ...req.body, userid: req.user.id });
        return res.status(201).json({
            st: true,
            msg: "Task Successfully Created.",
            data: task
        });
    } catch (err) {
        return res.status(500).json({
            st: false,
            msg: err.message,
        });
    }
}
async function listTask(req, res) {
    try {
        const { page, per_page } = req.body;

        const total_task = await Task.countDocuments();
        const tasks = await Task.find()
            .limit(per_page * 1)
            .skip((page - 1) * per_page)
            .exec();

        return res.status(200).json({
            st: true,
            total_page: Math.ceil(total_task / per_page),
            data: tasks,
        });
    } catch (err) {
        return res.status(500).json({
            st: false,
            msg: err.message,
        });
    }
}
async function updateTask(req, res) {
    try {
        console.log("req.user ==>", req.user);

        const task = await Task.findOneAndUpdate(
            { _id: req.body._id, userid: req.user.id },
            { ...req.body },
            { new: true }
        );

        return res.status(200).json({ st: true, msg: "Task Updated Successfully.", data: task });
    } catch (err) {
        return res.status(500).json({
            st: false,
            msg: err.message,
        });
    }
}
async function deleteTask(req, res) {
    try {
        const { _id } = req.body;
        await Task.findOneAndDelete({ _id: _id });

        return res.status(200).json({ st: true, msg: "Task Deleted Successfully." });
    } catch (err) {
        return res.status(500).json({
            st: false,
            msg: err.message,
        });
    }
}

module.exports = {
    createTask,
    listTask,
    updateTask,
    deleteTask,
}