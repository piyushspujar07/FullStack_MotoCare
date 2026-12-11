
const mongoose = require("mongoose");

const fuelSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true
    },

    fuelDate: {
      type: Date,
      required: true
    },

    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "CNG", "Electric"],
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 0.01
    },

    pricePerUnit: {
      type: Number,
      required: true,
      min: 0
    },

    totalCost: {
      type: Number,
      required: true,
      min: 0
    },

    odometer: {
      type: Number,
      min: 0
    },

    fuelStation: {
      type: String,
      trim: true
    },

    notes: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Fuel = mongoose.model("Fuel", fuelSchema);

module.exports = Fuel;
