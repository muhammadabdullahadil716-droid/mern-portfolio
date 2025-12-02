import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const { name, email, subject, message } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!name || !email || !subject || !message) {
      toast.error('Please fill all fields');
      return;
    }

    if (message.length < 10) {
      toast.error('Message must be at least 10 characters');
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post('/api/contact', formData);
      toast.success(data.message || 'Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to send message. Please try again.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-white mb-4">
          Get In <span className="text-blue-500">Touch</span>
        </h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">
                Contact Information
              </h3>
              <p className="text-gray-400 mb-8">
                Feel free to reach out through any of these channels. I'm always open to discussing new projects and opportunities.
              </p>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 p-3 rounded-lg">
                <FaEnvelope className="text-white text-xl" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-1">Email</h3>
                <a 
                  href="mailto:your.email@example.com"
                  className="text-gray-400 hover:text-blue-500 transition"
                >
                  your.email@example.com
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 p-3 rounded-lg">
                <FaPhone className="text-white text-xl" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-1">Phone</h3>
                <a 
                  href="tel:+923001234567"
                  className="text-gray-400 hover:text-blue-500 transition"
                >
                  +92 300 1234567
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-blue-500 p-3 rounded-lg">
                <FaMapMarkerAlt className="text-white text-xl" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-1">Location</h3>
                <p className="text-gray-400">Faisalabad, Punjab, Pakistan</p>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-gray-800 p-6 rounded-lg">
              <h4 className="text-white font-semibold mb-3">Available For</h4>
              <ul className="text-gray-400 space-y-2">
                <li>✓ Freelance Projects</li>
                <li>✓ Full-time Opportunities</li>
                <li>✓ Collaboration</li>
                <li>✓ Consulting</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2 font-medium">
              Abdullah Adil
              </label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Your Email *
              </label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={subject}
                onChange={handleChange}
                placeholder="Project Inquiry"
                required
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Your Message *
              </label>
              <textarea
                name="message"
                value={message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows="5"
                required
                minLength="10"
                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
              ></textarea>
              <p className="text-gray-500 text-sm mt-1">
                Minimum 10 characters
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                'Sending...'
              ) : (
                <>
                  <FaPaperPlane className="mr-2" /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;