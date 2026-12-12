const foodModel = require("../models/foodSchema");

const foods = async (req, res) => {
  try {
    const data = await foodModel.find();
    return res.status(200).send(data);
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: "Internal server error" });
  }
};

const search = async (req, res) => {
  const username = req.params.name;
  try {
    const data = await foodModel.find({ name: { $regex: username, $options: "i" } });
    if (!data) {
      return res.status(404).send({ message: "Food item not found" });
    }
    return res.status(200).send(data);
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: "Internal server error" });
  }
};

const addnewfood = async (req, res) => {
  const userdata = req.body;
  try {
    await foodModel.create(userdata);
    return res.status(201).send({ message: "new dish added successfully" });
  } catch (err) {
    console.error(err);
    return res.status(400).send({ message: err.message || "Failed to add dish" });
  }
};

module.exports = { foods, search, addnewfood };
