import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: '0px 5px 15px rgba(0, 0, 0, 0.1)',
      transition: {
        duration: 0.3,
      },
    },
    tap: { scale: 0.95 },
  };

  return (
    <section className="py-20 md:py-32 relative overflow-hidden" id="accueil">
      {/* Background circles */}
      <motion.div
        className="absolute -top-20 -right-20 w-72 h-72 bg-[#E6F2F8] rounded-full opacity-60"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      />
      <motion.div
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#D4F1F9] rounded-full opacity-60"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      />
      
      <div className="container mx-auto px-4 z-10 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            className="flex-1 md:pr-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#003366] leading-tight mb-6"
              variants={itemVariants}
            >
              Prenez soin de vos animaux <span className="text-[#40E0D0]">comme jamais auparavant</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg text-[#555555] mb-8"
              variants={itemVariants}
            >
              SecuAnimale révolutionne la gestion de santé de vos compagnons avec un carnet de santé digital, des rappels automatiques et un accès direct à des professionnels qualifiés.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <motion.button
                className="bg-[#40E0D0] hover:bg-[#35C4B5] text-white font-medium py-3 px-6 rounded-lg shadow-md transition-colors"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Essayer gratuitement
              </motion.button>
              
              <motion.button
                className="bg-white text-[#003366] border border-[#003366] font-medium py-3 px-6 rounded-lg shadow-sm transition-colors hover:bg-[#F5F9FC]"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                En savoir plus
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-8 flex items-center gap-4"
              variants={itemVariants}
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((num) => (
                  <div 
                    key={num} 
                    className={`w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-[#${num * 2}${num * 2}${num * 2}]`}
                  >
                    <img 
                      src={`https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80`} 
                      alt="Utilisateur" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#555555]">
                <span className="font-semibold">+2000</span> propriétaires d'animaux satisfaits
              </p>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#40E0D0] to-[#87CEEB] rounded-2xl transform rotate-3 scale-105 -z-10 opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=2574" 
                alt="Chien heureux avec son maître" 
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              
              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#87CEEB] rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#555555]">Rappel</p>
                    <p className="text-sm font-semibold">Vaccin de Rex dans 3 jours</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -top-6 -right-6 bg-white p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#DEB887] rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#555555]">Nouveau document</p>
                    <p className="text-sm font-semibold">Carnet santé mis à jour</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
