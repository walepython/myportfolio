import React, { useState } from 'react';
import { motion, AnimatePresence ,useInView} from 'framer-motion';
import { FaCode, FaAward, FaCubes, FaHtml5, FaCss3Alt, FaJsSquare, FaReact,  FaBootstrap } from 'react-icons/fa';
import { SiTailwindcss, SiMysql, SiPython, SiDjango, SiJavascript } from 'react-icons/si';
import { useRef } from 'react';


const PortfolioShowcase = () => {
  const portref = useRef(null)
  const portinview = useInView(portref,{once:false})
  
  const [activeTab, setActiveTab] = useState('projects'); // 'projects', 'certs', 'tech'


  // --- Data for the tabs ---
  // You can easily replace this with your actual data
  const techStack = [
    { name: 'HTML', icon: <FaHtml5 className="text-orange-500 " />, level: 'Advanced' },
    { name: 'CSS', icon: <FaCss3Alt className="text-blue-500" />, level: 'Advanced' },
    { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-400" />, level: 'Advanced' },
    { name: 'React', icon: <FaReact className="text-cyan-400" />, level: 'Intermediate' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-500" />, level: 'Advanced' },
    { name: 'Bootstrap', icon: <FaBootstrap className="text-green-500" />, level: 'Intermediate' },
    { name: 'mysql', icon: <SiMysql className="text-gray-200 text-purple-900 text-7xl" />, level: 'Intermediate' },
    { name: 'Python', icon: <SiPython className="text-blue-600 " />, level: 'Beginner' },
    { name: 'Django', icon: <SiDjango className="text-green-600" />, level: 'Beginner' },
  ];
  
  // Placeholder data - replace with your actual projects
  const projects = [
    { 
      id: 1, 
      image:'./images/Capture1.PNG',
      title: 'FOOD&BEVERAGE',
      description: 'The Food & Beverage App is a full-stack web application that enables customers to browse a variety of Raw-food items, view detailed descriptions, and place orders. It is designed with a clean UI and responsive layout for seamless experience across desktop and mobile devices.',
      githubUrl: 'https://github.com/walepython/Food-Beverage',
      liveUrl: 'https://waminisce.pythonanywhere.com/page/index/',
      tags: ['python', 'Django', 'SQL']
     },
    { 
      id: 2,
      image:'./images/Capture2.PNG',
      title: 'ROCKY NAIJA',
      description: 'ROCKY NAIJA is a full-stack event management app that lets users explore and register for events easily, offering a smooth and interactive experience.',
      githubUrl: 'https://github.com/walepython/First-Event-project',
      liveUrl: 'https://web-production-dc5f.up.railway.app/',
      tags: ['python', 'Django', 'SQL']
    },
    
    {
      id: 3,
      image:'./images/Capture3.PNG',
      title: 'FRAME VENDOR',
      description: 'A full-featured e-commerce website for frame paints, designed to provide users with an intuitive and enjoyable shopping experience.',
      githubUrl: 'https://github.com/walepython/FrameProjectApp',
      liveUrl: 'https://frame-project-app.vercel.app/',
      tags: ['React', 'Tailwind-css', 'HTML']
    },

    {
      id: 4,
      image:'./images/Capture4.PNG',
      title: 'POULTRY PLAN',
      description: 'this is a recreation of poultryplan app using HTML, CSS and JAVASCRIPT',
      githubUrl: 'https://github.com/walepython/poultry-project ',
      liveUrl: 'https://poultry-project-bkd7.vercel.app',
      tags: ['HTML', 'CSS', 'Javascript']
    },

    {
      id: 5,
      image:'./images/Capture5.PNG',
      title: 'SWEETLIFE',
      description: 'SWEETLIFE is a movies stream app where you can watch any movie of your choice both local and foreign',
      githubUrl: 'https://github.com/walepython/my-movie-project ',
      liveUrl: 'https://my-movie-project-ljng.vercel.app',
      tags: ['React', 'Tailwind-css', 'HTML']
    },

        
  ];
  
  // Placeholder data - replace with your actual certificates
  const certificates = [
    { id: 1, title: 'Full-Stack Web Development', issuer: 'Coursera' },
    { id: 2, title: 'React Basics', issuer: 'Meta' },
  ];
  

  const tabs = [
    { id: 'projects', label: 'Projects', icon: <FaCode /> },
    { id: 'certs', label: 'Certificates', icon: <FaAward /> },
    { id: 'tech', label: 'Tech Stack', icon: <FaCubes /> },
  ];

  const tabContentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
  };
  
  const gridItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.05,
      },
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
                    {project.image ? (
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-32 h-32 object-cover rounded-lg mb-4"
                      />
                    ) : (
                      <div className="w-32 h-32 bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
                        <span className="text-gray-400">No Image</span>
                      </div>
                    )}
                    
                    <h3 className="text-lg font-semibold text-gray-200 mb-2">{project.title}</h3>
                    <p className="text-sm text-gray-400 text-center mb-4">{project.description}</p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4 justify-center">
                      {project.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Project Links */}
                    <div className="flex gap-3 mt-auto">
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm text-white transition-colors flex items-center gap-2"
                      >
                        <span>GitHub</span>
                      </a>
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm text-white transition-colors flex items-center gap-2"
                      >
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
      case 'certs':
        return <div className="text-center p-10 bg-gray-900/50 rounded-lg">Coming Soon: My Certificates!</div>;
      case 'tech':
        return (
          <motion.div 
            className="flex flex-col flex-wrap lg:w-[60%] lg:items-center sm:flex-col md:flex-row justify-center lg:flex-row gap-6 m-auto lg:gap-10 " 
          >
            {techStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                className="bg-gray-900/70 backdrop-blur-sm border border-gray-800 rounded-xl p-5 flex flex-col md:flex-col   items-center lg:w-[200px] justify-center  transform
                cursor-pointer hover:-translate-y-2 transition-transform duration-300"
                custom={i}
            
                initial="hidden"
                animate="visible"
                variants={gridItemVariants}
              >
                <div className="text-5xl">{tech.icon}</div>
                <p className="text-md font-semibold text-gray-200">{tech.name}</p>
              </motion.div>
            ))}
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="portfolio" className="relative bg-black text-white py-5 mb:py-8">
       {/* Background Grid */}
       <div 
        className="absolute inset-0 z-0" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-x-0 top-0 h-1/2 z-10 bg-gradient-to-b from-purple-900/30 to-transparent opacity-60"/>
      
      <div className="container mx-auto px-6 relative z-20">
        <motion.div ref={portref}
          initial={{opacity:0,y:100}}
          animate={portinview ? {opacity:1,y:0}: {}}
         transition={{type:'spring',stiffness:30,duration:0.6, damping:15}} className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent mb-4">
            Portfolio Showcase
          </h2>
          <p className="text-gray-400 text-lg">
            Explore my journey through projects, certifications, and technical expertise. Each section represents a milestone in my continuous learning path.
          </p>
        </motion.div>

        {/* Tab Buttons */}
        <motion.div ref={portref}
          initial={{opacity:0,x:-100}}
          animate={portinview ? {opacity:1,x:0}: {}}
         transition={{type:'spring',stiffness:30,duration:0.6, damping:15}} className="lg:w-[800px] mx-auto mb-10 p-2 bg-gray-900/60 backdrop-blur-sm border border-gray-800 rounded-full flex items-center justify-between gap-8 ">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-1/3 flex items-center justify-center gap-2 py-3 px-4 flex-col rounded-full text-sm font-medium transition-colors duration-300 relative ${
                activeTab === tab.id ? 'text-white' : 'text-gray-400  hover:bg-gradient-to-r from-purple-600 to-blue-600 '
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0  bg-gradient-to-r from-purple-600 to-blue-600 rounded-full z-0"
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