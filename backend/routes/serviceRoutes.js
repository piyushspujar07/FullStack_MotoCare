
const express = require("express");
const router = express.Router();

const Service = require("../models/Service");
const Vehicle = require("../models/Vehicle");

// ADD a service record
router.post("/add", async (req, res) => {
  try {
    const { vehicle, serviceType, serviceDate, serviceCost } = req.body;

    const existingVehicle = await Vehicle.findById(vehicle);

    if (!existingVehicle) {
      return res.status(404).json({
        success: false,
        message: "Vehicle not found"
      });
    }

    const service = new Service(req.body);
    await service.save();

    res.status(201).json({
      success: true,
      message: "Service record added successfully!",
      data: service
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// GET all service records
router.get("/", async (req, res) => {
  try {
    const services = await Service.find()
      .populate("vehicle", "vehicleName vehicleModel registrationNumber")
      .sort({ serviceDate: -1 });

    res.status(200).json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET services for one vehicle
router.get("/vehicle/:vehicleId", async (req, res) => {
  try {
    const services = await Service.find({
      vehicle: req.params.vehicleId
    }).sort({ serviceDate: -1 });

    res.json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
