const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const taskController = require("../controller/task");

router.post("/list", authMiddleware.auth, taskController.listTask);
router.post("/add", authMiddleware.auth, taskController.createTask);
router.post("/update", authMiddleware.auth, taskController.updateTask);
router.delete("/delete", authMiddleware.auth, taskController.deleteTask);

module.exports = router;