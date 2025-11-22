
import React from 'react';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import About from './component/About';
import Portfolio from './component/Portfolio';
import Contact from './component/Contact';
import Navbar2 from './component/Navbar2'


function App() {
  return (
    <div className="bg-gray-900 text-white">
      <Navbar />
    
      {/* Add the rest of your page content here */}
      {/* Example sections to scroll to */}
      <div id="home" className=" pt-15 md:pt-7 lg:pt-7 text-center "><Hero/></div>
      <div id="about" className=" pt-0 md:pt-0 lg:pt-0 text-center"><About/></div>
      <div id="portfolio" className=" pt-0 md:pt-0 lg:pt-0  text-center"><Portfolio/></div>
      <div id="contact" className=" pt-0 md:pt-0 lg:pt-0 text-center"><Contact/></div>
      
    </div>
  );
}

export default App;
