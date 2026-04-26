const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const UserModel = require("./models/Users");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb+srv://Ali_Hamza:Allahisthebest12@cluster0.li0gohj.mongodb.net/?appName=Cluster0",
);
app.get("/", (req, res) => {
  UserModel.find({})
    .then((Users) => {
      res.json(Users);
    })
    .catch((err) => {
      res.json(err);
    });
});
app.post("/create-user", async (req, res) => {
  UserModel.create(req.body)
    .then((Users) => {
      res.json(Users);
    })
    .catch((err) => {
      res.json(err);
    });
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
