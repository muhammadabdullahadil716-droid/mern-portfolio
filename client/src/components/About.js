import React from 'react';
import { FaCode, FaServer, FaDatabase, FaLaptopCode } from 'react-icons/fa';

const About = () => {
  const skills = [
    {
      icon: <FaCode />,
      title: 'Frontend Development',
      description: 'React.js, HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap',
    },
    {
      icon: <FaServer />,
      title: 'Backend Development',
      description: 'Node.js, Express.js, RESTful APIs, JWT Authentication',
    },
    {
      icon: <FaDatabase />,
      title: 'Database Management',
      description: 'MongoDB, Mongoose, MySQL, PostgreSQL, Database Design',
    },
    {
      icon: <FaLaptopCode />,
      title: 'Tools & Others',
      description: 'Git, GitHub, VS Code, Postman, npm, Deployment',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          About <span className="text-blue-500">Me</span>
        </h2>

        {/* About Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Side - Text */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-4">
              I'm a Full Stack Developer
            </h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Passionate about creating innovative web applications using modern technologies. 
              I specialize in the MERN stack (MongoDB, Express.js, React.js, Node.js) and love 
              building user-friendly, scalable solutions that make a difference.
            </p>
            <p className="text-gray-400 mb-4 leading-relaxed">
              With experience in both frontend and backend development, I can handle everything 
              from designing beautiful user interfaces to building robust server-side applications 
              and database management.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I'm always eager to learn new technologies and take on challenging projects that 
              push my skills to the next level. Let's build something amazing together!
            </p>
          </div>

          {/* Right Side - Info Cards */}
          <div className="space-y-4">
            <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition">
              <p className="text-gray-400">
                <span className="text-white font-semibold">Name:</span> H.Abdullah Adil
              </p>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition">
              <p className="text-gray-400">
                <span className="text-white font-semibold">Email:</span> muhammadabdullahadil716
              </p>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition">
              <p className="text-gray-400">
                <span className="text-white font-semibold">Location:</span> Faisalabad, Punjab, Pakistan
              </p>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition">
              <p className="text-gray-400">
                <span className="text-white font-semibold">Experience:</span> 2+ Years
              </p>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition">
              <p className="text-gray-400">
                <span className="text-white font-semibold">Projects Completed:</span> 15+
              </p>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <h3 className="text-3xl font-bold text-center text-white mb-8">
          My <span className="text-blue-500">Expertise</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="bg-gray-800 p-6 rounded-lg text-center hover:bg-gray-700 transition transform hover:-translate-y-2"
            >
              <div className="text-blue-500 text-4xl mb-4 flex justify-center">
                {skill.icon}
              </div>
              <h4 className="text-white font-bold text-xl mb-3">{skill.title}</h4>
              <p className="text-gray-400 text-sm">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;