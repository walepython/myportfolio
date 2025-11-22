import React, { useState } from 'react';
import { motion,useInView } from 'framer-motion';
import emailjs from '@emailjs/browser';
// 1. Correctly import ALL the icons you need
import { 
  FaUser, FaEnvelope, FaPencilAlt, FaPaperPlane, FaShareAlt, 
  FaLinkedin, FaInstagram, FaGithub 
} from 'react-icons/fa';
import { useRef } from 'react';
  


const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceID = 'service_h4oc3q2';
    const templateID = 'template_qqsuh8f';
    const publicKey = 'KsRqBii70lKPzHrDd';

    emailjs.send(serviceID, templateID, formData, publicKey)
      .then(() => {
        alert('Thank you for your message! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      }, (error) => {
        console.error('EmailJS Error:', error);
        alert('Oops! Error: ' + (error.text || JSON.stringify(error)));
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };
  
 
  const socialLinks = [
    {
      id: 'linkedin',
      icon: <FaLinkedin />,
      title: "LinkedIn",
      subtitle: 'on LinkedIn',
      href: 'https://www.linkedin.com/in/onidare-adewale-581996378/', 
      bgColor: 'bg-blue-700',
    },
    {
      id: 'instagram',
      icon: <FaInstagram />,
      title: 'Instagram',
      subtitle: '@waminisce',
      href: 'https://www.instagram.com/waminisce', // <-- IMPORTANT: Change this URL
      bgColor: 'bg-pink-600',
    },
    {
      id: 'github',
      icon: <FaGithub />,
      title: 'Github',
      subtitle: '@walepython',
      href: 'https://github.com/walepython', // <-- IMPORTANT: Change this URL
      bgColor: 'bg-gray-800',
    },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  const linkItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  const refdiv1 = useRef(null);
  const divInView = useInView(refdiv1, { once: false });

  const refdiv2 = useRef(null);
  const div2InView = useInView(refdiv2, { once: false });

  const refdiv3 = useRef(null);
  const div3InView = useInView(refdiv3, { once: false });

  const refdiv4 = useRef(null);
  const div4InView = useInView(refdiv4, { once: false });

  const refdiv5 = useRef(null);
  const div5InView = useInView(refdiv5, { once: false });

  return (
    <section id="contact" className="relative bg-black text-white">
       {/* Single background for the entire section */}
       <div className="absolute inset-0 z-0" style={{ backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)', backgroundSize: '30px 30px' }}/>
       <div className="absolute inset-0 z-10 bg-gradient-to-b from-black via-purple-900/60 to-black opacity-90"/>

      <motion.div 
        className="container mx-auto px-6 relative z-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={containerVariants}
      >
    
        {/* --- Part 1: Contact Form --- */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent mb-3" variants={itemVariants}>
            Contact Me
          </motion.h2>
          <motion.p className="text-gray-300 text-lg mb-12" variants={itemVariants}>
            Got a question? Send me a message, and I'll get back to you soon.
          </motion.p>
        </div>
        <div className="max-w-2xl mx-auto bg-gray-900/40 backdrop-blur-lg border border-purple-900/30 rounded-2xl p-8 shadow-2xl shadow-purple-900/10">

        <motion.div ref={refdiv1} initial={{opacity:0,x:-50}} animate={divInView ? {opacity:1,x: 0}: {}} transition={{ type:'spring', stiffness:30,duration:0.1, damping:15}}  className="max-w-2xl mx-auto bg-gray-900/40 backdrop-blur-lg border border-purple-900/30 rounded-2xl p-8 shadow-2xl shadow-purple-900/10" >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-blue-400">Get in Touch</h3>
            <FaShareAlt className="text-blue-400 text-xl" />
          </div>
          <p className="text-gray-400 mb-8">
            Have something to discuss? Send me a message and let's talk.
          </p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div ref={refdiv2} initial={{opacity:0,x:50,y:50}} animate={div2InView ? {opacity:1,x: 0, y:0}: {}} transition={{ type:'spring', stiffness:30, damping:15}}  className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required className="w-full bg-black/30 text-white border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all hover:bg-gray-700 "/>
            </motion.div>
            <motion.div ref={refdiv3} initial={{opacity:0,x:60,y:60}} animate={div3InView ? {opacity:1,x: 0, y:0}: {}} transition={{ type:'spring', stiffness:30,duration:0.3, damping:15}} className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required className="w-full bg-black/30 text-white border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all hover:bg-gray-700 "/>
            </motion.div>
            <motion.div ref={refdiv4} initial={{opacity:0,x:60,y:60}} animate={div4InView ? {opacity:1,x: 0, y:0}: {}} transition={{ type:'spring', stiffness:30,duration:0.5, damping:15}} className="relative">
              <FaPencilAlt className="absolute left-4 top-5 text-gray-400" />
              <textarea name="message" rows="5" value={formData.message} onChange={handleChange} placeholder="Your Message" required className="w-full bg-black/30 text-white border border-gray-700 rounded-lg py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all resize-none hover:bg-gray-700 transition-all duration-300 ease-in-out transform"/>
            </motion.div>
            <motion.button ref={refdiv5} initial={{opacity:0,x:100,y:100}} animate={div5InView ? {opacity:1,x: 0, y:0}: {}} transition={{ type:'spring', stiffness:50, damping:20}} type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2 py-3 px-6 font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg shadow-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
              {isSubmitting ? 'Sending...' : 'Send Message'} <FaPaperPlane />
            </motion.button>
          </form>

          <hr className='mt-8'></hr>
          {/* --- Part 2: Connect With Me (Social Links) --- */}
        <div className="flex justify-center mt-8 md:mt-10">
          <div className="max-w-md w-full">
            <motion.div className="bg-gray-900/40 backdrop-blur-lg border border-purple-900/30 rounded-2xl p-6 md:p-8" variants={itemVariants}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-1 bg-blue-500 rounded-full" />
                <h3 className="text-xl font-bold text-gray-200">Connect With Me</h3>
              </div>
              <motion.div className="flex flex-col gap-4" variants={containerVariants}>
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-center gap-4 hover:bg-white/10 transition-colors duration-300"
                    variants={linkItemVariants}
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <div className={`p-2 rounded-lg ${link.bgColor}`}>
                      {React.cloneElement(link.icon, { size: 24, className: 'text-white' })}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{link.title}</p>
                      <p className="text-sm text-gray-400">{link.subtitle}</p>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
        
      </motion.div>
      </div>
        </motion.div>
        
        
    </section>
  );
};

export default Contact;