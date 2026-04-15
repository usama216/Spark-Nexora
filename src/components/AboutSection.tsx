'use client';

import { motion } from 'framer-motion';

const AboutSection = () => {
  const edgePoints = [
    {
      title: 'Beyond the Template',
      description:
        'While the market is flooded with PKR 20k websites that offer little more than a digital business card, we specialize in high-performance engineering. By utilizing Next.js, we build platforms that are up to 10x faster than traditional sites.',
    },
    {
      title: 'Localized for the Pakistani Market',
      description:
        'We do not just build for the global web; we build for the local reality. WhatsApp is the heart of communication and EasyPaisa/JazzCash are engines of commerce, so we integrate these tools natively for zero-friction customer journeys.',
    },
    {
      title: 'Our Approach',
      description:
        'We are more than a service provider - we are your technical partner. From Next.js to Supabase and AWS, we deliver full-stack expertise to help startups and established brands redefine their digital footprint.',
    },
  ];

  const reasons = [
    {
      title: 'Performance Engineering',
      detail: 'No bloat, no lag - just clean, efficient code.',
    },
    {
      title: 'Strategic Domination',
      detail: 'We build with your business goals and SEO at the forefront.',
    },
    {
      title: 'Scalable Solutions',
      detail: 'Architecture that grows as your business grows.',
    },
    {
      title: 'Results-First Mentality',
      detail: "We don't celebrate when the site launches; we celebrate when your business wins.",
    }
  ];

  const missionPoints = [
    'Engineering for Speed: Utilizing Next.js and modern stacks to build platforms that are 10x faster and more reliable than industry standards.',
    'Localizing Innovation: Integrating native Pakistani tools like EasyPaisa, JazzCash, and WhatsApp to ensure clients connect effortlessly with their audience.',
    'Prioritizing Growth: Moving beyond generic templates to provide scalable, secure, and SEO-dominant digital powerhouses.',
    'Empowering Ambition: Turning bold business ideas into high-converting digital realities through technical precision and strategic design.',
  ];

  const scrollToPackages = () => {
    const element = document.getElementById('packages');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden px-1 lg:px-16">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 right-10 w-64 h-64 bg-sky-500/20 rounded-full opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: [0.4, 0, 0.6, 1], repeatType: 'reverse' }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-48 h-48 bg-orange-500/15 rounded-full opacity-15"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: [0.4, 0, 0.6, 1], repeatType: 'reverse' }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true }}
        >
          <p className="text-sm md:text-base uppercase tracking-[0.22em] text-sky-300 font-semibold mb-3">
            About Us
          </p>
          <motion.h2
            className="text-5xl md:text-6xl font-bold text-slate-100 mb-6 text-modern"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            Where <span className="gradient-text">Performance Meets Ambition</span>
          </motion.h2>
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-primary-500 to-primary-600 mx-auto rounded-full mb-8"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            transition={{ duration: 1.5, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          />
          <motion.p
            className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            At Spark Nexora, we operate on a single, uncompromising principle: ideas are just the beginning; results are what matter.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch mb-16">
          <motion.div
            className="card-modern p-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-slate-100 mb-4 text-modern">The Problem</h3>
            <p className="text-slate-300 leading-relaxed">
              The digital world is crowded, and in Pakistan&apos;s rapidly evolving market, simply being online is no longer a competitive advantage. Most businesses are held back by slow, generic WordPress templates that struggle to rank and fail to convert. We started Spark Nexora to change that.
            </p>
          </motion.div>

          <motion.div
            className="card-modern p-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-slate-100 mb-4 text-modern">The Nexora Edge</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              We bridge the gap between basic web presence and total digital dominance.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h3
            className="text-4xl font-bold text-center text-slate-100 mb-12 text-modern"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            Beyond The Template
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-6">
            {edgePoints.map((point, index) => (
              <motion.div
                key={index}
                className="card-modern p-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <h4 className="text-xl font-bold text-slate-100 mb-3 text-modern">{point.title}</h4>
                <p className="text-slate-300 leading-relaxed">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="card-modern p-8 md:p-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-slate-100 mb-8 text-modern">Why Choose Spark Nexora?</h3>
          <div className="grid md:grid-cols-2 gap-5 mb-8">
            {reasons.map((item) => (
              <div key={item.title} className="p-5 rounded-2xl border border-slate-700 bg-slate-900/60">
                <h4 className="text-slate-100 font-semibold mb-2">{item.title}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-300 leading-relaxed mb-6 text-center">
            Don&apos;t just launch. Elevate your brand and redefine your digital footprint with Spark Nexora.
          </p>
          <div className="flex justify-center">
            <motion.button
              onClick={scrollToPackages}
              className="btn-primary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Packages
            </motion.button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          <motion.div
            className="card-modern p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-slate-100 mb-5 text-modern">Our Vision</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              To redefine the digital landscape of Pakistan by replacing outdated, sluggish web templates with high-performance, future-proof engineering. We envision Spark Nexora as the national benchmark for digital excellence, where every ambitious business has the infrastructure to not just compete, but to dominate the global market.
            </p>
            <p className="text-slate-300 leading-relaxed">
              We exist to be the spark that fuels your evolution - a high-performance catalyst empowering businesses to transcend standard growth and achieve extraordinary digital success.
            </p>
          </motion.div>

          <motion.div
            className="card-modern p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-slate-100 mb-5 text-modern">Our Mission</h3>
            <p className="text-slate-300 leading-relaxed mb-5">
              Our mission is to bridge the gap between having a presence and achieving market leadership. We deliver results-driven web development by:
            </p>
            <ul className="space-y-3">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start text-slate-300 text-sm leading-relaxed">
                  <svg className="w-4 h-4 mt-0.5 mr-2 text-emerald-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
