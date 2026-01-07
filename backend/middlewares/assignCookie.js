const { nanoid } = require("nanoid");

const assignCookie = async (req, res, next) => {
  let cookieId = req.cookies.uid;

  if (!cookieId) {
    cookieId = nanoid(12);

    res.cookie("cookieId", cookieId, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 365,
    });
  }

  req.cookieId = cookieId;
  next();
};

module.exports = assignCookie;
