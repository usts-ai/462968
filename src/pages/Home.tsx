import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeatureSection from '../components/FeatureSection';
import PetProfileSection from '../components/PetProfileSection';
import PricingSection from '../components/PricingSection';
import TestimonialsSection from '../components/TestimonialsSection';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#F5F9FC] to-[#E6F2F8] text-[#333333]">
      <Header />
      
      <main className="flex-grow">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 sm:px-6 lg:px-8"
        >
          <HeroSection />
          <FeatureSection />
          <PetProfileSection />
          <PricingSection />
          <TestimonialsSection />
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
