// frontend/src/components/Hero.js
import React from 'react';
import profile from '../data/profile';

const Hero = () => (
  <header className="py-12 text-center">
    <h1 className="text-4xl font-bold">{profile.name}</h1>
    <p className="mt-2 text-xl text-gray-600">{profile.title}</p>
    <div className="mt-4 flex justify-center gap-4">
      <a href={profile.contact.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a>
      <a href={profile.contact.github} target="_blank" rel="noreferrer" className="underline">GitHub</a>
      <a href={`mailto:${profile.contact.email}`} className="underline">Email</a>
    </div>
  </header>
);

export default Hero;
