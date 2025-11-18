import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// Login
router.post('/login', async (req, res) => {
  try {
    const { officeName, password } = req.body;

    const user = await User.findOne({ officeName });
    if (!user) {
      return res.status(400).json({ message: 'Office not found' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user._id, officeName: user.officeName },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        officeName: user.officeName,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Register (for initial setup)
router.post('/register', async (req, res) => {
  try {
    const { officeName, password, role } = req.body;

    const existingUser = await User.findOne({ officeName });
    if (existingUser) {
      return res.status(400).json({ message: 'Office already exists' });
    }

    const user = new User({ officeName, password, role });
    await user.save();

    res.status(201).json({ message: 'Office registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;