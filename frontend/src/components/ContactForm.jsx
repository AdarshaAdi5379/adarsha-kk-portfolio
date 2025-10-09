import React, { useState } from 'react';
import axios from 'axios';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name:'', email:'', message:'' });
  const [success, setSuccess] = useState(false);

  const handleChange = e => setFormData({...formData, [e.target.name]: e.target.value});
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      setSuccess(true);
      setFormData({ name:'', email:'', message:'' });
    } catch(err){ console.error(err); }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full max-w-md mx-auto">
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="border p-2 rounded"/>
      <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="border p-2 rounded"/>
      <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" className="border p-2 rounded"/>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Send</button>
      {success && <p className="text-green-500 mt-2">Message sent successfully!</p>}
    </form>
  )
}

export default ContactForm;
