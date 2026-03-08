const express = require('express');
const router = express.Router();
const User = require('../model/User');

// @route   GET api/user
// @desc    Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/user
// @desc    Register a user
router.post('/', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }
    
    user = new User({ name, email, password });
    await user.save();
    
    res.json({ msg: 'User created successfully', user: { id: user.id, name, email } });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;