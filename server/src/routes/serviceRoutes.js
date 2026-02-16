const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const {
  createService,
  getServices,
  getMyServices
} = require("../controllers/serviceController");

router.get("/", getServices);
router.post("/", protect, authorize("supplier"), createService);
router.get("/my", protect, authorize("supplier"), getMyServices);

module.exports = router;

