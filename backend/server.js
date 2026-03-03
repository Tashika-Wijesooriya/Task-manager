const cors = require("cors");
require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/task.routes");
const errorHandler = require("./middlewares/error.middleware");
const ApiError = require("./utils/ApiError");

const app = express();

// 1. Connect to Database
connectDB();

// 2. Middlewares
app.use(cors()); // <--- This line was missing and is vital for React communication
app.use(express.json());
app.use(morgan("dev"));

// 3. Routes
app.use("/api/tasks", taskRoutes);

// 4. 404 Handler (must be after routes)
app.use((req, res, next) => {
  next(new ApiError(404, "Route not found"));
});

// 5. Error Handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
