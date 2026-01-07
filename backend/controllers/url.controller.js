const Prisma = require("../utils/prismaClient");
const generateCode = require("../utils/uniqueIdGenerator");

const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;

    const shortCode = generateCode(url);

    const data = await Prisma.url.create({
      data: {
        originalUrl: url,
        shortCode: shortCode,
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

module.exports = {
  createShortUrl,
  getAllShortUrl,
};
