const express = require('express');
const router = express.Router();

const { getMonuments, createMonument } = require('../controllers/monumentController');

router.get('/', getMonuments);
router.post('/', createMonument); // for now open (later we protect)

module.exports = router;