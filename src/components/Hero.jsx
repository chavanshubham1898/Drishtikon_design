import React, { useEffect } from "react";
import { motion } from "framer-motion";
import heroImage from '../assets/Prash.png';
import img1 from '../assets/HEADER LOGOS_1/website logos-01.png';
import img2 from '../assets/HEADER LOGOS_1/website logos-02.png';
import img3 from '../assets/HEADER LOGOS_1/website logos-03.png';
import img4 from '../assets/HEADER LOGOS_1/website logos-04.png';
import img5 from '../assets/HEADER LOGOS_1/website logos-05.png';
import img6 from '../assets/HEADER LOGOS_1/website logos-06.png';
import img7 from '../assets/HEADER LOGOS_1/website logos-07.png';
import img8 from '../assets/HEADER LOGOS_1/website logos-08.png';
import img9 from '../assets/HEADER LOGOS_1/website logos-09.png';
import img10 from '../assets/HEADER LOGOS_1/website logos-10.png';

const Hero = () => {
  const designWorks = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];
  const firstRowImages = designWorks.slice(0, 5);
  const secondRowImages = designWorks.slice(5);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  // Preload images for better performance
  useEffect(() => {
    designWorks.forEach(img => {
      new Image().src = img;
    });
    new Image().src = heroImage;
  }, []);

  return (
    <div id="home" className="relative bg-darkbg overflow-hidden">
      {/* Hero Section */}
      <div className="relative w-full h-[80vh] min-h-[700px]">
        {/* Hero Image positioned lower */}
        <motion.div
          className="absolute inset-x-0 top-[12%] bottom-0 w-full h-[85%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={heroImage}
            alt="Hero"
            className="w-full h-full object-contain"
            loading="eager"
          />
          <div className="absolute inset-0 bg-dark/30"></div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          className="absolute bottom-[1%] left-0 right-0 z-10 w-full max-w-4xl px-4 mx-auto text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Main Heading */}
          <div className="mb-0">
            <motion.h1
              className="text-2xl md:text-4xl lg:text-6xl font-bold text-white mb-2 leading-tight"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0.3, 1],
              }}
              transition={{
                duration: 1.5,
                times: [0, 0.3, 0.6, 1],
                ease: "easeInOut"
              }}
            >
              We Create Bold
            </motion.h1>

            <motion.h1
              className="text-2xl md:text-4xl lg:text-6xl font-bold text-white leading-tight mb-2"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0.3, 1],
              }}
              transition={{
                duration: 1.5,
                times: [0, 0.3, 0.6, 1],
                ease: "easeInOut",
                delay: 0.2
              }}
            >
              Visuals And Powerful
            </motion.h1>

            <div className="relative">
              <motion.h1
                className="text-2xl md:text-4xl lg:text-6xl font-bold text-orange-500 leading-tight"
                initial={{ opacity: 0, color: "#ffffff" }}
                animate={{
                  opacity: [0, 1, 0.3, 1],
                  color: ["#ffffff", "#f97316", "#ffffff", "#f97316"]
                }}
                transition={{
                  duration: 1.5,
                  times: [0, 0.3, 0.6, 1],
                  ease: "easeInOut",
                  delay: 0.4
                }}
              >
                Brand Identities
              </motion.h1>

              <motion.div
                className="absolute -bottom-4 left-0 h-1 bg-gradient-to-r from-orange-500 to-transparent"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  delay: 1.0,
                  duration: 0.8,
                  ease: "easeOut"
                }}
              />
            </div>
          </div>

          {/* Subheading */}
          <motion.p
            className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mt-6 mb-8 md:mb-10"
          >
            We turn your vision into design that makes people stop and pay attention
          </motion.p>

          {/* Buttons - Added more spacing below */}
          <motion.div
            className="flex flex-row justify-center gap-4 sm:gap-6 mb-12 md:mb-16"
          >
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }}
              className="px-4 sm:px-6 py-2 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition-colors text-base sm:text-lg"
            >
              Schedule a Call
            </button>
            <button
              onClick={() => {
                const portfolioSection = document.getElementById('projects');
                if (portfolioSection) {
                  portfolioSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }}
              className="px-4 sm:px-8 py-2 bg-transparent border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-gray-900 transition-colors text-base sm:text-lg"
            >
              Our Work
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scrolling Gallery - Updated with continuous sliding */}
      <div className="relative z-10 w-full overflow-hidden py-4 bg-dark">
        {/* First Row - First 5 images */}
        <motion.div
          className="flex gap-8 mb-6"
          animate={{
            x: ["0%", "-100%"],
          }}
          transition={{
            duration: isMobile ? 8 : 12, // Faster speed
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...firstRowImages, ...firstRowImages, ...firstRowImages].map((img, index) => (
            <div key={`first-row-${index}`} className="flex-shrink-0 w-32 h-20 sm:w-40 sm:h-24 md:w-48 md:h-28 rounded-lg overflow-hidden">
              <img
                src={img}
                alt={`Client Logo ${index + 1}`}
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>

        {/* Second Row - Next 5 images */}
        <motion.div
          className="flex gap-8"
          animate={{
            x: ["-100%", "0%"],
          }}
          transition={{
            duration: isMobile ? 8 : 12, // Faster speed
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...secondRowImages, ...secondRowImages, ...secondRowImages].map((img, index) => (
            <div key={`second-row-${index}`} className="flex-shrink-0 w-32 h-20 sm:w-40 sm:h-24 md:w-48 md:h-28 rounded-lg overflow-hidden">
              <img
                src={img}
                alt={`Client Logo ${index + 6}`}
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;