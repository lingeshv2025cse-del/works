const trackModel = require("../models/TrackSchema");

const addFoodTrack = async (req, res) => {
  const userdata = req.body;
  try {
    await trackModel.create(userdata);
    return res.status(201).send({ message: "Food item added to your track" });
  } catch (err) {
    console.error(err);
    return res.status(400).send({ message: err.message || "Failed to add food track" });
  }
};

const myTrack = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await trackModel.findOne({ userId: id });
    return res.status(200).send(data);
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: "Internal server error" });
  }
};

const myTrackDate = async (req, res) => {
  const id = req.params.id;
  const userdate = new Date(req.params.date);
  const stringDate =
    userdate.getDate() + "/" + (userdate.getMonth() + 1) + "/" + userdate.getFullYear();

  try {
    const data = await trackModel
      .find({ userId: id, date: stringDate })
      .populate("userId")
      .populate("foodId");
    return res.status(200).send(data);
  } catch (err) {
    return res.status(500).send({ message: "internal server error" });
  }
};

module.exports = { myTrack, myTrackDate, addFoodTrack };
