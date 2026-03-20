const express = require("express");
const router = express.Router();
const { gitController } = require("../controllers/git.controller");
const authMiddleware = require("../middlewares/authmiddleware");
router.post("/giturl", authMiddleware, gitController);

module.exports = router;