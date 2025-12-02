import React, { useState, useEffect } from 'react';
import { FaHome, FaUser, FaGraduationCap, FaCode, FaBriefcase, FaProjectDiagram, FaEnvelope, FaGithub, FaLinkedin, FaFacebook, FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';

const Home = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [animatedText, setAnimatedText] = useState('');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [visibleItems, setVisibleItems] = useState({
    education: [],
    techstack: [],
    projects: [],
    experience: []
  });

  const fullText = "Hi 👋, I'm Abdullah Adil";
  
  // Typewriter effect for hero text
  useEffect(() => {
    if (activeSection === 'home') {
      setAnimatedText('');
      let index = 0;
      const timer = setInterval(() => {
        if (index < fullText.length) {
          setAnimatedText(fullText.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 100);
      return () => clearInterval(timer);
    }
  }, [activeSection]);

  // Intersection Observer for animations (har baar trigger ho)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = entry.target.id;
            
            // Reset animations jab section visible ho
            if (section === 'education') {
              setVisibleItems(prev => ({ ...prev, education: [] }));
              [0, 1, 2].forEach((index) => {
                setTimeout(() => {
                  setVisibleItems(prev => ({
                    ...prev,
                    education: [...new Set([...prev.education, index])]
                  }));
                }, index * 400);
              });
            }
            
            if (section === 'techstack') {
              setVisibleItems(prev => ({ ...prev, techstack: [] }));
              Array.from({length: 12}, (_, i) => i).forEach((index) => {
                setTimeout(() => {
                  setVisibleItems(prev => ({
                    ...prev,
                    techstack: [...new Set([...prev.techstack, index])]
                  }));
                }, index * 100);
              });
            }
            
            if (section === 'projects') {
              setVisibleItems(prev => ({ ...prev, projects: [] }));
              [0, 1, 2].forEach((index) => {
                setTimeout(() => {
                  setVisibleItems(prev => ({
                    ...prev,
                    projects: [...new Set([...prev.projects, index])]
                  }));
                }, index * 300);
              });
            }
            
            if (section === 'experience') {
              setVisibleItems(prev => ({ ...prev, experience: [] }));
              [0, 1].forEach((index) => {
                setTimeout(() => {
                  setVisibleItems(prev => ({
                    ...prev,
                    experience: [...new Set([...prev.experience, index])]
                  }));
                }, index * 500);
              });
            }
          } else {
            // Section hide hone par reset karo
            const section = entry.target.id;
            if (section === 'education') {
              setVisibleItems(prev => ({ ...prev, education: [] }));
            }
            if (section === 'techstack') {
              setVisibleItems(prev => ({ ...prev, techstack: [] }));
            }
            if (section === 'projects') {
              setVisibleItems(prev => ({ ...prev, projects: [] }));
            }
            if (section === 'experience') {
              setVisibleItems(prev => ({ ...prev, experience: [] }));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Scroll handler for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'education', 'techstack', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (section) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Using FormSubmit service (free email service)
      const formData = new FormData();
      formData.append('name', contactForm.name);
      formData.append('email', contactForm.email);
      formData.append('message', contactForm.message);
      formData.append('_subject', `Portfolio Contact: ${contactForm.name}`);
      formData.append('_captcha', 'false');
      
      const response = await fetch('https://formsubmit.co/muhammadabdullahadil716@gmail.com', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        // Show success message
        setShowSuccessMessage(true);
        
        // Reset form
        setContactForm({ name: '', email: '', message: '' });
        
        // Hide message after 4 seconds
        setTimeout(() => {
          setShowSuccessMessage(false);
        }, 4000);
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error sending message. Please try again.');
    }
  };

  const handleInputChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  const techStack = [
    { name: 'HTML', icon: '📄' },
    { name: 'CSS', icon: '🎨' },
    { name: 'JavaScript', icon: 'JS' },
    { name: 'React', icon: '⚛️' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Express', icon: '🚀' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'REST API', icon: '🔌' },
    { name: 'Git', icon: '📦' },
    { name: 'Bootstrap', icon: '🅱️' },
    { name: 'Tailwind', icon: '🌊' },
    { name: 'npm', icon: '📦' }
  ];

  return (
    <div className={`flex min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'} overflow-x-hidden transition-colors duration-300`}>
      {/* Success Message Popup */}
      {showSuccessMessage && (
        <div className="fixed top-24 right-8 z-50 bg-green-500 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slideInRight">
          <div className="bg-white rounded-full p-1">
            <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="font-semibold">Your Message Sent Successfully</span>
        </div>
      )}

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-blue-500 p-3 rounded-lg text-white"
      >
        {sidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>

      {/* Sidebar Navigation */}
      <div className={`fixed left-0 top-0 h-full ${darkMode ? 'bg-gray-900' : 'bg-white shadow-xl'} p-6 flex flex-col z-40 transition-all duration-300 ${
        sidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full'
      } md:translate-x-0`}>
        {/* Profile Section */}
        <div className="text-center mb-8">
          <div className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-blue-500 overflow-hidden bg-gray-800 transform hover:scale-110 transition duration-300">
            <img 
              src="/Abdullah-image.jpg" 
              alt="Abdullah Adil" 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "https://ui-avatars.com/api/?name=Abdullah+Adil&size=128&background=3b82f6&color=fff";
              }}
            />
          </div>
          <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Abdullah Adil</h2>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Full Stack Developer</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1">
          <ul className="space-y-2">
            {[
              { id: 'home', icon: FaHome, label: 'Home', color: 'orange' },
              { id: 'about', icon: FaUser, label: 'About', color: 'blue' },
              { id: 'education', icon: FaGraduationCap, label: 'Education', color: 'purple' },
              { id: 'techstack', icon: FaCode, label: 'Tech Stack', color: 'pink' },
              { id: 'projects', icon: FaProjectDiagram, label: 'Projects', color: 'purple' },
              { id: 'experience', icon: FaBriefcase, label: 'Work Experience', color: 'green' },
              { id: 'contact', icon: FaEnvelope, label: 'Contact', color: 'purple' }
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavigation(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded transition transform hover:scale-105 ${
                    activeSection === item.id 
                      ? `bg-${item.color}-500 text-white shadow-lg` 
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <item.icon /> {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Dark/Light Mode Toggle */}
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className={`mt-4 w-full ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'} px-4 py-2 rounded flex items-center justify-center gap-2 transition`}
        >
          {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-blue-600" />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      {/* Main Content Area */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-0'} overflow-y-auto`}>
        {/* Home Section */}
        <section id="home" className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-black' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} flex items-center justify-center p-4 md:p-8 transition-colors duration-300`}>
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 min-h-20">
              <span className={`${darkMode ? 'text-yellow-400' : 'text-purple-600'}`}>{animatedText}</span>
              <span className="animate-pulse">|</span>
            </h1>
            <h2 className={`text-2xl md:text-4xl ${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 animate-fadeIn`} style={{animationDelay: '2s'}}>
              Full Stack Developer | <span className={`${darkMode ? 'text-green-400' : 'text-green-600'}`}>MERN</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 animate-fadeIn" style={{animationDelay: '2.5s'}}>
              <a 
                href="mailto:muhammadabdullahadil716@gmail.com?subject=Hire%20Request&body=Hi%20Abdullah,%20I%20would%20like%20to%20discuss%20a%20project%20with%20you."
                className="bg-blue-500 hover:bg-blue-600 px-6 md:px-8 py-3 rounded-full text-lg font-semibold transition transform hover:scale-110 shadow-lg hover:shadow-blue-500/50 text-center"
              >
                Hire Me
              </a>
              <a 
                href="#contact"
                className="bg-orange-500 hover:bg-orange-600 px-6 md:px-8 py-3 rounded-full text-lg font-semibold transition transform hover:scale-110 shadow-lg hover:shadow-orange-500/50 flex items-center justify-center gap-2"
              >
                My Resume <span className="text-2xl">↓</span>
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className={`min-h-screen ${darkMode ? 'bg-white text-black' : 'bg-gray-50 text-gray-900'} p-8 md:p-16 transition-colors duration-300`}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-800 animate-slideInLeft">About me</h2>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="relative animate-slideInLeft" style={{animationDelay: '0.2s'}}>
                <div className="w-full h-64 md:h-96 bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition duration-500">
                  <img 
                    src="/Abdullah-image.jpg" 
                    alt="Abdullah Adil" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "https://ui-avatars.com/api/?name=Abdullah+Adil&size=400&background=3b82f6&color=fff&bold=true";
                    }}
                  />
                </div>
              </div>
              <div className="animate-slideInRight" style={{animationDelay: '0.4s'}}>
                <p className="text-base md:text-lg leading-relaxed mb-6 text-gray-700">
                  Focused and disciplined individual with an A-grade F.A (IT) background, strong religious education as a Hafiz-e-Quran, 
                  and two years of practical experience in web development. Comfortable teaching Quran and Arabic to children. 
                  Reliable, steady, and committed to personal and professional growth.
                </p>
                <div className="space-y-3 text-gray-800">
                  {[
                    { label: 'Name', value: 'Abdullah Adil' },
                    { label: 'Email', value: 'abdullahadil@example.com' },
                    { label: 'Location', value: 'Faisalabad, Punjab, Pakistan' },
                    { label: 'Nationality', value: 'Pakistani' },
                    { label: 'Experience', value: '2+ Years' }
                  ].map((item, index) => (
                    <p key={index} className="flex flex-col sm:flex-row sm:items-start animate-fadeIn" style={{animationDelay: `${0.6 + index * 0.1}s`}}>
                      <strong className="min-w-32">{item.label}:</strong> {item.value}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className={`min-h-screen ${darkMode ? 'bg-gray-50' : 'bg-white'} text-black p-8 md:p-16 transition-colors duration-300`}>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-teal-600 animate-fadeIn">EDUCATION DETAILS</h2>
            
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-300"></div>

              {/* Education Items */}
              {[
                {
                  title: 'BS Software Engineering',
                  institute: 'Virtual University of Pakistan',
                  year: '2023 - Present',
                  side: 'left',
                  badge: '(Continue)'
                },
                {
                  title: 'F.A (Information Technology)',
                  institute: 'Intermediate Board',
                  year: '2020 - 2022',
                  side: 'right',
                  badge: 'A Grade'
                },
                {
                  title: 'Hafiz-e-Quran',
                  institute: 'Islamic Education',
                  year: 'Completed',
                  side: 'left',
                  badge: 'Complete Quran'
                }
              ].map((edu, index) => (
                <div 
                  key={index} 
                  className={`mb-16 flex items-center ${
                    visibleItems.education.includes(index) 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  } transition-all duration-700`}
                >
                  {edu.side === 'left' ? (
                    <>
                      <div className="w-1/2 pr-4 md:pr-12 text-right">
                        <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                          <h3 className="text-xl md:text-2xl font-bold text-teal-600 mb-2">{edu.title}</h3>
                          <p className="text-sm md:text-base text-gray-700 font-semibold">{edu.institute}</p>
                          <p className="text-green-600 font-bold mt-1">{edu.badge}</p>
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white z-10 relative animate-bounce">
                        <FaGraduationCap size={24} />
                      </div>
                      <div className="w-1/2 pl-4 md:pl-12">
                        <p className="text-lg md:text-xl font-semibold text-gray-600">{edu.year}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-1/2 pr-4 md:pr-12 text-right">
                        <p className="text-lg md:text-xl font-semibold text-gray-600">{edu.year}</p>
                      </div>
                      <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center text-white z-10 relative animate-bounce">
                        <FaGraduationCap size={24} />
                      </div>
                      <div className="w-1/2 pl-4 md:pl-12">
                        <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                          <h3 className="text-xl md:text-2xl font-bold text-teal-600 mb-2">{edu.title}</h3>
                          <p className="text-sm md:text-base text-gray-700 font-semibold">{edu.institute}</p>
                          <p className="text-green-600 font-bold mt-1">{edu.badge}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="techstack" className={`min-h-screen ${darkMode ? 'bg-white' : 'bg-gray-50'} text-black p-8 md:p-16 transition-colors duration-300`}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-teal-600 animate-fadeIn">TECHNOLOGIES STACK</h2>
            <p className="text-center text-gray-600 mb-12 text-sm md:text-lg animate-fadeIn" style={{animationDelay: '0.2s'}}>
              Including programming Languages, frameworks, databases, front-end and back-end tools, and APIs
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {techStack.map((tech, index) => (
                <div 
                  key={index} 
                  className={`bg-gray-50 p-4 md:p-6 rounded-xl text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border border-gray-200 ${
                    visibleItems.techstack.includes(index) 
                      ? 'opacity-100 scale-100' 
                      : 'opacity-0 scale-50'
                  }`}
                >
                  <div className="text-3xl md:text-4xl mb-3">{tech.icon}</div>
                  <h3 className="text-sm md:text-lg font-semibold text-gray-800">{tech.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className={`min-h-screen ${darkMode ? 'bg-gray-50' : 'bg-white'} text-black p-8 md:p-16 transition-colors duration-300`}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-teal-600 animate-fadeIn">TOP RECENT PROJECTS</h2>
            <p className="text-center text-gray-600 mb-12 max-w-4xl mx-auto text-sm md:text-base">
              Here are some of my recent projects showcasing MERN stack development, authentication systems, and full-stack applications.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {[
                { name: 'NoorAuth', desc: 'OTP Authentication System', color: 'from-blue-400 to-blue-600', tags: ['React', 'Node.js', 'MongoDB'] },
                { name: 'MERN Task App', desc: 'Task Management System', color: 'from-purple-400 to-purple-600', tags: ['MERN', 'REST API', 'Express'] },
                { name: 'Shopping App', desc: 'E-commerce Platform', color: 'from-green-400 to-green-600', tags: ['React', 'MongoDB', 'Node'] }
              ].map((project, index) => (
                <div 
                  key={index}
                  className={`relative group ${
                    visibleItems.projects.includes(index) 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-20'
                  } transition-all duration-700`}
                >
                  <div className={`bg-white rounded-lg overflow-hidden shadow-lg transform ${
                    index === 0 ? 'rotate-3' : index === 1 ? '-rotate-3' : 'rotate-2'
                  } group-hover:rotate-0 transition-all duration-500 hover:shadow-2xl`}>
                    <div className={`h-48 md:h-64 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                      <div className="text-center p-4 md:p-6">
                        <h3 className="text-white text-xl md:text-2xl font-bold mb-2">{project.name}</h3>
                        <p className="text-white text-xs md:text-sm opacity-90">{project.desc}</p>
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="inline-block bg-yellow-400 text-yellow-900 px-2 md:px-3 py-1 rounded-full text-xs font-semibold mr-2">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 font-semibold transition transform hover:scale-105">
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work Experience Section */}
        <section id="experience" className={`min-h-screen ${darkMode ? 'bg-gray-100' : 'bg-gray-50'} text-black p-8 md:p-16 transition-colors duration-300`}>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-gray-800 animate-fadeIn">WORK EXPERIENCE</h2>
            
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-300"></div>

              {[
                {
                  title: 'Full Stack Developer',
                  company: 'Freelance / Self Learning',
                  year: '2023 - Present',
                  desc: 'MERN Stack development, REST APIs, database handling, and building complete web applications.',
                  side: 'left'
                },
                {
                  title: 'Quran & Arabic Teacher',
                  company: 'Local Community',
                  year: '2020 - 2022',
                  desc: 'Teaching children basic Arabic reading, Quran recitation, and Islamic education with patience and dedication.',
                  side: 'right'
                }
              ].map((exp, index) => (
                <div 
                  key={index}
                  className={`mb-16 flex items-center ${
                    visibleItems.experience.includes(index) 
                      ? 'opacity-100 translate-x-0' 
                      : `opacity-0 ${exp.side === 'left' ? '-translate-x-20' : 'translate-x-20'}`
                  } transition-all duration-700`}
                >
                  {exp.side === 'left' ? (
                    <>
                      <div className="w-1/2 pr-4 md:pr-12 text-right">
                        <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">{exp.title}</h3>
                          <p className="text-sm md:text-base text-gray-600 font-semibold">{exp.company}</p>
                          <p className="text-gray-500 mt-3 text-xs md:text-sm">{exp.desc}</p>
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white z-10 relative animate-pulse">
                        <FaBriefcase size={20} />
                      </div>
                      <div className="w-1/2 pl-4 md:pl-12">
                        <p className="text-lg md:text-xl font-semibold text-gray-600">{exp.year}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-1/2 pr-4 md:pr-12 text-right">
                        <p className="text-lg md:text-xl font-semibold text-gray-600">{exp.year}</p>
                      </div>
                      <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white z-10 relative animate-pulse">
                        <FaBriefcase size={20} />
                      </div>
                      <div className="w-1/2 pl-4 md:pl-12">
                        <div className="bg-white p-4 md:p-6 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">{exp.title}</h3>
                          <p className="text-sm md:text-base text-gray-600 font-semibold">{exp.company}</p>
                          <p className="text-gray-500 mt-3 text-xs md:text-sm">{exp.desc}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className={`min-h-screen ${darkMode ? 'bg-white' : 'bg-gray-100'} text-black p-8 md:p-16 transition-colors duration-300`}>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg p-8 md:p-12 flex items-center justify-center animate-scaleIn">
                <div className="text-center">
                  <div className="text-6xl md:text-8xl mb-4 animate-bounce">📧</div>
                  <h3 className="text-white text-2xl md:text-3xl font-bold">CONTACT US</h3>
                </div>
              </div>

              <div className="animate-slideInRight">
                <div className="mb-6 text-center">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">Contact With</h3>
                  <div className="flex gap-4 justify-center">
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 transition transform hover:scale-125">
                      <FaLinkedin size={32} />
                    </a>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-900 transition transform hover:scale-125">
                      <FaGithub size={32} />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-600 transition transform hover:scale-125">
                      <FaFacebook size={32} />
                    </a>
                  </div>
                  <p className="text-gray-600 mt-4">OR</p>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-4 md:space-y-6">
                  <input 
                    type="text"
                    name="name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                    placeholder="Enter your Name" 
                    required
                    className="w-full p-3 md:p-4 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none transition"
                  />
                  <input 
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleInputChange}
                    placeholder="Enter Your Email Address" 
                    required
                    className="w-full p-3 md:p-4 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none transition"
                  />
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleInputChange}
                    placeholder="Write your message" 
                    rows="5" 
                    required
                    className="w-full p-3 md:p-4 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none resize-none transition"
                  ></textarea>
                  <button 
                    type="submit"
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 md:py-4 rounded-lg font-semibold transition transform hover:scale-105 text-base md:text-lg shadow-lg"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              </div>
            </div>

            <div className="mt-12 md:mt-16 text-center animate-fadeIn">
              <p className="text-sm md:text-base text-gray-600">
                Made with ❤️ by Abdullah Adil © 2024
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;