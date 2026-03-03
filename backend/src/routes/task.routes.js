const express = require("express");
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller");
const {
  validateCreate,
  validateUpdate,
} = require("../validators/task.validator");

router.get("/", getAllTasks);
router.get("/:id", getTaskById);
router.post("/", validateCreate, createTask);
router.put("/:id", validateUpdate, updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
