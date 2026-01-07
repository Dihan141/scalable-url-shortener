require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();

const urlRoutes = require("./routes/url.routes");
const assignCookie = require("./middlewares/assignCookie");

app.use(express.json());
app.use(cookieParser());
app.use("/", assignCookie, urlRoutes);

app.listen(process.env.PORT, () => {
  console.log("Listening on port 5000");
});
