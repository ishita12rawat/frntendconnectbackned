const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port=5000;
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/formdb")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

// Model
const User = mongoose.model("User", userSchema);

// Route
app.post("/submit", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

app.listen(port, () => {
  console.log("Server running on port 5000");
});
