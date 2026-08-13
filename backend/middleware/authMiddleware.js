const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Runs before any protected route. Confirms the request carries a valid
// token, then attaches the matching user to req so controllers know
// who is making the request.
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "You need to be logged in to do that.",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const currentUser = await User.findById(decoded.id);

    if (!currentUser) {
      return res.status(401).json({
        success: false,
        message: "This account no longer exists.",
      });
    }

    req.user = currentUser;
    next();
  } catch (error) {
    // Covers both invalid signatures and expired tokens
    const message =
      error.name === "TokenExpiredError"
        ? "Your session has expired. Please log in again."
        : "Invalid session. Please log in again.";

    return res.status(401).json({ success: false, message });
  }
};

module.exports = protect;
