const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");


const storage = multer.diskStorage({
  destination: path.join(__dirname, "..", "uploads"),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = crypto.randomBytes(8).toString("hex");
    cb(null, `${name}-${Date.now()}${ext}`);
  },
});
const upload = multer({ storage });


router.get("/", employeeController.getEmployees);
router.get("/:id", employeeController.getEmployeeById);
router.post("/", upload.single("avatar"), employeeController.createEmployee);
router.put("/:id", upload.single("avatar"), employeeController.updateEmployee);
router.delete("/:id", employeeController.deleteEmployee);

module.exports = router;
