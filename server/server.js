require("dotenv").config(); // ✅ FIRST

console.log("JWT_SECRET:", process.env.JWT_SECRET); // ✅ AFTER

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// USERS
const users = [
  { id: 1, username: "admin", password: "1234", role: "admin" },
  { id: 2, username: "user", password: "1234", role: "user" }
];

// LOGIN
app.post("/api/login", (req, res) => {
  console.log("BODY:", req.body);

  const { username, password } = req.body;

  const user = users.find(
    u =>
      u.username === username?.trim() &&
      u.password === password?.trim()
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign(user, process.env.JWT_SECRET, {
    expiresIn: "1h"
  });

  res.json({ token, user });
});

// VERIFY TOKEN
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ error: "Missing token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

// ROLE CHECK
const checkRole = (role) => (req, res, next) => {
  if (req.user.role !== role)
    return res.status(403).json({ error: "Access denied" });
  next();
};

// PROTECTED
app.get("/api/protected", verifyToken, (req, res) => {
  res.json({ message: `Welcome ${req.user.username}` });
});

// ADMIN
app.get("/api/admin", verifyToken, checkRole("admin"), (req, res) => {
  res.json({ message: "Admin Dashboard Access" });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);