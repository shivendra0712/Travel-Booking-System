const User = require("../models/User");
const Service = require("../models/Service");
const Booking = require("../models/Booking");


// ✅ GET ALL SUPPLIERS
exports.getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await User.find({ role: "supplier" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: suppliers
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch suppliers",
      error: error.message
    });
  }
};

// ✅ GET ALL SERVICES
exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find()
      .populate("supplier", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: services
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch services",
      error: error.message
    });
  }
};

//  Approve Supplier
exports.approveSupplier = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found"
      });
    }

    if (user.role !== "supplier") {
      return res.status(400).json({
        success: false,
        message: "User is not a supplier"
      });
    }

    user.isApproved = true;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Supplier approved successfully",
      data: user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error approving supplier",
      error: error.message
    });
  }
};



//  Approve Service
exports.approveService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    service.status = "approved";
    await service.save();

    res.status(200).json({
      success: true,
      message: "Service approved successfully",
      data: service
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error approving service",
      error: error.message
    });
  }
};



//  Get All Bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("buyer", "name email")
      .populate("service", "title price")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching bookings",
      error: error.message
    });
  }
};
