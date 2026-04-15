'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import PaymentModal from './PaymentModal';

type PackageTier = {
  name: string;
  target: string;
  priceRange: string;
  bestFor: string;
  included: string[];
  featured?: boolean;
};

const packageTiers: PackageTier[] = [
  {
    name: 'The Digital Foundation\n(Starter)',
    target: 'Small businesses, startups, and local professionals',
    priceRange: 'PKR 45,000 - 65,000',
    bestFor: 'Professional identity and lead generation',
    included: [
      '3-5 custom-built pages (Home, Services, Contact, etc.)',
      'Fully responsive design (mobile-optimized)',
      'Basic on-page SEO (Google Search Console setup)',
      'WhatsApp integration for local lead generation',
      '1 year basic technical support',
    ],
  },
  {
    name: 'The Growth Engine\n(Professional)',
    target: 'Established SMEs and corporate brands',
    priceRange: 'PKR 90,000 - 140,000',
    bestFor: 'Performance-driven corporate presence',
    included: [
      'Up to 10-12 pages with a Next.js high-speed framework',
      'Blog/resource section with CMS for easy updates',
      'Speed optimization with sub-2 second target load time',
      'Custom graphics and branded UI/UX',
      '1 year basic technical support',
    ],
    featured: true,
  },
  {
    name: 'The E-Commerce\nPowerhouse',
    target: 'Retailers and online-first brands',
    priceRange: 'PKR 150,000 - 250,000+',
    bestFor: 'Seamless online selling that outperforms templates',
    included: [
      'Full product management system (unlimited products)',
      'Local payment integrations (JazzCash, EasyPaisa, bank transfer)',
      'Order tracking and SMS notifications',
      'Inventory management and security patches',
      'Conversion rate optimization (CRO) features',
    ],
  },
  {
    name: 'Spark Nexora Custom Build\n(Enterprise)',
    target: 'Tech startups and specialized service providers',
    priceRange: 'Custom quote (Starting from PKR 300,000)',
    bestFor: 'Complex web apps and unique business models',
    included: [
      'Full-stack development with Next.js + Supabase',
      'Custom AI chatbots for 24/7 customer support',
      'Bespoke API development and third-party integrations',
      'Cloud infrastructure setup (AWS/Vercel) for high availability',
      'Priority maintenance and security audits',
    ],
  },
];

