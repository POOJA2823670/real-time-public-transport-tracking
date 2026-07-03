require("./db");

const express = require("express");
const cors = require("cors");
const Bus = require("./models/Bus");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Transport Tracking Backend Running 🚍");
});

// Add Bus API
app.post("/addbus", async (req, res) => {
  try {
    const bus = new Bus(req.body);
    await bus.save();

    res.json({
      message: "Bus Added Successfully",
    });
  } catch (err) {
    console.log("ADD BUS ERROR:", err);

    res.status(500).json({
      message: "Error Adding Bus",
      error: err.message,
    });
  }
});

// View All Buses API
app.get("/buses", async (req, res) => {
  try {
    const buses = await Bus.find();
    res.json(buses);
  } catch (err) {
    res.status(500).json({
      message: "Error Fetching Buses",
      error: err.message,
    });
  }
});

// Update Bus API
app.put("/updatebus/:id", async (req, res) => {
  try {
    await Bus.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      message: "Bus Updated Successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error Updating Bus",
      error: err.message,
    });
  }
});

// Delete Bus API
app.delete("/deletebus/:id", async (req, res) => {
  try {
    await Bus.findByIdAndDelete(req.params.id);

    res.json({
      message: "Bus Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error Deleting Bus",
      error: err.message,
    });
  }
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});