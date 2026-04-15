'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const HeroSection = () => {
  const pillars = [
    {
      title: 'Full-Stack Precision',
      description: 'Clean, efficient code tailored to your specific business logic.',
    },
    {
      title: 'High-Velocity Performance',
      description: 'Ultra-fast loading speeds and optimized Core Web Vitals to keep users engaged.',
    },
    {
      title: 'Scalable Architecture',
      description: 'Future-proof development that grows seamlessly as your traffic and complexity increase.',
    },
    {
      title: 'Responsive Excellence',
      description: 'Flawless functionality across every device, from mobile to ultra-wide displays.',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      role="banner"
      aria-label="Hero Section - Spark Nexora Concept to Code"
    >
      {/* Animated Background */}
      <motion.div 
        className="absolute inset-0 animated-bg"
        animate={{
          background: [
            "linear-gradient(135deg, #005073 0%, #006a8e 100%)",
            "linear-gradient(135deg, #006a8e 0%, #0084b3 100%)",
            "linear-gradient(135deg, #0084b3 0%, #009fd8 100%)",
            "linear-gradient(135deg, #009fd8 0%, #00bafd 100%)",
            "linear-gradient(135deg, #00bafd 0%, #0084b3 100%)",
            "linear-gradient(135deg, #0084b3 0%, #005073 100%)",
            "linear-gradient(135deg, #005073 0%, #006a8e 100%)"
          ]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>
      
      {/* Modern Background Images */}
      <div className="absolute inset-0">
        {/* Enhanced Main Background Image */}
        <motion.div 
          className="absolute inset-0 overflow-hidden"
          initial={{ opacity: 0, scale: 1.1, rotate: 1 }}
          animate={{ 
            opacity: 0.6, 
            scale: 1,
            rotate: 0
          }}
          transition={{ 
            duration: 3, 
            ease: [0.25, 0.46, 0.45, 0.94],
            scale: { duration: 4, ease: "easeOut" }
          }}
        >
          <Image
            src="/Home/pexels-souvenirpixels-1519088.jpg"
            alt="Modern Business Background"
            fill
            className="object-cover object-center"
            loading="eager"
          />
          
          {/* Dynamic Overlay Effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/30 via-primary-800/20 to-primary-900/35"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-600/10 to-transparent"></div>
          
          {/* Animated Light Rays */}
          <motion.div 
            className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/25 to-transparent"
            animate={{ 
              opacity: [0, 1, 0],
              scaleY: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div 
            className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-white/20 to-transparent"
            animate={{ 
              opacity: [0, 1, 0],
              scaleY: [0.3, 1, 0.3]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 2.5
            }}
          />
          <motion.div 
            className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-white/15 to-transparent"
            animate={{ 
              opacity: [0, 1, 0],
              scaleY: [0.4, 1, 0.4]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 4
            }}
          />
          
          {/* Floating Light Orbs */}
          <motion.div 
            className="absolute top-1/4 left-1/3 w-3 h-3 bg-white/40 rounded-full blur-sm"
            animate={{ 
              x: [0, 60, 0],
              y: [0, -40, 0],
              opacity: [0.4, 0.9, 0.4],
              scale: [1, 1.8, 1]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
          <motion.div 
            className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-white/30 rounded-full blur-sm"
            animate={{ 
              x: [0, -50, 0],
              y: [0, 30, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{ 
              duration: 9, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 3
            }}
          />
          <motion.div 
            className="absolute top-1/2 right-1/2 w-2.5 h-2.5 bg-white/35 rounded-full blur-sm"
            animate={{ 
              x: [0, 40, 0],
              y: [0, -25, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.6, 1]
            }}
            transition={{ 
              duration: 7, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 1.5
            }}
          />
          
          {/* Subtle Parallax Effect */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"
            animate={{ 
              x: [0, 20, 0],
              y: [0, -10, 0]
            }}
            transition={{ 
              duration: 12, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
        </motion.div>
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-primary-800/40 to-primary-900/50"></div>
        
        
        {/* Geometric Elements */}
        <motion.div 
          className="absolute top-20 left-10 w-32 h-32 border-2 border-white/20 rounded-full"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-40 right-1/3 w-16 h-16 border-2 border-white/25 rounded-lg"
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Floating Tech Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-32 left-1/4 w-2 h-2 bg-white/60 rounded-full"
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-60 right-1/3 w-3 h-3 bg-white/40 rounded-full"
          animate={{ 
            y: [0, -30, 0],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div 
          className="absolute bottom-32 left-1/3 w-2 h-2 bg-white/50 rounded-full"
          animate={{ 
            y: [0, -25, 0],
            opacity: [0.5, 0.9, 0.5]
          }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10 py-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Main Content */}
          <motion.div
            className="space-y-7"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.p
              className="text-xs md:text-sm uppercase tracking-[0.22em] text-primary-100 font-semibold"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Spark Nexora - Concept to Code
            </motion.p>

            <motion.h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center leading-tight max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              itemProp="name"
            >
              Ideas are just the beginning; <span className="text-primary-200">results are what matter.</span>
            </motion.h1>

            <motion.p 
              className="text-base md:text-lg text-white/90 max-w-4xl mx-auto leading-relaxed text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              itemProp="description"
            >
              Concept to Code. We bridge the gap between &quot;having a site&quot; and dominating your industry through high-performance engineering. We specialize in transforming ambitious businesses into digital powerhouses through bespoke, scalable web development.
            </motion.p>

            <motion.div 
              className="flex items-center justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <p className="text-sm md:text-base text-primary-100 font-semibold">
                Don&apos;t Just Launch. Engineer Your Success.
              </p>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-sky-500 to-orange-500 hover:from-sky-400 hover:to-orange-400 text-white font-bold py-3.5 px-7 rounded-xl text-sm md:text-base transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-sky-500/30"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0, 80, 115, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                aria-label="Start your project with Spark Nexora"
              >
                Start Your Project
              </motion.button>

              <motion.button
                onClick={scrollToServices}
                className="border border-white/35 hover:border-sky-300 text-white font-bold py-3.5 px-7 rounded-xl text-sm md:text-base transition-all duration-300 transform hover:scale-105 bg-slate-900/40 hover:bg-slate-900/60 backdrop-blur-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Explore Spark Nexora tech stack and services"
              >
                Explore Our Tech Stack
              </motion.button>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mt-10 text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.55, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  className="p-5 rounded-2xl border border-white/15 bg-slate-900/55 backdrop-blur-md"
                  whileHover={{ y: -6, scale: 1.02 }}
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-500/30 to-orange-500/30 border border-sky-300/20 flex items-center justify-center text-sky-200 text-xs font-bold mb-3">
                    {`0${index + 1}`}
                  </div>
                  <h3 className="text-white font-semibold text-base mb-2">{pillar.title}</h3>
                  <p className="text-white/80 text-sm leading-relaxed">{pillar.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
       <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.div 
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: [0.4, 0, 0.6, 1], repeatType: "reverse" }}
          whileHover={{ scale: 1.1 }}
        >
          <motion.div 
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: [0.4, 0, 0.6, 1], repeatType: "reverse" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;