const PackagesSection = () => {
  const [selectedPackage, setSelectedPackage] = useState<{
    name: string;
    price: number;
    description: string;
  } | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const getNumericPrice = (priceRange: string) => {
    const match = priceRange.match(/\d[\d,]*/);
    if (!match) return 0;
    return Number(match[0].replace(/,/g, ''));
  };

  const handlePackageSelect = (tier: PackageTier) => {
    setSelectedPackage({
      name: tier.name.replace('\n', ' '),
      price: getNumericPrice(tier.priceRange),
      description: tier.bestFor,
    });
    setIsPaymentModalOpen(true);
  };

  const closePaymentModal = () => {
    setIsPaymentModalOpen(false);
    setSelectedPackage(null);
  };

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
    <section id="packages" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-sky-500/20 rounded-full opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: [0.4, 0, 0.6, 1], repeatType: 'reverse' }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-orange-500/15 rounded-full opacity-15"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: [0.4, 0, 0.6, 1], repeatType: 'reverse' }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-slate-100 mb-6 text-modern"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            Packages Built For <span className="gradient-text">Real Business Growth</span>
          </motion.h2>
          <motion.div
            className="w-28 h-1 bg-gradient-to-r from-sky-500 to-orange-500 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 112 }}
            transition={{ duration: 1.5, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          />
          <motion.p
            className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
          >
            From startup foundations to enterprise-grade platforms, each package is engineered for performance, scalability, and local market conversion.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto items-stretch">
          {packageTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              className={`relative rounded-3xl border h-full flex flex-col overflow-visible backdrop-blur-sm ${
                tier.featured
                  ? 'border-sky-400/70 bg-slate-900 shadow-[0_0_0_1px_rgba(56,189,248,0.35)]'
                  : 'border-slate-700 bg-slate-900/85'
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.01, boxShadow: '0 22px 50px rgba(2, 6, 23, 0.45)' }}
            >
              {tier.featured ? (
                <span className="absolute -top-3 right-4 z-20 inline-flex items-center text-[11px] px-3 py-1 rounded-full bg-sky-500 text-slate-950 border border-sky-300 shadow-lg shadow-sky-500/30 font-semibold">
                  Most Popular
                </span>
              ) : null}

              <div className={`p-5 border-b rounded-t-3xl ${tier.featured ? 'border-sky-400/40' : 'border-slate-700'} bg-gradient-to-r from-sky-500/20 to-orange-500/15`}>
                <h3 className="text-lg font-bold text-slate-100 leading-snug text-modern whitespace-pre-line">{tier.name}</h3>
              </div>

              <div className="p-5 flex flex-col h-full">
              
                <div className="rounded-xl border border-slate-700/80 bg-slate-950/60 px-4 py-3 mb-4 min-h-[88px] flex items-center">
                  <p className="text-lg font-bold text-sky-300 leading-tight">{tier.priceRange}</p>
                </div>
                <p className="text-sm text-slate-300 mb-5 min-h-[66px]">
                  <span className="font-semibold text-slate-100">Best For:</span> {tier.bestFor}
                </p>

                <ul className="space-y-2.5 mb-6 flex-grow">
                  {tier.included.map((item) => (
                    <li key={item} className="flex items-start text-[13px] text-slate-300 leading-relaxed">
                      <svg className="w-4 h-4 mt-0.5 mr-2 text-emerald-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  onClick={() => handlePackageSelect(tier)}
                  className={`w-full py-3 px-5 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg ${
                    tier.featured
                      ? 'bg-gradient-to-r from-sky-500 to-orange-500 hover:from-sky-400 hover:to-orange-400'
                      : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-400 hover:to-primary-500'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Purchase This Package
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true }}
        >
          <motion.div
            className="bg-gradient-to-br from-slate-900/90 to-slate-950 border border-slate-700 p-8 rounded-3xl shadow-xl max-w-6xl mx-auto"
            whileHover={{ scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 text-left">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-100 mb-4 text-modern">Ready to Build a Digital Powerhouse?</h3>
                <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                  Ideas are just the beginning; results are what matter. If you are tired of slow, template-based websites that fail to convert, you are in the right place. At Spark Nexora, we do not just make websites - we engineer high-performance platforms designed to dominate the Pakistani market.
                </p>
                <h4 className="text-lg md:text-xl font-bold text-slate-100 mb-3 text-modern">Why Work With Spark Nexora?</h4>
                <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                  Most agencies will sell you a generic WordPress template for PKR 20k that feels sluggish and looks like everyone else&apos;s. We do things differently.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    onClick={scrollToContact}
                    className="btn-primary"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Start Your Project
                  </motion.button>
                  <motion.button
                    onClick={scrollToServices}
                    className="btn-outline"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Services
                  </motion.button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
                  <p className="text-slate-300 leading-relaxed">
                    <span className="text-sky-300 font-semibold">The Next.js Advantage:</span> We build with Next.js, making your site up to 10x faster than traditional platforms. Speed is how you rank better and keep customers from bouncing.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
                  <p className="text-slate-300 leading-relaxed">
                    <span className="text-sky-300 font-semibold">Localized Ecosystems:</span> Native WhatsApp integration and EasyPaisa/JazzCash-ready flows make local lead generation and transactions effortless.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
                  <p className="text-slate-300 leading-relaxed">
                    <span className="text-sky-300 font-semibold">Market Dominance:</span> We bridge the gap between having a site and owning your niche.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {selectedPackage && (
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={closePaymentModal}
          packageData={selectedPackage}
        />
      )}
    </section>
  );
};

export default PackagesSection;
