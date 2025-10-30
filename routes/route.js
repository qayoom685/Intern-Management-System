const express = require("express");
const router =  express.Router();
// const Intern = require("../module/Intern");
// const Task = require("../module/Task");

const { createIntern, updateIntern, getInterns, deleteIntern, dashboard } = require("../controller/Intern.controller");
const { createTask, updateTask, getTasks, deleteTask } = require("../controller/Task.controller");
const { getDashboardStats, renderDashboard } = require("../controller/dashboard");


//dashboard
router.get("/dashboard", getDashboardStats);       // API JSON
router.get("/dashboard/view", renderDashboard);    // EJS Page


// Intern Routes
router.post("/interns", createIntern);
router.get("/interns", getInterns);
router.patch("/interns/:id", updateIntern);
router.delete("/interns/:id", deleteIntern);

// Task Routes
router.post("/tasks", createTask);
router.patch("/tasks/:id", updateTask);
router.get("/tasks", getTasks);
router.delete("/tasks/:id", deleteTask);


module.exports = router;