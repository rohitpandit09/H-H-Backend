exports.createEvent = async (req, res) => {
  try {
    const { title, description, location, date } = req.body;

    const event = await Event.create({
      title,
      description,
      location,
      date,
      createdBy: req.user.id
    });

    res.status(201).json(event);

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().populate('createdBy', 'name');
    res.json(events);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};