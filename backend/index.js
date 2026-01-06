require("dotenv").config();
const express = require("express");
const app = express();

const urlRoutes = require("./routes/url.routes");

app.use(express.json());
app.use("/", urlRoutes);

app.listen(process.env.PORT, () => {
  console.log("Listening on port 5000");
});
