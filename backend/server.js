require("dotenv").config();
const express = require("express");
const cors = require("cors");        // ← ADD THIS
const morgan = require("morgan");
const connectDB = require("./src/config/db");
const taskRoutes = require("./src/routes/task.routes");
const { notFound, errorHandler } = require("./src/middleware/error.middleware");

const app = express();

connectDB();

app.use(cors({                        // ← ADD THIS
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === "development" ? "dev" : "combined"));

app.use("/api/tasks", taskRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
