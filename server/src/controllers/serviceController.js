const Service = require("../models/Service");
const User = require("../models/User");


// ✅ CREATE SERVICE (Supplier Only)
exports.createService = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      price,
      availability,
      images,
      location
    } = req.body;

  

    // Validation
    if (!title || !description || !category || !price) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing"
      });
    }

    // Check if supplier is approved
    const supplier = await User.findById(req.user._id);

    if (!supplier.isApproved) {
      return res.status(403).json({
        success: false,
        message: "Supplier not approved by admin"
      });
    }

    const service = await Service.create({
      title,
      description,
      category,
      price,
      availability,
      images,
      location,
      supplier: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Service created successfully. Awaiting admin approval.",
      data: service
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Service creation failed",
      error: error.message
    });
  }
};


// ✅ GET ALL APPROVED SERVICES (Buyer View)
exports.getServices = async (req, res) => {
  try {
    const { keyword, category, page = 1, limit = 10 } = req.query;
      console.log("----- req.query ------" , req.query);

    const query = { status: "approved", isActive: true };

    // Search filter
    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } }
      ];
    }

    // Category filter
    if (category) {
      query.category = category;
    }

    const services = await Service.find(query)
      .populate("supplier", "name")
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Service.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      data: services
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch services",
      error: error.message
    });
  }
};



// ✅ GET MY SERVICES (Supplier Dashboard)
exports.getMyServices = async (req, res) => {
  try {
    const services = await Service.find({
      supplier: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: services.length,
      data: services
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch your services",
      error: error.message
    });
  }
};
