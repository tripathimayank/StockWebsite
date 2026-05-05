const express = require("express");
const { protect, authorize } = require("./middlewares/authMiddleware");

const router = express.Router();

// Only logged-in users
router.get("/profile", protect, (req, res) => {
  res.json(req.user);
});

// Only admin
router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

module.exports = router;