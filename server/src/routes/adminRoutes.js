const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const {
  getAllSuppliers,
  getAllServices,
  approveSupplier,
  approveService,
  getAllBookings,
} = require("../controllers/adminController");

router.get("/suppliers", protect, authorize("admin"), getAllSuppliers);
router.get("/services", protect, authorize("admin"), getAllServices);
router.put("/supplier/:id", protect, authorize("admin"), approveSupplier);
router.put("/service/:id", protect, authorize("admin"), approveService);
router.get("/bookings", protect, authorize("admin"), getAllBookings);

module.exports = router;
