


import React from 'react';
import ContactForm from './components/ContactForm';
import Projects from './components/Projects';
import './index.css';


function App() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center my-5">My Portfolio</h1>
      <Projects />
      <ContactForm />
    </div>
  );
}

export default App;
