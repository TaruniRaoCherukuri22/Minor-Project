// // import mongoose from "mongoose";
// const mongoose = require("mongoose");
// const vacancySchema = new mongoose.Schema({
//   title: String,
//   description: String,
//   location: String,
//   salary: String,
// //   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // HR who posted
//   createdAt: { type: Date, default: Date.now },
// });
 
// // export default mongoose.model("Vacancy", vacancySchema);
 
// module.exports = mongoose.model("Vacancy", vacancySchema);
 
const mongoose = require("mongoose");

const vacancySchema = new mongoose.Schema(
  {
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    employeeTypes: {
      type: [String], // Full Time, Intern, etc.
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    l1Department: {
      type: String,
      required: true,
    },
    jobDescription: {
      type: String,
      required: true,
    },
    experienceMin: {
      type: Number,
      min: 0,
      required: true,
    },

    experienceMax: {
      type: Number,
      required: true,
    },

    expiresOn: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      default: "Active",
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

module.exports = mongoose.model("Vacancy", vacancySchema);
