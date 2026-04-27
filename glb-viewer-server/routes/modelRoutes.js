const express = require("express");
const router = express.Router();
const multer = require("multer");
const Model = require("../models/Model");

// store locally for now
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/**
 * Upload Model
 */
router.post("/upload", upload.single("model"), async (req, res) => {
  try {
    const fileUrl = `http://localhost:5000/uploads/${req.file.filename}`;

    const newModel = await Model.create({
      name: req.body.name,
      description: req.body.description,
      fileUrl
    });

    res.json(newModel);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Get All Models
 */
router.get("/", async (req, res) => {
  try {
    const models = await Model.find().sort({ createdAt: -1 });
    res.json(models);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;