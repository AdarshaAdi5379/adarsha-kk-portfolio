const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  techStack: [String],
  github: String,
  liveDemo: String
});

module.exports = mongoose.model('Project', projectSchema);
