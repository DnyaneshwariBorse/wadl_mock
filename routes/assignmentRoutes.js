const express = require("express");
const router = express.Router();

const {
  createAssignment,
  getAllAssignments,
  updateAssignment,
  deleteAssignment,
} = require("../controllers/assignmentController");

router.post("/", createAssignment);
router.get("/", getAllAssignments);
router.put("/:id", updateAssignment);
router.delete("/:id", deleteAssignment);

module.exports = router;