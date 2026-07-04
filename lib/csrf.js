const crypto = require("crypto");

function ensureToken(req, res, next) {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(24).toString("hex");
  }
  next();
}

function verifyToken(req, res, next) {
  const submitted = req.body && req.body._csrf;
  if (!submitted || submitted !== req.session.csrfToken) {
    return res.status(403).render("error", {
      title: "Request blocked",
      message: "Your session expired or the form was invalid. Please go back and try again.",
    });
  }
  next();
}

module.exports = { ensureToken, verifyToken };
