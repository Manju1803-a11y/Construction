const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json({ success: true, projects });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { id, name, city, tier, numFloors, totalCost, totalBua, ratePerSqFt, stateSnapshot } = req.body;
    let project;
    if (id && id.length === 24) {
      project = await Project.findOneAndUpdate(
        { _id: id, userId: req.user.id },
        { name, city, tier, numFloors, totalCost, totalBua, ratePerSqFt, stateSnapshot },
        { new: true, upsert: true }
      );
    } else {
      project = await Project.create({
        userId: req.user.id,
        name: name || 'My Construction Project',
        city,
        tier,
        numFloors,
        totalCost,
        totalBua,
        ratePerSqFt,
        stateSnapshot
      });
    }
    res.json({ success: true, project });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await Project.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
