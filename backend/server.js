
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // must be at top

const app = express();
const PORT = process.env.PORT || 5000;

/* ================= MIDDLEWARE ================= */
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

/* ================= DATABASE ================= */

mongoose.connect("mongodb+srv://user_demo:RMgiVrbBcOuUuGzO@cluster0.pagg4if.mongodb.net/?appName=Cluster0")
  //   useNewUrlParser: true,
  //   useUnifiedTopology: true,
  // })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  });

/* ================= ROUTES ================= */
const authRoutes = require("./routes/auth");   // MUST export router
const hrRoutes = require("./routes/hr");       // MUST export router

app.use("/api/auth", authRoutes);
app.use("/api/hr", hrRoutes);

/* ================= HEALTH CHECK ================= */
app.get("/", (req, res) => {
  res.send("IJP Backend is running 🚀");
});

/* ================= START SERVER ================= */
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
