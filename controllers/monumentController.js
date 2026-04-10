const Monument = require('../models/Monument');

// GET ALL MONUMENTS
exports.getMonuments = async (req, res) => {
    try {
        const monuments = await Monument.find();
        res.json(monuments);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};

// CREATE MONUMENT (for testing/admin)
exports.createMonument = async (req, res) => {
    try {
        const monument = await Monument.create(req.body);
        res.status(201).json(monument);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};