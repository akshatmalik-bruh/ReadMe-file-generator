const express = require("express");
const { getAllReadmesController, getAReadmeController } = require("../controllers/data.controller");
const authMiddleware = require("../middlewares/authmiddleware");

const router = express.Router();

router.get("/readmes", authMiddleware, getAllReadmesController);
router.get("/readmes/:readmeId", authMiddleware, getAReadmeController);

module.exports = router;