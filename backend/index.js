require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();

const urlRoutes = require("./routes/url.routes");
const assignCookie = require("./middlewares/assignCookie");

app.set("trust proxy", true);

app.use(express.json());
app.use(cookieParser());

let totalReq = 0;

app.use((req, res, next) => {
  console.log(`Method: ${req.method}, URL: ${req.url}, IP: ${req.ip}`);
  totalReq = totalReq + 1;
  console.log(totalReq);
  next();
});

app.use("/", assignCookie, urlRoutes);

app.listen(process.env.PORT, () => {
  console.log("Listening on port 5000");
});
