const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  city: { type: String },
  tier: { type: String },
  numFloors: { type: Number },
  totalCost: { type: Number },
  totalBua: { type: Number },
  ratePerSqFt: { type: Number },
  stateSnapshot: { type: mongoose.Schema.Types.Mixed, required: true }
}, { timestamps: true });

module.exports = mongoose.models.Project || mongoose.model('Project', projectSchema);
