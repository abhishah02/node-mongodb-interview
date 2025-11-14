const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");

const userController = require("../controller/user");

router.post("/list", userController.listUsers);
router.post("/add", upload.single("profilepic"), userController.createUser);
router.post("/update", upload.single("profilepic"), userController.updateUser);
router.delete("/delete", userController.deleteUser);

module.exports = router;