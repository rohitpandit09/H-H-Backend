const User = require('../models/User');
const jwt = require('jsonwebtoken');

// CREATE ACCOUNT
exports.register = async (req, res) => {
    try {
        const { name, role } = req.body;

        if (!name || !role) {
            return res.status(400).json({ msg: "Name and role required" });
        }

        // Create user
        const user = await User.create({
            name,
            role
        });

        // Create token (so user stays logged in)
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '17d' }
        );

        res.status(201).json({
            msg: "Account created",
            token,
            user
        });

    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};

// SIGN IN
exports.login = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ msg: "Name required" });
        }

        // Check user
        const user = await User.findOne({ name });

        if (!user) {
            return res.status(404).json({ msg: "User does not exist" });
        }

        // Generate token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            msg: "Login successful",
            token,
            user
        });

    } catch (error) {
        console.error("LOGIN ERROR ❌", error);
        res.status(500).json({ msg: error.message });
    }
};