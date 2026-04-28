const jwt = require("jsonwebtoken");
const { readJsonFile } = require("../data/fileHelpers");

exports.protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized. No token provided." });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const users = readJsonFile("users.json");
    const user = users.find((item) => item.id === decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    res.status(401).json({ message: "Not authorized. Token is invalid." });
  }
};
