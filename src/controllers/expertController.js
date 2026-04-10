const User = require('../models/User');

// Toggle availability (online/offline)
exports.toggleAvailability = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (user.role !== "expert") {
      return res.status(403).json({ msg: "Not an expert" });
    }

    user.isAvailable = !user.isAvailable;
    await user.save();

    res.json({ isAvailable: user.isAvailable });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error.message });
  }
};

// Get all available experts
exports.getExperts = async (req, res) => {
  try {
    const experts = await User.find({
      role: "expert",
      isAvailable: true
    });

    const formatted = experts.map((exp) => ({
      id: exp._id,
      name: exp.name,
      status: "available",
      specialization: exp.bio,
      location: "India",
      rating: 4.5,
      toursCompleted: 20,
      languages: exp.interests || ["English"]
    }));

    res.json(formatted);

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};