const mongoose = require("mongoose");
const express = require("express");
// const intern = require("./module/Intern");
// const task = require("./module/Task");
const internRoutes = require("./routes/route");
const taskRoutes = require("./routes/route");
const routes = require("./routes/route");
const app = express();


app.set("view engine", "ejs");
app.set("views", "./views");


// midllewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
// app.use("/interns", internRoutes);
// app.use("/tasks", taskRoutes);
app.use("/", routes)

app.get("/", (req, res) => {
  res.send("Hello World from pak");
});

mongoose
  .connect(
    "mongodb+srv://qayoomk013_db_user:Luv5dV30z1IeMAaf@backendnode.ts01idh.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendNode"
  )
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("Connection failed");
  });
