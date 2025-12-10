const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const { swaggerUi, swaggerSpec } = require("./config/swagger");

const authRoutes = require("./routes/auth.routes");
const bookRoutes = require("./routes/book.routes");
const issueRoutes = require("./routes/issue.routes");

const app = express();

// Swagger first
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Routes
app.use("/auth", authRoutes);
app.use("/books", bookRoutes);
app.use("/issues", issueRoutes);

// Health check
app.get("/health", (req, res) => res.json({ status: "UP" }));

module.exports = app;
