const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const User = require("./models/User");
const Gig = require("./models/Gig");

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", // Frontend Link
  credentials: true
}));

// Database Connection
mongoose.connect(process.env.MONGO_URI || process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB Connected!"))
  .catch((err) => console.log("❌ DB Error:", err));

// --- ROUTES (API) ---

// 1. Register Route
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.status(201).json({ message: "User Registered!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Login Route (Simple)
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user || user.password !== password) {
      return res.status(400).json({ error: "Wrong details!" });
    }
    // Eka simple response madhe user data pathvu
    res.status(200).json({ message: "Login Successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Post a Job (Gig)
app.post("/api/gigs", async (req, res) => {
  try {
    const newGig = new Gig(req.body);
    await newGig.save();
    res.status(201).json(newGig);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Get All Jobs
app.get("/api/gigs", async (req, res) => {
  try {
    const gigs = await Gig.find().sort({ createdAt: -1 });
    res.status(200).json(gigs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Server Start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on Port ${PORT}`);
});