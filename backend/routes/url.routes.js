const express = require("express");
const {
  createShortUrl,
  getAllShortUrl,
  redirectToUrl,
} = require("../controllers/url.controller");
const router = express.Router();

router.post("/", createShortUrl);
router.get("/", getAllShortUrl);
router.get("/:code", redirectToUrl);

module.exports = router;
