import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fadeIn">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Hi, I'm <span className="text-blue-500">Abdullah Adil</span>
          </h1>
          
          {/* Subtitle */}
          <h2 className="text-2xl md:text-4xl text-gray-300 mb-6">
            Full Stack MERN Developer
          </h2>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            Building innovative web applications with modern technologies. 
            Passionate about creating user-friendly and scalable solutions 
            using React, Node.js, MongoDB, and Express.
          </p>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-8">
            <a 
              href="https://github.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-3xl text-white hover:text-blue-500 transition transform hover:scale-110"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a 
              href="https://linkedin.com/in/yourprofile" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-3xl text-white hover:text-blue-500 transition transform hover:scale-110"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a 
              href="https://twitter.com/yourhandle" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-3xl text-white hover:text-blue-500 transition transform hover:scale-110"
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>
            <a 
              href="mailto:your.email@example.com" 
              className="text-3xl text-white hover:text-blue-500 transition transform hover:scale-110"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#projects" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105 shadow-lg"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="bg-transparent border-2 border-blue-500 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Contact Me
            </a>
            <a 
              href="/resume.pdf" 
              download
              className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Download CV
            </a>
          </div>

          {/* Scroll Down Indicator */}
          <div className="mt-16 animate-bounce">
            <a href="#about" className="text-gray-400 hover:text-blue-500 transition">
              <svg 
                className="w-6 h-6 mx-auto" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M19 14l-7 7m0 0l-7-7m7 7V3" 
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;