
const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true
    },

    serviceType: {
      type: String,
      enum: [
        "General Service",
        "Oil Change",
        "Repair",
        "Tyre Replacement",
        "Battery Replacement",
        "Other"
      ],
      required: true
    },

    serviceDate: {
      type: Date,
      required: true
    },

    serviceCost: {
      type: Number,
      required: true,
      min: 0
    },

    serviceCenter: {
      type: String,
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    nextServiceDate: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

const Service = mongoose.model("Service", serviceSchema);

module.exports = Service;
