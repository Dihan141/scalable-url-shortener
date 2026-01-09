const Prisma = require("../utils/prismaClient");
const generateCode = require("../utils/uniqueIdGenerator");

const normalizeUrl = (url) => {
  if (!/^https?:\/\//i.test(url)) {
    return `https://${url}`;
  }
  return url;
};

const isValidUrl = (url) => {
  try {
    new URL(url.startsWith("http") ? url : `https://${url}`);
    return true;
  } catch (err) {
    return false;
  }
};

const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ success: false, msg: "No URL provided" });
    }

    const normalizedUrl = normalizeUrl(url);

    if (!isValidUrl(normalizedUrl)) {
      return res
        .status(400)
        .json({ success: false, msg: "Invalid URL format" });
    }

    const existingUrl = await Prisma.url.findFirst({
      where: {
        cookieUid: req.cookieId,
        originalUrl: normalizedUrl,
      },
    });

    if (existingUrl) {
      return res
        .status(200)
        .json({ success: true, msg: "Short URL created.", data: existingUrl });
    }

    const shortCode = generateCode(url);

    const data = await Prisma.url.create({
      data: {
        originalUrl: normalizedUrl,
        shortCode: shortCode,
        shortUrl: `${process.env.BACKEND_URL}/${shortCode}`,
        cookieUid: req.cookieId,
      },
    });

    res.status(201).json({ success: true, msg: "Short URL created.", data });
  } catch (error) {
    console.log("Error creating short URL: ", error.message);
    res.status(503).json({ success: false, msg: "Internal Server Error" });
  }
};

const getAllShortUrl = async (req, res) => {
  try {
    const shortUrls = await Prisma.url.findMany({
      where: {
        cookieUid: req.cookieId,
      },
    });

    res.status(200).json({ success: true, shortUrls });
  } catch (error) {
    console.log("Error getting all urls: ", error.message);
    res.status(503).json({ success: false, msg: "Internal Server Error" });
  }
};

const redirectToUrl = async (req, res) => {
  try {
    const { code } = req.params;
    const data = await Prisma.url.findFirst({
      where: {
        shortCode: code,
      },
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        msg: "Short URL not found",
      });
    }

    await Prisma.url.update({
      where: {
        id: data.id,
      },
      data: {
        clicks: data.clicks + 1,
      },
    });

    res.redirect(
      data.originalUrl.startsWith("http")
        ? data.originalUrl
        : `https://${data.originalUrl}`
    );
  } catch (error) {
    console.log("Error redirecting to url: ", error.message);
    res.status(503).json({ success: false, msg: "Internal Server Error" });
  }
};

module.exports = {
  createShortUrl,
  getAllShortUrl,
  redirectToUrl,
};
