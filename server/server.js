const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Lead = require("./models/Lead");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API working");
});

app.post("/api/leads", async (req, res) => {
  const lead = await Lead.create(req.body);
  res.json(lead);
});

app.get("/api/leads", async (req, res) => {
  const leads = await Lead.find();
  res.json(leads);
});

app.listen(5000, () => console.log("Server running on port 5000"));
