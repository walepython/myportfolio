import React from 'react';
import { FiExternalLink, FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import DeveloperIllustration from './DeveloperIllustration';
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  const techSkills = ['React', 'JavaScript', 'python','Django', 'mySQL'];

  const socialLinks = [
    { id: 'github', icon: <FaGithub />, href: 'https://github.com/walepython' },
    { id: 'linkedin', icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/onidare-adewale-581996378/' },
    { id: 'instagram', icon: <FaInstagram />, href: 'https://www.instagram.com/waminisce' },
  ];

  return (
    <section id="home" className="relative bg-black text-white min-h-screen flex items-center">
      {/* Background with Grid Overlay */}
      <div 
        className="absolute inset-0 z-0" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-br from-indigo-900/30 via-purple-900/20 to-pink-900/30 opacity-60"/>
      
      <div className="container mx-auto px-6 md:px-7 relative z-20">
        <div className="flex flex-col md:flex-col lg:flex-row  justify-evenly gap-10 items-center pb-8 md:mr-10">
          
          {/* Left Column: Text Content */}
          <motion.div initial={{opacity:0,x:-100}}
            animate={{opacity:1, x:0}}
            transition={{type:'spring',duration:0.5,stiffness:20,damping:15}} className="flex flex-col gap-y-3 text-center md:text-left pt-10 md:pl-10 md:w-[100%]">
            <h1 className="text-4xl lg:text-5xl font-black tracking-tighter">
            Turning Vision 
              <br />
              <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
              Into Reality
              </span>
            </h1>

            <motion.p className="text-2xl text-gray-300 font-mono" 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}>
              <Typewriter
                words={["Frontend Developer", "Teck Enthusiast", "Backend Developer with Python(Django)"]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
      />
            </motion.p>

            <p className="text-md lg:text-md text-gray-400 max-w-lg mx-auto md:mx-0">
               I'm a passionate <span className='text-xl sm:text-5xl  md:text-xl font-bold text-gray-400 leading-tight'>full stack developer</span>, blending creativity and technology to craft
          stunning websites that feel like they're from another dimension. Explore my projects to see
          how I harness the power of technologies to deliver better user experiences that are truly out of
          this world! Let's turn ideas into reality, one pixel at a time!
            </p>

            {/* Tech Pills */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {techSkills.map(skill => (
                <span key={skill} className="px-4 py-1.5 text-sm font-medium text-gray-300 bg-gray-800/60 border border-gray-700 rounded-full hover:border-purple-500 hover:shadow-[0_0_25px_rgba(168,85,247,0.9)] transition-shadow duration-200 ease-in-out">
                  {skill}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-4 justify-center md:justify-start">
              <a href="#portfolio" className="flex items-center gap-2 px-6 py-3 font-semibold text-white bg-gray-800 rounded-lg shadow-lg hover:bg-gray-700 transition-colors duration-300 shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                Projects <FiExternalLink />
              </a>
              <a href="#contact" className="flex items-center gap-2 px-6 py-3 font-semibold text-white bg-gray-800 rounded-lg shadow-lg hover:bg-gray-700 transition-colors duration-300 shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                Contact <FiMail />
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-5 mt-5 justify-center md:justify-start">
              {socialLinks.map(social => (
                <a key={social.id} href={social.href} className="p-2 text-gray-400 bg-gray-800/60 border border-gray-700 rounded-full hover:text-purple-400 hover:border-purple-400 transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.9)] transition-shadow duration-300 ease-in-out">
                  {React.cloneElement(social.icon, { size: 20 })}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Illustration */}
          
            <motion.img initial={{opacity:0,x:50}}
            animate={{opacity:1, x:0}}
            transition={{type:'spring',duration:0.5,stiffness:20,damping:15}} src='./my image.jpg' className=" rounded-2xl  m-auto pb-8 w-[350px] md:w-[550px] h-[400px] md:h-[420px] mr-16 " />
          
        </div>
      </div>
    </section>
  );
};

export default Hero;