
const bcrypt = require("bcrypt");
const Owner = require("../models/Owners");
const Bus = require("../models/Bus");
const Driver = require("../models/Driver");
const generateId = require("../utils/generateId");

const registerOwner = async (req, res) => {
  try {
    const { name, companyName, phone, email, password } = req.body;

    if (!name || !companyName || !phone || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All owner details are required"
      });
    }

    const existingOwner = await Owner.findOne({ email });

    if (existingOwner) {
      return res.status(400).json({
        success: false,
        message: "Owner with this email already exists"
      });
    }

    const ownerId = await generateId("owner", "OWN", 4);
    const passwordHash = await bcrypt.hash(password, 10);

    const owner = await Owner.create({
      ownerId,
      name,
      companyName,
      phone,
      email,
      passwordHash
    });

    const responseOwner = owner.toObject();
    delete responseOwner.passwordHash;

    res.status(201).json({
      success: true,
      message: "Owner registered successfully",
      owner: responseOwner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const loginOwner = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const owner = await Owner.findOne({ email });

    if (!owner || !(await bcrypt.compare(password, owner.passwordHash))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const responseOwner = owner.toObject();
    delete responseOwner.passwordHash;

    res.json({
      success: true,
      message: "Login successful",
      owner: responseOwner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateOwner = async (req, res) => {
  try {
    const updateData = { ...req.body };

    delete updateData.ownerId;
    delete updateData.passwordHash;
    delete updateData.buses;
    delete updateData.drivers;

    if (req.body.password) {
      updateData.passwordHash = await bcrypt.hash(req.body.password, 10);
    }

    delete updateData.password;

    const owner = await Owner.findOneAndUpdate(
      { ownerId: req.params.ownerId },
      updateData,
      { returnDocument: "after", runValidators: true }
    ).select("-passwordHash");

    if (!owner) {
      return res.status(404).json({
        success: false,
        message: "Owner not found"
      });
    }

    res.json({
      success: true,
      message: "Owner updated successfully",
      owner
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteOwner = async (req, res) => {
  try {
    const owner = await Owner.findOne({ ownerId: req.params.ownerId });

    if (!owner) {
      return res.status(404).json({
        success: false,
        message: "Owner not found"
      });
    }

    if (owner.buses.length > 0 || owner.drivers.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Delete or transfer the owner's buses and drivers first"
      });
    }

    await Owner.deleteOne({ ownerId: req.params.ownerId });

    res.json({
      success: true,
      message: "Owner deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  registerOwner,
  loginOwner,
  updateOwner,
  deleteOwner
};