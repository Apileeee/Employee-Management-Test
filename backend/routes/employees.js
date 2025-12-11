const express = require("express");
const { body } = require("express-validator");
const employeeController = require("../controllers/employeeController");
const { verifyToken } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router.use(verifyToken);

router.get("/", employeeController.getAllEmployees);
router.get("/:id", employeeController.getEmployeeById);
router.post(
  "/",
  upload.single("photo"),
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Invalid email"),
  body("phone").notEmpty().withMessage("Phone is required"),
  body("position").notEmpty().withMessage("Position is required"),
  employeeController.createEmployee
);
router.put(
  "/:id",
  upload.single("photo"),
  body("name").optional().notEmpty().withMessage("Name cannot be empty"),
  body("email").optional().isEmail().withMessage("Invalid email"),
  body("phone").optional().notEmpty().withMessage("Phone cannot be empty"),
  body("position")
    .optional()
    .notEmpty()
    .withMessage("Position cannot be empty"),
  employeeController.updateEmployee
);
router.delete("/:id", employeeController.deleteEmployee);

module.exports = router;
