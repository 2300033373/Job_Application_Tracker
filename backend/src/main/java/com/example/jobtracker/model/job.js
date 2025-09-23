const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String },
  status: { type: String, enum: ["Applied", "Interview", "Offer", "Rejected"], default: "Applied" },
  dateApplied: { type: Date, default: Date.now },
  followUpDate: { type: Date },
  notes: { type: String },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Job", JobSchema);