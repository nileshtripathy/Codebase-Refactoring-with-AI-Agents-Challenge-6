const express = require("express");
const router = express.Router();

const confessionController = require("../controllers/confession.controller");

// Create confession
router.post("/", confessionController.createConfession);

// Get all confessions
router.get("/", confessionController.getAllConfessions);

// Category route MUST come before :id
router.get("/category/:cat", confessionController.getConfessionsByCategory);

// Get confession by ID
router.get("/:id", confessionController.getConfessionById);

// Delete confession
router.delete("/:id", confessionController.deleteConfession);

module.exports = router;