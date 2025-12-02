import React from 'react';

const Skills = () => {
  const skillsList = [
    { name: 'React.js', level: 90, color: 'bg-blue-500' },
    { name: 'Node.js', level: 85, color: 'bg-green-500' },
    { name: 'MongoDB', level: 80, color: 'bg-green-600' },
    { name: 'Express.js', level: 85, color: 'bg-gray-500' },
    { name: 'JavaScript (ES6+)', level: 90, color: 'bg-yellow-500' },
    { name: 'HTML5 & CSS3', level: 95, color: 'bg-orange-500' },
    { name: 'Tailwind CSS', level: 88, color: 'bg-cyan-500' },
    { name: 'Git & GitHub', level: 85, color: 'bg-red-500' },
  ];

  const additionalSkills = [
    'Redux', 'REST APIs', 'JWT', 'Postman', 'VS Code', 
    'npm', 'Mongoose', 'Bcrypt', 'Multer', 'Nodemailer',
    'React Router', 'Axios', 'Context API', 'Responsive Design'
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center text-white mb-4">
          Technical <span className="text-blue-500">Skills</span>
        </h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Here are the technologies and tools I work with to create amazing web applications
        </p>

        {/* Skills Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skillsList.map((skill, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-white font-semibold text-lg">{skill.name}</span>
                <span className="text-gray-400 font-medium">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className={`${skill.color} h-full rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center text-white mb-8">
            Other <span className="text-blue-500">Technologies</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {additionalSkills.map((tech, index) => (
              <span
                key={index}
                className="bg-gray-700 text-white px-6 py-3 rounded-full hover:bg-blue-500 transition transform hover:scale-105 cursor-default shadow-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Learning Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Currently <span className="text-blue-500">Learning</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full shadow-lg">
              TypeScript
            </span>
            <span className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-full shadow-lg">
              Next.js
            </span>
            <span className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-3 rounded-full shadow-lg">
              GraphQL
            </span>
            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-full shadow-lg">
              Docker
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;