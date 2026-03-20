const mongoose = require("mongoose");

const taskAssignmentSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    studentId: {
      type: String,
      required: [true, "Student ID is required"],
      trim: true,
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
    },
    labSubject: {
      type: String,
      required: [true, "Lab subject is required"],
      trim: true,
    },
    taskTitle: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
    },
    week: {
      type: Number,
      required: [true, "Week number is required"],
      min: 1,
    },
    deadline: {
      type: Date,
      required: [true, "Deadline is required"],
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("TaskAssignment", taskAssignmentSchema);