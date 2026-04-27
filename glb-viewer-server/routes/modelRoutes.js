const express = require("express");
const router = express.Router();
const multer = require("multer");
const Model = require("../models/Model");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// store locally for now

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "glb-models",
    resource_type: "raw" // IMPORTANT for .glb
  }
});

const upload = multer({ storage });

/**
 * Upload Model
 */
router.post("/upload", upload.single("model"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const fileUrl = req.file.path; // Cloudinary URL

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