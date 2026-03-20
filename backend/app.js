const helmet = require("helmet");
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}));


const gitLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: {
        success: false,
        message: "Too many requests. Please wait a minute before generating another README."
    }
});

app.use("/api/git", gitLimiter, require("./routes/gitRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/data", require("./routes/dataRoute"));

module.exports = app;
