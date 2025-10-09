import React from 'react';

const ProjectCard = ({ title, description, techStack = [], github, liveDemo }) => (
  <div className="bg-white shadow-lg rounded-lg p-5 hover:scale-105 transition-transform">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-700 mb-3">{description}</p>
    <div className="flex flex-wrap gap-2 mb-3">
      {techStack.map((tech, i) => <span key={i} className="bg-blue-200 text-blue-800 px-2 py-1 rounded-full text-sm">{tech}</span>)}
    </div>
    <div className="flex gap-3">
      {github && <a href={github} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">GitHub</a>}
      {liveDemo && <a href={liveDemo} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:underline">Live Demo</a>}
    </div>
  </div>
);

export default ProjectCard;
