const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  materials: [
    { subject: String, link: String }
  ]
});

module.exports = mongoose.model("Student", studentSchema);
