// frontend/src/components/Projects.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProjectCard from './ProjectCard';
import profile from '../data/profile'; // local fallback

const Projects = () => {
  const [projects, setProjects] = useState(profile.projects);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/projects`);
        setProjects(res.data);
      } catch (err) {
        console.warn("Projects API unreachable — using local fallback");
        // local fallback already set
      }
    };
    fetch();
  }, []);

  return (
    <section id="projects" className="p-6 bg-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => <ProjectCard key={p._id || p.id || i} {...p} />)}
      </div>
    </section>
  );
};

export default Projects;
