const router = require("express").Router();
const {
  register,
  login,
  getCurrentUser,
  logout
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getCurrentUser);
router.post("/logout", protect, logout);

module.exports = router;
