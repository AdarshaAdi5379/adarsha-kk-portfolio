// frontend/src/components/Skills.js
import React from 'react';
import profile from '../data/profile';

const Skills = () => {
  const { skills } = profile;
  return (
    <section id="skills" className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(skills).map(([k, arr]) => (
          <div key={k} className="bg-white p-4 rounded shadow">
            <h3 className="font-medium mb-2">{k.charAt(0).toUpperCase() + k.slice(1)}</h3>
            <ul className="text-sm space-y-1">
              {arr.map((s) => <li key={s}>• {s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
