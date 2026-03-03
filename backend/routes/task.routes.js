const express = require("express");
const router = express.Router();
const controller = require("../controllers/task.controller");
const validate = require("../middlewares/validate.middleware");
const schema = require("../validations/task.validation");

router.post("/", validate(schema.createTask), controller.createTask);
router.get("/", validate(schema.queryTasks), controller.getTasks);
router.get("/:id", controller.getTaskById);
router.put("/:id", validate(schema.updateTask), controller.updateTask);
router.delete("/:id", controller.deleteTask);

module.exports = router;
