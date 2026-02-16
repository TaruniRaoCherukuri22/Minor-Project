const mongoose = require("mongoose");
 
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
    role: { type: String, enum: ["employee", "hr"], default: "employee" },
  phone: { type: String },              // New field
  resume: { type: String },             // File path
  designation: { type: String },
   skills: { type: [String], default: [] },
         // Optional additional details
});
 
module.exports = mongoose.model("User", UserSchema);