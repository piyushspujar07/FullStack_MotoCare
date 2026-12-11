
const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    vehicleName: {
      type: String,
      required: true,
      trim: true
    },

    vehicleModel: {
      type: String,
      required: true,
      trim: true
    },

    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },

    vehicleType: {
      type: String,
      enum: ["Bike", "Car", "Scooter", "Other"],
      default: "Bike"
    },

    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "Electric", "CNG", "Hybrid"],
      required: true
    },

    manufacturingYear: {
      type: Number,
      min: 1900,
      max: 2100
    },

    ownerName: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

module.exports = Vehicle;
