const Intern = require("../module/Intern");
const Task = require("../module/Task");

const getDashboardStats = async (req, res) => {
  try {
    const totalInterns = await Intern.countDocuments();
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ status: "Completed" });
    const pendingTasks = await Task.countDocuments({ status: "Pending" });
    const interns = await Intern.find();
    const tasks = await Task.find().populate("internId");

    res.status(200).json({
      totalInterns,
      totalTasks,
      completedTasks,
      pendingTasks,
      interns,
      tasks,
      message: "Dashboard statistics fetched successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// For EJS Dashboard
const renderDashboard = async (req, res) => {
  try {
    const totalInterns = await Intern.countDocuments();
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ status: "Completed" });
    const pendingTasks = await Task.countDocuments({ status: "Pending" });
    const interns = await Intern.find();
    const tasks = await Task.find().populate("internId");

    res.render("dashboard", {
      totalInterns,
      totalTasks,
      completedTasks,
      pendingTasks,
      interns,
      tasks,
    });
  } catch (error) {
    res.status(500).send("Error loading dashboard");
  }
};

module.exports = { getDashboardStats, renderDashboard };
