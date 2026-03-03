const ApiError = require("../utils/ApiError");

module.exports = (err, req, res, next) => {
  if (err.code === 11000)
    return res.status(400).json({ message: "Duplicate field value" });

  if (err instanceof ApiError)
    return res.status(err.statusCode).json({ message: err.message });

  console.error(err);
  res.status(500).json({ message: "Internal Server Error" });
};
