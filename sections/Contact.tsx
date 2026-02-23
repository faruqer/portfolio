"use client"

import type React from "react"

import { useState } from "react"
import "../styles/contact.css"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: '', email: '', message: '' });
        }, 3000);
      } else {
        console.error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <section id="contact" className="contact fade-in-up">
      <div className="contact-container">
        <div className="section-header fade-in-up">
          <h2>Let's Work Together</h2>
          <p>Have a project in mind or need any help? Let's talk about it.</p>
        </div>

        <div className="contact-content">
          <div className="contact-info fade-in-up">
            <div className="info-item">
              <h3>Email</h3>
              <a href="mailto:osamafaruq4444@gmail.com">osamafaruq4444@gmail.com</a>
            </div>
            <div className="info-item">
              <h3>Social</h3>
              <div className="social-links">
                <a href="https://github.com/faruqer" aria-label="GitHub">
                  GitHub
                </a>
                <a href="https://github.com/faruqer" aria-label="LinkedIn">
                  LinkedIn
                </a>
                <a href="https://github.com/faruqer" aria-label="Twitter">
                  Twitter
                </a>
              </div>
            </div>
            <div className="info-item">
              <h3>Available For</h3>
              <ul>
                <li>Full-time Positions</li>
                <li>Part-time Positions</li>
                <li>Remote Positions</li>
                <li>Freelance Projects</li>
                <li>Consultations</li>
              </ul>
            </div>
          </div>

          <form className="contact-form fade-in-up" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your idea..."
                rows={5}
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Send Message →
            </button>

            {submitted && (
              <div className="success-message">✓ Message sent successfully! I'll get back to you soon.</div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
