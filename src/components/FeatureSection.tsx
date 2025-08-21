import React from 'react';
import { motion } from 'framer-motion';

const FeatureSection: React.FC = () => {
  const features = [
    {
      id: 1,
      icon: (
        <svg className="w-8 h-8 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
      ),
      title: 'Carnet de santé digital',
      description:
        'Enregistrez facilement les vaccins, traitements et informations médicales de vos animaux en un seul endroit accessible à tout moment.',
    },
    {
      id: 2,
      icon: (
        <svg className="w-8 h-8 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
      title: 'Rappels automatiques',
      description:
        'Ne manquez plus jamais un rendez-vous vétérinaire, une vaccination ou une séance de toilettage grâce à nos notifications personnalisées.',
    },
    {
      id: 3,
      icon: (
        <svg className="w-8 h-8 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
        </svg>
      ),
      title: 'Stockage sécurisé',
      description:
        'Conservez en toute sécurité les documents importants de votre animal: certificats, dossiers médicaux et autres informations essentielles.',
    },
    {
      id: 4,
      icon: (
        <svg className="w-8 h-8 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
      ),
      title: 'Mise en relation',
      description:
        'Connectez-vous facilement avec des vétérinaires, toiletteurs et autres professionnels animaliers qualifiés près de chez vous.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-16 md:py-24" id="fonctionnalités">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4">
          Fonctionnalités principales
        </h2>
        <p className="text-lg text-[#555555] max-w-2xl mx-auto">
          SecuAnimale offre une suite complète d'outils pour gérer la santé et le bien-être de vos animaux de compagnie.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.id}
            variants={itemVariants}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="rounded-full bg-[#F0FFFF] w-16 h-16 flex items-center justify-center mb-4">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-[#003366] mb-3">{feature.title}</h3>
            <p className="text-[#555555]">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-16 bg-gradient-to-r from-[#E6F2F8] to-[#F0FFFF] p-8 rounded-2xl"
      >
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-2/3 mb-6 md:mb-0 md:pr-8">
            <h3 className="text-2xl font-bold text-[#003366] mb-4">
              Prêt à simplifier la gestion de santé de vos animaux ?
            </h3>
            <p className="text-[#555555] mb-6">
              Essayez SecuAnimale gratuitement pendant 30 jours et découvrez comment notre application peut transformer votre façon de prendre soin de vos compagnons.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#40E0D0] hover:bg-[#35C4B5] text-white font-medium py-3 px-6 rounded-lg shadow-md transition-colors"
          >
            Commencer gratuitement
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default FeatureSection;
