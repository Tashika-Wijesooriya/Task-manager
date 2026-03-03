const ApiError = require("../utils/ApiError");

module.exports = (schema) => (req, res, next) => {
  const keys = ["body", "query", "params"];
  for (const key of keys) {
    if (schema[key]) {
      const { error, value } = schema[key].validate(req[key], {
        abortEarly: false,
      });

      if (error)
        return next(
          new ApiError(400, error.details.map((d) => d.message).join(", ")),
        );

      req[key] = value;
    }
  }
  next();
};
