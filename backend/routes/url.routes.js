const express = require("express");
const {
  createShortUrl,
  getAllShortUrl,
} = require("../controllers/url.controller");
const router = express.Router();

router.post("/", createShortUrl);
router.get("/", getAllShortUrl);

module.exports = router;
