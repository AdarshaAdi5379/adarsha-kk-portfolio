// backend/seed/seedProjects.js
// Usage: node seed/seedProjects.js
require('dotenv').config();
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  techStack: [String],
  github: String,
  liveDemo: String,
  featured: { type: Boolean, default: false }
});
const Project = mongoose.model('Project', ProjectSchema);

const projects = [
  {
    title: "Classification & Segmentation of Soft Tissue Tumor Using GM-UNET (ongoing)",
    description:
      "Developing a GM-UNET based ML pipeline for early and accurate diagnosis of soft tissue tumors. Focus areas: data preprocessing, GM-UNET training, evaluation (Dice, IoU), and classification integration.",
    techStack: ["Python", "TensorFlow", "NumPy", "Pandas", "MySQL"],
    github: "",
    liveDemo: "",
    featured: true
  },
  {
    title: "TaskZen",
    description:
      "Project management web app enabling project creation, task assignment, deadlines, and calendar integration. Implemented features for project-level task assignment and collaboration.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    github: "https://github.com/AdarshaAdi5379/TaskZen",
    liveDemo: "",
    featured: true
  },
  {
    title: "Hostel Management System",
    description:
      "Web-based hostel administration system with room allocation, fee management, and student record handling. Built for maintainability and admin workflows.",
    techStack: ["React", "Django", "MySQL", "Bootstrap"],
    github: "https://github.com/AdarshaAdi5379/Hostel-Management-System",
    liveDemo: "",
    featured: false
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Connected to MongoDB");
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log("Seeded projects");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
seed();
