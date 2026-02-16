const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const {
  createBooking,
  getMyBookings
} = require("../controllers/bookingController");

router.post("/", protect, authorize("buyer"), createBooking);
router.get("/my", protect, authorize("buyer"), getMyBookings);

module.exports = router;
