const confessionService = require("../services/confession.service");

// Create a new confession
exports.createConfession = (req, res) => {
  try {
    const confessionData = req.body;

    const newConfession = confessionService.createConfession(confessionData);

    res.status(201).json(newConfession);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Get all confessions
exports.getAllConfessions = (req, res) => {
  try {
    const confessions = confessionService.getAllConfessions();

    res.status(200).json(confessions);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get confession by ID
exports.getConfessionById = (req, res) => {
  try {
    const confessionId = parseInt(req.params.id);

    const confession = confessionService.getConfessionById(confessionId);

    if (!confession) {
      return res.status(404).json({
        message: "Confession not found",
      });
    }

    res.status(200).json(confession);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get confessions by category
exports.getConfessionsByCategory = (req, res) => {
  try {
    const category = req.params.cat;

    const filteredConfessions =
      confessionService.getConfessionsByCategory(category);

    res.status(200).json(filteredConfessions);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// Delete confession
exports.deleteConfession = (req, res) => {
  try {
    const deleteToken = req.headers["x-delete-token"];

    if (deleteToken !== process.env.DELETE_TOKEN) {
      return res.status(403).json({
        message: "No permission",
      });
    }

    const confessionId = parseInt(req.params.id);

    const deletedConfession =
      confessionService.deleteConfession(confessionId);

    if (!deletedConfession) {
      return res.status(404).json({
        message: "Confession not found",
      });
    }

    res.status(200).json({
      message: "Confession deleted successfully",
      confession: deletedConfession,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};