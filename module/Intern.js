const mongoose = require("mongoose");

const internSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, "Enter your name"],
  },
  major: {
    type: String,
    required: true,
  },
  university: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  techInterest: {
    type: String,
    required: false,
  },
  hobbies: {
    type: String,
    required: false,
  },
  gratitude: {
    type: String,
    required: false,
  },
  goal: {
    type: String,
    required: false,
  },
});

const Intern = mongoose.model("Intern", internSchema);

module.exports = Intern;

