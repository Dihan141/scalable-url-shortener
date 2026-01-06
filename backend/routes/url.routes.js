const express = require("express");
const { createShortUrl } = require("../controllers/url.controller");
const router = express.Router();

router.get("/", createShortUrl);

module.exports = router;
