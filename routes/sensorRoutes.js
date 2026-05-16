const express = require("express");

const router = express.Router();

const SensorData = require("../models/SensorData");

router.get("/", async (req, res) => {

  try {

    const data = await SensorData
      .find()
      .sort({ timestamp: -1 })
      .limit(20);

    res.json(data);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;