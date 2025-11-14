const express = require("express");
const router = express.Router();

const userController = require("../controller/user");

router.post("/list", userController.listUsers);
router.post("/add", userController.createUser);
router.post("/update", userController.updateUser);
router.delete("/delete", userController.deleteUser);

module.exports = router;