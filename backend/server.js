
require("dotenv").config();

const express = require("express");
const pool = require("./config/database");
const cors = require("cors");

const {
  errorHandler,
  notFoundHandler,
} = require("./middlewares/errorHandler");

const app = express();

// Middleware

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:4173",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header (e.g. server-to-server).
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection check
(async () => {
  try {
    const conn = await pool.getConnection();

    console.log("MySQL Pool Connected");

    conn.release();
  } catch (error) {
    console.error("MySQL Pool Error:", error.message);
  }
})();

// Routes
const profileRoutes = require("./routes/profileRoutes");
const projectRoutes = require("./routes/projectRoutes");
const experienceRoutes = require("./routes/experienceRoutes");
const skillRoutes = require("./routes/skillRoutes");
const userRoutes = require("./routes/userRoutes");
const categoriesRoutes = require("./routes/categoryRoutes");
const contactRoute = require("./routes/contactRoutes");
const statisticsRoutes = require("./routes/statisticsRoutes");

// API endpoints
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/experience", experienceRoutes);
app.use("/skills", skillRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/category", categoriesRoutes);
app.use("/api/v1/contact", contactRoute);
app.use("/api/v1/statistics", statisticsRoutes);

// 404 Handler
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
