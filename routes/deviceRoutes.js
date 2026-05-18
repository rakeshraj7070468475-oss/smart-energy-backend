const express = require("express");

const router = express.Router();

const Device =
  require("../models/Device");

// GET DEVICE STATUS
router.get("/", async (req, res) => {

  try {

    const devices =
      await Device.find();

    res.json(devices);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

// TOGGLE DEVICE
router.put("/:id", async (req, res) => {

  try {

    const device =
      await Device.findById(
        req.params.id
      );

    device.status =
      !device.status;

    await device.save();

    res.json(device);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;