const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Subscription = require('../models/Subscription');
const { requireAuth } = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET ||
  (process.env.NODE_ENV === 'production'
    ? null
    : 'development_only_buildiqo_jwt_secret');

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET must be configured in production');
}

// Seed default platform owner if not exists
async function ensurePlatformOwner() {
  try {
    const ownerEmail = process.env.OWNER_EMAIL;
    const ownerPassword = process.env.OWNER_PASSWORD;
    if (!ownerEmail || !ownerPassword) return;
    let owner = await User.findOne({ email: ownerEmail });
    if (!owner) {
      const hashedPassword = await bcrypt.hash(ownerPassword, 12);
      owner = await User.create({
        name: 'Platform Owner',
        email: ownerEmail,
        phone: process.env.OWNER_PHONE || '',
        password: hashedPassword,
        role: 'Platform Owner & Super Admin',
        firmName: 'Buildiqo.ai Platform HQ',
        isAdmin: true,
        hasSelectedPlan: true,
        avatar: 'AD'
      });
      await Subscription.create({
        userId: owner._id,
        planId: 'enterprise',
        name: 'Enterprise Super Admin',
        status: 'active',
        isPlanConfirmed: true,
        renewsAt: 'Lifetime Active'
      });
    }
  } catch (err) {
    console.error('Owner seed error:', err.message);
  }
}
ensurePlatformOwner();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, role, firmName } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, and password are required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, error: 'Password must be at least 8 characters' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ success: false, error: 'Account with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const avatar = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      phone: phone || '+91 99999 88888',
      password: hashedPassword,
      role: role || 'Homeowner / Individual Builder',
      firmName: firmName || '',
      avatar,
      isAdmin: false,
      hasSelectedPlan: false
    });

    const subscription = await Subscription.create({
      userId: user._id,
      planId: 'free',
      name: 'Starter Plan',
      status: 'active',
      isPlanConfirmed: false
    });

    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name, isAdmin: user.isAdmin },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    const userObj = user.toObject();
    delete userObj.password;

    res.json({ success: true, token, user: userObj, subscription });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;
    if (!emailOrPhone || !password) {
      return res.status(400).json({ success: false, error: 'Email/phone and password are required' });
    }

    const normalized = emailOrPhone.trim().toLowerCase();
    let user = await User.findOne({
      $or: [
        { email: normalized },
        { phone: emailOrPhone.trim() }
      ]
    });

    if (!user) {
      return res.status(400).json({ success: false, error: 'User not found or invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: 'Invalid password' });
    }

    let subscription = await Subscription.findOne({ userId: user._id });
    if (!subscription) {
      subscription = await Subscription.create({
        userId: user._id,
        planId: user.isAdmin ? 'enterprise' : 'free',
        name: user.isAdmin ? 'Enterprise Super Admin' : 'Starter Plan',
        isPlanConfirmed: user.isAdmin
      });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name, isAdmin: user.isAdmin },
      JWT_SECRET,
      { expiresIn: '30d' }
    );

    const userObj = user.toObject();
    delete userObj.password;

    res.json({ success: true, token, user: userObj, subscription });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Current user check
router.get('/me', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    const subscription = await Subscription.findOne({ userId: user._id });
    res.json({ success: true, user, subscription });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
