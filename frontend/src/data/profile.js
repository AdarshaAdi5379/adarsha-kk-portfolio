// frontend/src/data/profile.js
const profile = {
  name: "Adarsha K K",
  title: "Fullstack Developer",
  contact: {
    email: "adarshakk1234@gmail.com",
    phone: "+91 8050790981",
    linkedin: "https://www.linkedin.com/in/adarsha-k-k-62312b2a6",
    github: "https://github.com/AdarshaAdi5379"
  },
  about:
    "Computer Science & Engineering undergraduate focused on full-stack development and machine learning. Currently developing a GM-UNET based soft tissue tumor diagnosis system and building production-ready web apps.",
  education: {
    institute: "PES Institute of Technology and Management, Shivamogga",
    degree: "B.E. Computer Science and Engineering (2022 - 2026)",
    cgpa: "7.89"
  },
  skills: {
    languages: ["C", "Python", "Java", "JavaScript"],
    frontend: ["React", "HTML", "CSS", "Tailwind"],
    backend: ["Node.js", "Express", "Django", "REST API"],
    database: ["MySQL", "MongoDB (Mongoose)"],
    cloud: ["AWS (EC2, S3, IAM)"],
    ml: ["NumPy", "Pandas", "TensorFlow"],
    tools: ["Git", "GitHub", "Jira", "Postman", "Vercel", "Heroku", "Jupyter Notebook"]
  },
  certifications: [
    "AWS Cloud Certification",
    "Introduction to Relational Databases – IBM",
    "Software Engineering Essentials – Coursera",
    "Introduction to Artificial Intelligence – Infosys Springboard",
    "Fundamentals of Machine Learning – Infosys Springboard"
  ],
  projects: [
    {
      id: "p1",
      title: "Classification & Segmentation of Soft Tissue Tumor Using GM-UNET (ongoing)",
      description:
        "GM-UNET based ML pipeline for segmentation and classification of soft tissue tumors with evaluation metrics (Dice, IoU).",
      techStack: ["Python", "TensorFlow", "MySQL"],
      github: "",
      liveDemo: ""
    },
    {
      id: "p2",
      title: "TaskZen",
      description:
        "ToDo web application for project management: create projects, tasks, assign users, calendar deadlines.",
      techStack: ["React", "Node.js", "MongoDB", "Tailwind"],
      github: "https://github.com/AdarshaAdi5379/TaskZen",
      liveDemo: ""
    },
    {
      id: "p3",
      title: "Hostel Management System",
      description:
        "Web app for hostel administration with room allocation, fee management, and student records.",
      techStack: ["React", "Django", "MySQL"],
      github: "https://github.com/AdarshaAdi5379/Hostel-Management-System",
      liveDemo: ""
    }
  ],
  experience: [
    {
      role: "Machine Learning Developer",
      description:
        "Developing ML pipeline for STS diagnosis using GM-UNET — data preprocessing, model training, evaluation (Dice, IoU).",
      timeframe: "Ongoing"
    },
    {
      role: "Fullstack Developer",
      description:
        "Built TaskZen — project and task management platform with collaboration features and AWS exposure.",
      timeframe: "2024"
    }
  ]
};

export default profile;
