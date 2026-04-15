'use client';

import { motion } from 'framer-motion';

type ServiceItem = {
  title: string;
  description: string;
  points: string[];
  accent: string;
  icon: JSX.Element;
};

const services: ServiceItem[] = [
  {
    title: 'Performance-First Web Development',
    description:
      'Custom web applications built from the ground up using Next.js for optimum speed, SEO strength, and long-term maintainability.',
    points: [
      'Custom Web Applications: Bespoke solutions for your exact business model.',
      'High-Velocity Architecture: Core Web Vitals optimization for sub-second loading targets.',
      'Scalable Codebase: Clean, modular development with low technical debt.',
    ],
    accent: 'from-sky-500/30 to-cyan-400/20',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" />
      </svg>
    ),
  },
  {
    title: 'Robust Backend & Cloud Infrastructure',
    description:
      'Secure backend systems and enterprise-grade deployment pipelines engineered for reliability, scale, and integration.',
    points: [
      'Database Management: Real-time and secure data handling with Supabase.',
      'Cloud Hosting & Deployment: AWS + Vercel stack for uptime and global edge delivery.',
      'API Integrations: CRM, payment gateways, ERP, and third-party tools.',
    ],
    accent: 'from-indigo-500/30 to-sky-500/20',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 014-4h1a5 5 0 019.9-1A4.5 4.5 0 1120 19H7a4 4 0 01-4-4z" />
      </svg>
    ),
  },
  {
    title: 'AI & Intelligent Automation',
    description:
      'Automation-first systems that reduce manual effort and unlock 24/7 intelligent customer interaction.',
    points: [
      'AI-Driven Chatbots: Custom assistants for support and lead capture.',
      'Workflow Automation: Internal automation tools for repetitive operations.',
    ],
    accent: 'from-violet-500/30 to-fuchsia-500/20',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M7 13h10M5 5h14a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
      </svg>
    ),
  },
  {
    title: 'Interactive User Experience (UI/UX)',
    description:
      'Interface systems designed to convert visitors into active clients while staying flawless across every device size.',
    points: [
      'Conversion-Centric Design: UX focused on lead and revenue outcomes.',
      'Mobile-First Engineering: Smooth usability from smartphones to 4K displays.',
    ],
    accent: 'from-orange-500/30 to-amber-500/20',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a4 4 0 00-4 4v7h8v-7a4 4 0 00-4-4zm-7 1h14M5 20h14" />
      </svg>
    ),
  },
  {
    title: 'Maintenance & Technical Evolution',
    description:
      'Post-launch technical ownership focused on security hardening and performance evolution.',
    points: [
      'Security Audits: Regular patching, monitoring, and protection against threats.',
      'Continuous Optimization: Performance-led refinements after launch.',
    ],
    accent: 'from-emerald-500/30 to-teal-500/20',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const ServicesSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-slate-900 to-slate-950 relative overflow-hidden px-1 lg:px-16">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-sky-500/20 rounded-full opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: [0.4, 0, 0.6, 1], repeatType: 'reverse' }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-orange-500/15 rounded-full opacity-15"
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
          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-100 mb-4 lg:mb-6 text-modern"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            Our <span className="gradient-text">Services</span>
          </motion.h2>
          <motion.div
            className="w-24 lg:w-32 h-1 bg-gradient-to-r from-primary-500 to-primary-600 mx-auto rounded-full mb-6 lg:mb-8"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            transition={{ duration: 1.5, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          />
          <motion.p
            className="text-lg lg:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            We engineer full-stack digital systems focused on performance, scalability, automation, and measurable business growth.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="card-modern p-6 h-full"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.accent} border border-slate-600/60 flex items-center justify-center text-sky-200 mb-5`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-3 text-modern">{service.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-5">{service.description}</p>
              <ul className="space-y-3">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start text-sm text-slate-300 leading-relaxed">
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
          ))}
        </div>

        <motion.div
          className="text-center mt-12 lg:mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true }}
        >
          <motion.div
            className="bg-gradient-to-r from-sky-500 to-orange-500 p-10 lg:p-16 rounded-3xl text-white relative overflow-hidden shadow-2xl"
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="relative z-10">
              <motion.h3
                className="text-3xl lg:text-4xl font-bold mb-6 text-modern"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
              >
                Need a Performance-Driven Stack?
              </motion.h3>
              <motion.p
                className="text-xl text-white/90 mb-8 max-w-3xl mx-auto px-4 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
              >
                Let&apos;s build a platform that is faster, smarter, and engineered for measurable growth in the Pakistani market.
              </motion.p>
              <motion.button
                onClick={scrollToContact}
                className="bg-white text-primary-700 hover:bg-slate-100 font-bold py-4 px-10 rounded-2xl transition-all duration-300 text-lg shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Discuss Your Project
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
