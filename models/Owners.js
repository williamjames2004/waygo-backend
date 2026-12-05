
const mongoose = require("mongoose");

const ownerSchema = new mongoose.Schema(
  {
    ownerId: {
      type: String,
      unique: true,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    companyName: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    buses: {
      type: [String],
      default: []
    },
    drivers: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Owner", ownerSchema);