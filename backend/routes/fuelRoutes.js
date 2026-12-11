
const express = require("express");
const router = express.Router();

const Fuel = require("../models/Fuel");
const Vehicle = require("../models/Vehicle");

// ADD fuel record
router.post("/add", async (req, res) => {
  try {
    const {
      vehicle,
      fuelDate,
      fuelType,
      quantity,
      pricePerUnit,
      odometer
    } = req.body;

    const existingVehicle = await Vehicle.findById(vehicle);

    if (!existingVehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found"
      });
    }

    const fuel = new Fuel({
      ...req.body,
      totalCost: Number(quantity) * Number(pricePerUnit)
    });

    await fuel.save();

    res.status(201).json({
      success: true,
      message: "Fuel record added successfully!",
      data: fuel
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// GET all fuel records
router.get("/", async (req, res) => {
  try {
    const fuels = await Fuel.find()
      .populate("vehicle", "vehicleName vehicleModel registrationNumber")
      .sort({ fuelDate: -1 });

    res.status(200).json({
      success: true,
      count: fuels.length,
      data: fuels
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET fuel records for one vehicle
router.get("/vehicle/:vehicleId", async (req, res) => {
  try {
    const fuels = await Fuel.find({
      vehicle: req.params.vehicleId
    }).sort({ fuelDate: -1 });

    res.json({
      success: true,
      count: fuels.length,
      data: fuels
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
