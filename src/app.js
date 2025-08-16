require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const postsRoute = require("./routes/post");
const likesRoute = require("./routes/likes");
const commentsRoute = require("./routes/comments");
const imagekitRoute = require("./routes/imagekit");
// const maintenanceRoute = require("./routes/maintenance");

const app = express();

// Render / proxies
app.set("trust proxy", 1);

// CORS — autorise Expo (origin absent), localhost, exp://, Render et FE_ORIGIN (CSV)
const FE_ORIGIN = process.env.FE_ORIGIN || "";
const allowedOrigins = FE_ORIGIN.split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const corsOptions = {
  origin: function (origin, callback) {
    const o = origin || "";
    const allow =
      !origin || // apps natives n'envoient pas d'origin
      allowedOrigins.includes(o) ||
      /^exp:\/\//.test(o) ||
      /^http:\/\/localhost(?::\d+)?$/.test(o) ||
      /^https?:\/\/(.+)\.onrender\.com$/.test(o);
    callback(null, allow);
  },
  credentials: true,
};

app.use(helmet());
app.use(express.json({ limit: "2mb" }));
app.use(cors(corsOptions));
app.use(morgan("dev"));
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    ts: Date.now(),
    version: process.env.npm_package_version || "1.0.0",
  });
});

// Routes API
app.use("/api/post", postsRoute);
app.use("/api/likes", likesRoute); // /:postId/like
app.use("/api/comments", commentsRoute); // /:postId/comments
app.use("/api/imagekit", imagekitRoute); // /signature
// app.use("/api/maintenance", maintenanceRoute);

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({ error: "Internal Server Error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on :${PORT}`));

// Chargement du cron
require("./cron/cleanup");
