const express = require('express');
const router = express.Router();

const { toggleAvailability, getExperts } = require('../controllers/expertController');
const protect = require('../middleware/authMiddleware');

router.put('/toggle', protect, toggleAvailability);
router.get('/', getExperts);

module.exports = router;