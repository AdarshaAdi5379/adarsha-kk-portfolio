const Contact = require('../models/Contact');

exports.submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const contact = new Contact({ name, email, message });
    await contact.save();
    res.status(201).json({ message: 'Message received successfully!' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
