const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({
  internId: { type: mongoose.Schema.Types.ObjectId, ref: "Intern" },
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },
  status: { type: String, default: "Pending" }, // Pending, Completed

  feedback: {
    type: String,
    required: false,
  },
});

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
