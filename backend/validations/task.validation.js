const Joi = require("joi");

exports.createTask = {
  body: Joi.object({
    title: Joi.string().trim().required(),
    description: Joi.string().optional(),
    completed: Joi.boolean().optional(),
  }),
};

exports.updateTask = {
  body: Joi.object({
    title: Joi.string().trim().optional(),
    description: Joi.string().optional(),
    completed: Joi.boolean().optional(),
  }),
};

exports.queryTasks = {
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).default(10),
    search: Joi.string().allow("").optional(),
  }),
};
