const fs = require("fs");
const path = require("path");
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const mongoose = require("mongoose");

// Getting routes configuration
const userRoutes = require("./routes/userRoutes");
const foodRoutes = require("./routes/foodRoutes");
const trackRoutes = require("./routes/trackRoutes");

// Creating server
const app = express();

// Trust Render / reverse-proxy headers so express-rate-limit works properly
app.set("trust proxy", 1);

// Applying middleware and security to all routes
app.use(express.json());
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(cors());

// Health check route for Render
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    dbConnected: mongoose.connection.readyState === 1,
  });
});

// API routes
app.use("/api/users", userRoutes);
app.use("/api/tracks", trackRoutes);
app.use("/api/foods", foodRoutes);

// Serve built frontend if nutrigy-frontend/dist exists (optional monolith mode)
const frontendDistDir = path.join(__dirname, "nutrigy-frontend", "dist");
const frontendIndexPath = path.join(frontendDistDir, "index.html");

if (fs.existsSync(frontendIndexPath)) {
  app.use(express.static(frontendDistDir));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) {
      return next();
    }
    return res.sendFile(frontendIndexPath);
  });
} else {
  app.get("/", (req, res) => {
    res.status(200).json({
      status: "ok",
      service: "nutrigy-backend",
      dbConnected: mongoose.connection.readyState === 1,
    });
  });
}

module.exports = app;
