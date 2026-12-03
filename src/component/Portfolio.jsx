import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  FaCode, FaAward, FaCubes, FaHtml5, FaCss3Alt, FaJsSquare,
  FaReact, FaBootstrap, FaFileAlt, FaDownload, FaEnvelope,
  FaPhone, FaGithub, FaLinkedin, FaGlobe, FaBriefcase,
  FaGraduationCap, FaTools,
  FaCertificate
} from 'react-icons/fa';
import { SiTailwindcss, SiMysql, SiPython, SiDjango, SiSpringboot } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';

const PortfolioShowcase = () => {
  const portref = useRef(null);
  const portinview = useInView(portref, { once: false });
  const [activeTab, setActiveTab] = useState('projects');

  const techStack = [
    { name: 'HTML', icon: <FaHtml5 className="text-orange-500" />, level: 'Advanced' },
    { name: 'CSS', icon: <FaCss3Alt className="text-blue-500" />, level: 'Advanced' },
    { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-400" />, level: 'Advanced' },
    { name: 'React', icon: <FaReact className="text-cyan-400" />, level: 'Intermediate' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-500" />, level: 'Advanced' },
    { name: 'Bootstrap', icon: <FaBootstrap className="text-green-500" />, level: 'Intermediate' },
    { name: 'MySQL', icon: <SiMysql className="text-blue-400" />, level: 'Intermediate' },
    { name: 'Python', icon: <SiPython className="text-blue-600" />, level: 'Intermediate' },
    { name: 'Django', icon: <SiDjango className="text-green-600" />, level: 'Intermediate' },
    { name: 'Java', icon: <FaJava className="text-red-500" />, level: 'Intermediate' },
    { name: 'Spring Boot', icon: <SiSpringboot className="text-green-500" />, level: 'Intermediate' },
  ];

  const projects = [

    {
      id: 1,
      image: './images/Capture-agro1.PNG',
      title: 'FEMAGRO – AGRICULTURE PLATFORM',
      description: 'A deployed agriculture education and marketplace platform with farming resources, crop and livestock information, seller management, product enquiries, and cloud media storage.',
      githubUrl: 'https://github.com/walepython/FemAgro_project',
      liveUrl: 'https://femagro-project.onrender.com',
      tags: ['Python', 'Django', 'PostgreSQL', 'JavaScript', 'Cloudinary'],
      badge: 'Featured',
    },
    
    {
      id: 2,
      image: './images/EMS-image.PNG',
      title: 'EMPLOYEE MANAGEMENT SYSTEM',
      description: 'A full-stack employee management platform with role-based authentication, employee and department CRUD operations, and automated salary calculation based on years of experience.',
      githubUrl: 'https://github.com/walepython/Employee-java-backend',
      liveUrl: 'https://employee-java-frontend.vercel.app/',
      tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
      badge: '🆕 Latest',
    },
    
    {
      id: 3,
      image: './images/Capture-inventory.PNG',
      title: 'INVENTORY MANAGEMENT SYSTEM',
      description: 'A full-stack inventory management system with JWT authentication, product tracking, supplier management, incoming/outgoing orders, and role-based staff access control.',
      githubUrl: 'https://github.com/walepython/Inventrory-management-system',
      liveUrl: 'https://soft-torrone-c5a63b.netlify.app',
      tags: ['Java', 'Spring Boot', 'React', 'MySQL', 'JWT'],
     
    },
    {
      id: 4,
      image: './images/Capture3.PNG',
      title: 'FRAME VENDOR',
      description: 'A full-featured e-commerce website for frame paints with intuitive shopping experience and modern UI.',
      githubUrl: 'https://github.com/walepython/FrameProjectApp',
      liveUrl: 'https://frame-project-app.vercel.app/',
      tags: ['React', 'Tailwind CSS', 'HTML'],
    },
    {
      id: 5,
      image: './images/Capture4.PNG',
      title: 'POULTRY PLAN',
      description: 'A recreation of the Poultry Plan app with clean UI and responsive layout.',
      githubUrl: 'https://github.com/walepython/poultry-project',
      liveUrl: 'https://poultry-project-bkd7.vercel.app',
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 6,
      image: './images/Capture5.PNG',
      title: 'SWEETLIFE',
      description: 'A movie streaming app where users can watch local and foreign films with a clean, intuitive interface.',
      githubUrl: 'https://github.com/walepython/my-movie-project',
      liveUrl: 'https://my-movie-project-ljng.vercel.app',
      tags: ['React', 'Tailwind CSS', 'HTML'],
    },
    {
      id: 7,
      image: './images/Capture2.PNG',
      title: 'ROCKY NAIJA',
      description: 'A full-stack event management app that lets users explore and register for events with a smooth and interactive experience.',
      githubUrl: 'https://github.com/walepython/First-Event-project',
      liveUrl: 'https://web-production-dc5f.up.railway.app/',
      tags: ['Python', 'Django', 'SQL'],
    },

    {
      id: 8,
      image: './images/Capture1.PNG',
      title: 'FOOD & BEVERAGE',
      description: 'A full-stack e-commerce platform for food products with dynamic pricing, shopping cart, and vendor management.',
      githubUrl: 'https://github.com/walepython/Food-Beverage',
      liveUrl: 'https://waminisce.pythonanywhere.com/page/index/',
      tags: ['Python', 'Django', 'SQL'],
    },
  ];

  const certificates = [
    { id: 1, title: 'Responsive Web Design', issuer: 'freeCodeCamp', icon: '🎓' },
    { id: 2, title: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp', icon: '⚡' },
    { id: 3, title: 'N.C.E – Nigeria Certificate In Education', issuer: 'Osun State College of Education', icon: <FaCertificate/> },
    { id: 4, title: 'Smart Professional-Python Web Application Development', issuer: 'Aptech Computer Education, Osogbo ', icon:<FaCertificate/> },
  ];

  const tabs = [
    { id: 'projects', label: 'Projects', icon: <FaCode /> },
    { id: 'certs', label: 'Certificates', icon: <FaAward /> },
    { id: 'tech', label: 'Tech Stack', icon: <FaCubes /> },
    { id: 'resume', label: 'Resume', icon: <FaFileAlt /> },
  ];

  const tabContentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
  };

  const gridItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.05 },
    }),
  };

  const renderContent = () => {
    switch (activeTab) {

      case 'projects':
        return (
          <div className="text-center p-10 bg-gray-900/50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-900/70 backdrop-blur-sm border border-gray-800 rounded-xl p-5 flex flex-col items-center justify-center transform hover:-translate-y-2 transition-transform duration-300"
                >
                  {project.badge && (
                    <span className="self-end mb-2 text-xs px-2 py-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full">
                      {project.badge}
                    </span>
                  )}
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="w-32 h-32 object-cover rounded-lg mb-4" />
                  ) : (
                    <div className="w-32 h-32 bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-gray-700 rounded-lg mb-4 flex items-center justify-center">
                      <span className="text-4xl">📦</span>
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-gray-200 mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-400 text-center mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4 justify-center">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-xs">{tag}</span>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-auto">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm text-white transition-colors flex items-center gap-2">
                      <FaGithub /> GitHub
                    </a>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm text-white transition-colors flex items-center gap-2">
                      <FaGlobe /> Live Demo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'certs':
        return (
          <div className="p-6 bg-gray-900/50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {certificates.map((cert) => (
                <div key={cert.id}
                  className="bg-gray-900/70 border border-gray-800 rounded-xl p-6 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
                  <div className="text-5xl mb-4">{cert.icon}</div>
                  <h3 className="text-md font-semibold text-gray-200 mb-2">{cert.title}</h3>
                  <p className="text-sm text-purple-400">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'tech':
        return (
          <motion.div className="flex flex-col flex-wrap lg:w-[60%] lg:items-center sm:flex-col md:flex-row justify-center lg:flex-row gap-6 m-auto lg:gap-10">
            {techStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                className="bg-gray-900/70 backdrop-blur-sm border border-gray-800 rounded-xl p-5 flex flex-col md:flex-col items-center lg:w-[200px] justify-center cursor-pointer hover:-translate-y-2 transition-transform duration-300"
                custom={i}
                initial="hidden"
                animate="visible"
                variants={gridItemVariants}
              >
                <div className="text-5xl">{tech.icon}</div>
                <p className="text-md font-semibold text-gray-200">{tech.name}</p>
                <span className={`text-xs mt-1 px-2 py-0.5 rounded-full ${
                  tech.level === 'Advanced' ? 'bg-green-600/20 text-green-400' :
                  tech.level === 'Intermediate' ? 'bg-blue-600/20 text-blue-400' :
                  'bg-yellow-600/20 text-yellow-400'
                }`}>{tech.level}</span>
              </motion.div>
            ))}
          </motion.div>
        );

      case 'resume':
        return (
          <div className="max-w-4xl mx-auto">
            {/* Download Button */}
            <div className="flex justify-center mb-8">
              <a
                href="./Onidare_Adewale_CV.pdf"
                download="./Onidare_Adewale_CV.pdf"
                className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-full text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/25"
              >
                <FaDownload className="text-xl" />
                Download CV
              </a>
            </div>

            {/* CV Preview Card */}
            <div className="bg-gray-900/70 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden">

              {/* Header */}
              <div className="bg-gradient-to-r from-purple-900/60 to-blue-900/60 p-8 text-center border-b border-gray-800">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4">
                  OA
                </div>
                <h2 className="text-2xl font-bold text-white">ONIDARE ADEWALE OLUWAFEMI</h2>
                <p className="text-purple-400 mt-1">Full-Stack Web Developer</p>
                <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm text-gray-400">
                  <a href="mailto:onidareadewaleoluwafemi69@gmail.com" className="flex items-center gap-1 hover:text-purple-400 transition-colors">
                    <FaEnvelope /> onidareadewaleoluwafemi69@gmail.com
                  </a>
                  <span className="flex items-center gap-1">
                    <FaPhone /> +2348138303357
                  </span>
                  <a href="https://github.com/walepython" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-purple-400 transition-colors">
                    <FaGithub /> walepython
                  </a>
                  <a href="https://myportfolio-flame-psi-88.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-purple-400 transition-colors">
                    <FaGlobe /> Portfolio
                  </a>
                </div>
              </div>

              <div className="p-8 space-y-8">

                {/* Summary */}
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
                    <span className="w-8 h-8 rounded-lg bg-purple-600/30 flex items-center justify-center text-purple-400"><FaFileAlt /></span>
                    Professional Summary
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed pl-10">
                  Junior full-stack developer completing an Advanced Diploma in Software Engineering, with seven deployed projects built on
                  Java Spring Boot, React and Django. Builds REST APIs with JWT and role-based authentication, designs relational databases,
                  and containerises apps with Docker for cloud deployment. Uses AI-assisted tools such as Claude Code and ChatGPT to build,
                  debug and test faster. Seeking an entry-level developer role.
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
                    <span className="w-8 h-8 rounded-lg bg-blue-600/30 flex items-center justify-center text-blue-400"><FaTools /></span>
                    Technical Skills
                  </h3>
                  <div className="pl-10 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    {[
                      { label: 'Frontend', value: 'HTML5, CSS3, Tailwind CSS, Bootstrap, JavaScript (ES6+), React.js' },
                      { label: 'Backend', value: 'Python, Django, Java, Spring Boot, REST API, JWT Auth' },
                      { label: 'Database', value: 'MySQL, Aiven Cloud MySQL' },
                      { label: 'Concepts', value: 'MVC, Spring Security, JPA/Hibernate, API Integration, Responsive Web Design' },
                      { label: 'Tools', value: 'VS Code, IntelliJ IDEA, Postman, Git & GitHub, Docker, Render, Vercel, Netlify' },
                    ].map((skill) => (
                      <div key={skill.label} className="bg-gray-800/50 rounded-lg p-3">
                        <span className="text-purple-400 font-medium">{skill.label}: </span>
                        <span className="text-gray-400">{skill.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                    <span className="w-8 h-8 rounded-lg bg-green-600/30 flex items-center justify-center text-green-400"><FaBriefcase /></span>
                    Professional Experience
                  </h3>
                  <div className="pl-10 space-y-4">
                    {[
                      {
                        role: 'Front-End Developer',
                        company: 'TechNova Solutions, Lagos',
                        period: 'June 2024 – September 2024',
                        points: [
                          'Developed interactive web pages using React.js and Tailwind CSS',
                          'Collaborated with backend engineers to consume REST APIs',
                          'Optimized website performance, reducing load time by 40%',
                          'Used Git and GitHub for version control and team collaboration',
                        ],
                      },
                      {
                        role: 'Junior Web Developer (Intern)',
                        company: 'SoftDev Inc., Remote',
                        period: 'Jan 2024 – May 2024',
                        points: [
                          'Assisted in developing landing pages and responsive UI components',
                          'Fixed bugs and improved UI/UX of client websites',
                          'Participated in Agile/Scrum team meetings and task reviews',
                        ],
                      },
                    ].map((exp, i) => (
                      <div key={i} className="bg-gray-800/40 rounded-xl p-4 border-l-2 border-purple-500">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                          <h4 className="font-semibold text-white">{exp.role}</h4>
                          <span className="text-xs text-purple-400 bg-purple-400/10 px-2 py-1 rounded-full">{exp.period}</span>
                        </div>
                        <p className="text-sm text-blue-400 mb-2">{exp.company}</p>
                        <ul className="space-y-1">
                          {exp.points.map((point, j) => (
                            <li key={j} className="text-sm text-gray-400 flex items-start gap-2">
                              <span className="text-purple-500 mt-1">•</span> {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Featured Projects */}
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                    <span className="w-8 h-8 rounded-lg bg-purple-600/30 flex items-center justify-center text-purple-400"><FaCode /></span>
                    Featured Projects
                  </h3>
                  <div className="pl-10 space-y-4">
                    {[
                      {
                        title: 'FemAgro – Agriculture Education & Marketplace Platform',
                        period: '2026',
                        tech: 'Python · Django · PostgreSQL · JavaScript · Cloudinary · Render',
                        liveUrl: 'https://femagro-project.onrender.com',
                        githubUrl: 'https://github.com/walepython/FemAgro_project',
                        points: [
                          'Built and deployed an agriculture platform featuring farming guides, crop and livestock information, and agricultural technology content',
                          'Developed a marketplace workflow with seller registration, admin approval, product listings, and customer enquiries',
                          'Created seller and administrative dashboards for managing listings, approvals, and enquiries',
                          'Configured Cloudinary for cloud-based media storage and PostgreSQL for production data',
                          'Implemented a Paystack donation workflow with transaction verification and webhook handling in test mode',
                        ],
                      },
                      {
                        title: 'Inventory Management System',
                        period: '2025 – Present',
                        tech: 'Java · Spring Boot · React.js · MySQL · JWT · Docker · Render',
                        liveUrl: 'https://inventrory-management-system-2.onrender.com',
                        githubUrl: 'https://github.com/walepython/Inventrory-management-system',
                        points: [
                          'Built a full-stack inventory system with Java Spring Boot REST API and React.js frontend',
                          'Implemented JWT-based authentication with Spring Security for role-based access control',
                          'Designed MySQL database with JPA/Hibernate ORM for products, categories, suppliers, and orders',
                          'Deployed backend on Render with Docker and Aiven-hosted cloud MySQL database',
                          'Integrated file upload system for product images with local storage service',
                        ],
                      },

                      {
                        title: 'Employee Management System',
                        period: '2026',
                        tech: 'Java · Spring Boot · React.js · PostgreSQL · Docker · Render',
                        liveUrl: 'https://employee-java-frontend.vercel.app/',
                        githubUrl: 'https://github.com/walepython/Employee-java-backend',
                        points: [
                          'Built a full-stack employee management system with Java Spring Boot REST API and React.js frontend',
                          'Implemented BCrypt-hashed authentication with Spring Security for role-based access control (Admin/User)',
                          'Designed PostgreSQL database with JPA/Hibernate ORM for employees, departments, and users',
                          'Deployed backend on Render with Docker and Aiven-hosted cloud PostgreSQL database',
                          'Automated salary and tax calculation based on years of experience',
                        ],
                      },

                      {
                        title: 'Food & Beverage E-Commerce Platform',
                        period: '2024',
                        tech: 'Python · Django · MySQL · JavaScript · HTML/CSS',
                        liveUrl: 'https://waminisce.pythonanywhere.com/page/index/',
                        githubUrl: 'https://github.com/walepython/Food-Beverage',
                        points: [
                          'Developed a full-featured e-commerce platform with dynamic pricing and shopping cart',
                          'Implemented user authentication, product reviews, and inventory management',
                          'Deployed on PythonAnywhere with CI/CD pipeline using Git',
                        ],
                      },
                      {
                        title: 'SWEETLIFE – Movie Streaming App',
                        period: '2024',
                        tech: 'React.js · Tailwind CSS',
                        liveUrl: 'https://my-movie-project-ljng.vercel.app',
                        githubUrl: 'https://github.com/walepython/my-movie-project',
                        points: [
                          'Built a responsive React-based movie streaming platform for local and international films',
                          'Implemented smooth navigation and modern UI with Tailwind CSS',
                        ],
                      },
                    ].map((proj, i) => (
                      <div key={i} className="bg-gray-800/40 rounded-xl p-4 border-l-2 border-blue-500">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-1">
                          <h4 className="font-semibold text-white">{proj.title}</h4>
                          <span className="text-xs text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full">{proj.period}</span>
                        </div>
                        <p className="text-xs text-purple-400 mb-2">{proj.tech}</p>
                        <ul className="space-y-1 mb-3">
                          {proj.points.map((point, j) => (
                            <li key={j} className="text-sm text-gray-400 flex items-start gap-2">
                              <span className="text-blue-500 mt-1">•</span> {point}
                            </li>
                          ))}
                        </ul>
                        <div className="flex gap-3">
                          <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer"
                            className="text-xs px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-lg text-white flex items-center gap-1 transition-colors">
                            <FaGithub /> GitHub
                          </a>
                          <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer"
                            className="text-xs px-3 py-1 bg-blue-600/30 hover:bg-blue-600/50 rounded-lg text-blue-400 flex items-center gap-1 transition-colors">
                            <FaGlobe /> Live Demo
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                    <span className="w-8 h-8 rounded-lg bg-yellow-600/30 flex items-center justify-center text-yellow-400"><FaGraduationCap /></span>
                    Education
                  </h3>
                  <div className="pl-10 space-y-3">
                    {[
                      { degree: 'Advance Diploma in Software Engineering (ADSE)', school: 'Aptech Computer Education, Osogbo', status: 'In Progress' },
                      { degree: '	Smart Professional-Python Web Application Development', school: 'Aptech Computer Education, Osogbo', status: 'November 2025' },
                      { degree: 'National Certificate In Education (Economics & Mathematics)', school: 'Osun State College of Education, Ila Orangun', status: 'June 2018' },
                    ].map((edu, i) => (
                      <div key={i} className="bg-gray-800/40 rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between">
                        <div>
                          <p className="text-white font-medium text-sm">{edu.degree}</p>
                          <p className="text-gray-400 text-xs mt-1">{edu.school}</p>
                        </div>
                        <span className="text-xs text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-full mt-2 md:mt-0 self-start md:self-center whitespace-nowrap">
                          {edu.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="portfolio" className="relative bg-black text-white py-5 mb:py-8">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-1/2 z-10 bg-gradient-to-b from-purple-900/30 to-transparent opacity-60" />

      <div className="container mx-auto px-6 relative z-20">
        <motion.div
          ref={portref}
          initial={{ opacity: 0, y: 100 }}
          animate={portinview ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', stiffness: 30, duration: 0.6, damping: 15 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent mb-4">
            Portfolio Showcase
          </h2>
          <p className="text-gray-400 text-lg">
            Explore my journey through projects, certifications, and technical expertise. Each section represents a milestone in my continuous learning path.
          </p>
        </motion.div>

        {/* Tab Buttons */}
        <motion.div
          ref={portref}
          initial={{ opacity: 0, x: -100 }}
          animate={portinview ? { opacity: 1, x: 0 } : {}}
          transition={{ type: 'spring', stiffness: 30, duration: 0.6, damping: 15 }}
          className="lg:w-[900px] mx-auto mb-10 p-2 bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-full flex items-center justify-between gap-4"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-1/4 flex items-center justify-center gap-2 py-3 px-4 flex-col rounded-full text-sm font-medium transition-colors duration-300 relative ${
                activeTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full z-0"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.icon}</span>
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={tabContentVariants}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default PortfolioShowcase;
