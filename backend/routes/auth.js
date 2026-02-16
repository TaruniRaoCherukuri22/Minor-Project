const express = require("express");
const router = express.Router();
const { signup, login, getProfile, updateProfile } = require("../controllers/authController");
const multer = require("multer");
 
// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder must exist
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname); // keep original name
  },
});
const upload = multer({ storage });
 
// Auth routes
router.post("/signup", signup);
router.post("/login", login);
 
// Profile routes
router.get("/profile/:id", getProfile);
router.put("/profile/:id", upload.single("resume"), updateProfile);
 
module.exports = router;
 