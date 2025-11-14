const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
    {
        title: { type: String },
        description: { type: String },
        status: { type: String, enum: ["pending", "in-progress", "completed"], default: "pending" },
        userid: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    },
    {
        timestamps: true
    }
);

const Task = mongoose.model("tbltask", taskSchema);
module.exports = Task;