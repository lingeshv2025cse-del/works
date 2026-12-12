const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userModel = require("../models/userSchema");

const Register = async (req, res) => {
  const userData = { ...req.body };
  try {
    if (!userData.password || String(userData.password).length < 8) {
      return res.status(400).send({ message: "Password must be at least 8 characters" });
    }
    userData.password = await bcrypt.hash(userData.password, 10);
    await userModel.create(userData);
    return res.status(201).send({ message: "User registered successfully" });
  } catch (err) {
    console.error("Register error:", err);
    if (err.code === 11000) {
      return res.status(409).send({ message: "Email is already registered" });
    }
    return res.status(400).send({ message: err.message || "User registration failed" });
  }
};

const Login = async (req, res) => {
  const userData = req.body;
  try {
    const data = await userModel.findOne({ email: userData.email });
    if (!data) {
      return res.status(401).send({ message: "Email not found" });
    }

    const success = await bcrypt.compare(userData.password, data.password);
    if (!success) {
      return res.status(401).send({ message: "Password not valid" });
    }

    if (!process.env.secret_key) {
      return res.status(500).send({ message: "Server secret_key is not configured" });
    }

    const token = jwt.sign(
      { _id: data._id, role: data.role, email: data.email },
      process.env.secret_key
    );
    return res.status(201).send({ message: "Token generated successfully", token });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).send({ message: "Login failed" });
  }
};

module.exports = { Login, Register };
