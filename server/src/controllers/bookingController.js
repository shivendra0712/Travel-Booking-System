
const Booking = require("../models/Booking");
const Service = require("../models/Service");


// ✅ CREATE BOOKING
exports.createBooking = async (req, res) => {
  try {
    const { serviceId, date, totalAmount } = req.body;
    console.log("-------- req.body ----------",req.body);

    // Validation
    if (!serviceId || !date || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Check service exists
    const service = await Service.findById(serviceId);
    if (!service || service.status !== "approved") {
      return res.status(404).json({
        success: false,
        message: "Service not found or not approved"
      });
    }

    // Prevent duplicate booking for same service & date
    const existingBooking = await Booking.findOne({
      buyer: req.user._id,
      service: serviceId,
      bookingDate: date
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You already booked this service for this date"
      });
    }

    const booking = await Booking.create({
      buyer: req.user._id,
      service: serviceId,
      bookingDate: date,
      totalAmount
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Booking failed",
      error: error.message
    });
  }
};



// ✅ GET MY BOOKINGS
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      buyer: req.user._id
    })
      .populate("service", "title price images")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch bookings",
      error: error.message
    });
  }
};
