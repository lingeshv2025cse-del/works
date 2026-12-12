require("dotenv").config();
const app = require("./app");
const connectDb = require("./config/db");

const port = Number(process.env.PORT || process.env.port) || 3000;

const startServer = async () => {
  // Bind HTTP port immediately so Render port detection succeeds
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
  });

  if (!process.env.secret_key) {
    console.warn("Warning: process.env.secret_key is not set.");
  }

  try {
    await connectDb();
  } catch (err) {
    console.error("Failed to connect with MongoDB:", err.message || err);
  }
};

startServer();
