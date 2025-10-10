import React from 'react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ContactForm from './components/ContactForm';

// Debugging: log imported component values to detect invalid element type
// (component should be a function or class, not an object)
/* eslint-disable no-console */
console.log('DEBUG App imports -> Hero:', Hero);
console.log('DEBUG App imports -> Skills:', Skills);
console.log('DEBUG App imports -> Projects:', Projects);
console.log('DEBUG App imports -> ContactForm:', ContactForm);
/* eslint-enable no-console */


function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Hero />
      <Skills />
      <Projects />
      <ContactForm />
    </div>
  );
}

export default App;
