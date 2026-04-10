const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const User = require('../models/User');

const { register,login } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login); 
router.get('/me', protect, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user);
});

module.exports = router;