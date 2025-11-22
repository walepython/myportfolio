import { motion, useInView } from 'framer-motion';
import { FaDownload, FaCode, FaAward, FaGlobe ,FaArrowUp } from 'react-icons/fa';
import { useRef } from 'react';


const About = () => {

  const aboutref = useRef(null)
  const aboutInView = useInView(aboutref, { once: false });

  const aboutref1 = useRef(null)
  const aboutInView1 = useInView(aboutref1, { once: false });

  const aboutref2 = useRef(null)
  const aboutInView2 = useInView(aboutref2, { once: false });

  const aboutref3 = useRef(null)
  const aboutInView3 = useInView(aboutref3, { once: false });



  // Data for the stat cards
  const stats = [
    { id: 1, icon: <FaCode />, value: '4', label: 'Total Projects', description: "Innovative web & mobile solutions crafted", icon2: <FaArrowUp/> ,  url: "#"},
    { id: 2, icon: <FaAward />, value: '3', label: 'Certificates',description: "Professional skills validated",icon2: <FaArrowUp/>, url: "#" },
    { id: 3, icon: <FaGlobe />, value: '2', label: 'Years of Experience' ,description: "Continuous learning journey",icon2: <FaArrowUp/>, url: "#" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Stagger effect
        duration: 0.5,
      },
    },
  };
  
  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 40, damping: 12 },
    },
  };

  const cardVariants1 = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 40, damping: 12 },
    },
  };

  const cardVariants2 = {
    hidden: { y: 50,x:50, opacity: 0 },
    visible: {
      y: 0,x:0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 40, damping: 12 },
    },
  };
  
  


  return (
    <section id="about" className="relative bg-black text-white py-20 md:py-20">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 z-0" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black via-purple-900/40 to-black opacity-80"/>

      <motion.div
        className="container mx-auto px-6 text-center relative z-20"
       
      >
        {/* Section Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent"
          ref={aboutref}
          initial={{opacity:0,x:-100}}
          animate={aboutInView ? {opacity:1,x:0}: {}}
         transition={{type:'spring',stiffness:30,duration:0.6, damping:15}}
        >
          About Me
        </motion.h2>

        {/* Introduction Paragraph */}
        <motion.p
          className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed"
          ref={aboutref}
          initial={{opacity:0,y:100}}
          animate={aboutInView ? {opacity:1,y:0}: {}}
           transition={{type:'spring',stiffness:30,duration:1,damping:15}}
          
        >
          Hi, I'm a developer with a strong interest in building elegant and efficient web applications. I specialize in technologies like JavaScript, React, Node.js, Python(Django) and REST APIs, but I'm always learning and expanding my toolkit.

          Whether it's frontend design or backend logic, I love crafting clean, maintainable code that solves real problems. I'm especially passionate about performance, responsive design, and creating seamless user experiences.

          When I’m not coding, you’ll find me exploring new tech, reading about software architecture, or contributing to open-source projects.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
          
         
        >
          <a 
            href="./Cv.pdf.pdf" // IMPORTANT: Change this link to your actual CV file
            download  
            className="flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            <FaDownload /> Download CV
          </a>
          <a 
            href="#portfolio"  
            className="flex items-center justify-center gap-2 px-6 py-3 font-semibold text-gray-300 bg-gray-800/50 border border-purple-800 rounded-lg hover:bg-gray-700/70 hover:text-white transition-all duration-300"
          >
            <FaCode /> View Projects
          </a>
        </motion.div>

        {/* Stats Cards */}
       
  <motion.div
    ref={aboutref2}
    className="flex flex-col md:flex-row lg:flex-row gap-5 mt-8 lg:ml-25 lg:mt-8"
    // Apply the container variants
    variants={containerVariants}
    initial="hidden"
    animate={aboutInView2 ? "visible" : "hidden"}
  >
    {stats.map((stat) => (
      <motion.a
        key={stat.id}
        href={stat.url}
        target="_blank"
          rel="noopener noreferrer"
        // Apply the item variants to each child
        variants={itemVariants} 
        className="bg-gray-900/60 backdrop-blur-sm border border-purple-900/50 
                   rounded-lg p-6 flex flex-col justify-between w-full sm:w-[300px] md:w-[300px] 
                   lg:w-[320px] min-h-[20px] shadow-lg"
        whileHover={{ y: -10, scale: 1.05, transition: { duration: 0.3 } }}
      >
        {/* Top Section */}
        <div className="flex justify-between items-center gap-4">
          <div className="p-4 bg-gray-800 rounded-full text-purple-400">
            {stat.icon}
          </div>
          <motion.p variants={cardVariants2} className="text-3xl font-bold text-white">{stat.value}</motion.p>
        </div>

        {/* Label */}
        <motion.p variants={cardVariants1} className="text-sm font-medium text-gray-400 uppercase mt-4 flex items-start ">{stat.label}</motion.p>

        {/* Bottom Section */}
        <div className="flex justify-between items-start mt-4">
          <motion.p variants={cardVariants1} className="text-xs text-gray-400 max-w-[90%] md:flex md:items-start">
            {stat.description}
          </motion.p>
          <p className='text-purple-500 rotate-45'>{stat.icon2}</p>
        </div>
      </motion.a>
    ))}
  </motion.div>
      </motion.div>
    </section>
  );
};

export default About;