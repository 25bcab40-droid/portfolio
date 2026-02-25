const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Quote = require("./models/Quote");

const app = express();

app.use(cors());
app.use(express.json());

/* ======================
   MongoDB Connection
====================== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

/* ======================
   Test Route
====================== */
app.get("/", (req, res) => {
  res.json({ message: "Rex Design Studio Backend Running ✅" });
});

/* ======================
   Save Quote Route
====================== */
app.post("/api/quote", async (req, res) => {
  try {
    const body = req.body;

    // Fix rooms always array
    body.rooms = body.rooms
      ? Array.isArray(body.rooms)
        ? body.rooms
        : [body.rooms]
      : [];

    const saved = await Quote.create(body);

    res.status(201).json({
      message: "Quote saved successfully ✅",
      quote: saved
    });
  } catch (err) {
    console.log("❌ Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ======================
   View All Quotes Route
====================== */
app.get("/api/quotes", async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
