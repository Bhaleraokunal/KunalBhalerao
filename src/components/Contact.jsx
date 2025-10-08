import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message)
      return alert('Please fill all fields');

    try {
      // ✅ Send message (matches your EmailJS template)
      await emailjs.send(
        'service_z8uykb7',
        'template_p7mndoj',
        {
          from_name: form.name,  // must match {{from_name}}
          email: form.email,     // must match {{email}}
          message: form.message, // must match {{message}}
        },
        'ogRJR3fyVoCmMk96f'
      );

      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 3000);
    } catch (error) {
      console.error('Email failed:', error);
      alert('Something went wrong. Please check console or try again.');
    }
  }

  return (
    <section id="contact" className="mt-14">
      <h2 className="text-2xl font-bold text-white">Contact</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="panel p-6 tilt-card">
          <h3 className="font-semibold text-white">Get in touch</h3>
          <p className="mt-2 text-white/70">
            Email:{' '}
            <a href="mailto:kunalbhalerao2004@gmail.com" className="underline">
              kunalbhalerao2004@gmail.com
            </a>
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href="https://github.com/Bhaleraokunal"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-md bg-indigo-600 text-white inline-flex items-center gap-2"
            >
              <FiGithub /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/kunal-bhalerao-/"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-md bg-blue-600 text-white inline-flex items-center gap-2"
            >
              <FiLinkedin /> LinkedIn
            </a>
          </div>
        </div>

        <motion.form
          className="panel p-6 tilt-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <label className="block text-sm text-white/80">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full mt-2 p-2 rounded-md bg-transparent border border-white/8"
          />
          <label className="block text-sm mt-3 text-white/80">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full mt-2 p-2 rounded-md bg-transparent border border-white/8"
          />
          <label className="block text-sm mt-3 text-white/80">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            className="w-full mt-2 p-2 rounded-md bg-transparent border border-white/8 h-28"
          />
          <div className="mt-4">
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
            >
              Send Message
            </button>
            {sent && <span className="ml-3 text-sm text-green-400">Sent!</span>}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
