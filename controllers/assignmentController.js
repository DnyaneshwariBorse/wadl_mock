const TaskAssignment = require("../models/TaskAssignment");

// Create assignment
const createAssignment = async (req, res) => {
  try {
    const {
      studentName,
      studentId,
      department,
      labSubject,
      taskTitle,
      week,
      deadline,
      status,
    } = req.body;

    if (
      !studentName ||
      !studentId ||
      !department ||
      !labSubject ||
      !taskTitle ||
      !week ||
      !deadline
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const assignment = await TaskAssignment.create({
      studentName,
      studentId,
      department,
      labSubject,
      taskTitle,
      week,
      deadline,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Task assignment created successfully",
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create assignment",
      error: error.message,
    });
  }
};

// Get all assignments
const getAllAssignments = async (req, res) => {
  try {
    const assignments = await TaskAssignment.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: assignments.length,
      data: assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch assignments",
      error: error.message,
    });
  }
};

// Update assignment
const updateAssignment = async (req, res) => {
  try {
    const assignment = await TaskAssignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    const updatedAssignment = await TaskAssignment.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Assignment updated successfully",
      data: updatedAssignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update assignment",
      error: error.message,
    });
  }
};

// Delete assignment
const deleteAssignment = async (req, res) => {
  try {
    const assignment = await TaskAssignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    await TaskAssignment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Assignment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete assignment",
      error: error.message,
    });
  }
};

module.exports = {
  createAssignment,
  getAllAssignments,
  updateAssignment,
  deleteAssignment,
};