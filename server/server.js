const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const incidentRoutes = require("./routes/incidentRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the frontend dev server to call the backend from common local URLs.
const allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow tools like Postman or same-machine server checks with no origin header.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS not allowed for this origin."));
    },
    credentials: true,
  })
);

// Parse incoming JSON and form data.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Expose uploaded files so they can be viewed in the browser.
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({
    message: "Rapid Crisis Response API is running.",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/incidents", incidentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
