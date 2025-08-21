import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PetProfileSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabContent = [
    {
      title: "Profil",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zm-4 7a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
        </svg>
      ),
      content: (
        <div className="bg-white p-5 rounded-xl shadow-md">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=2574" 
                alt="Profil de Rex" 
                className="w-full h-auto rounded-lg shadow-sm"
              />
              <div className="mt-4 flex justify-center">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-sm bg-[#40E0D0] text-white px-4 py-2 rounded-full"
                >
                  Modifier la photo
                </motion.button>
              </div>
            </div>
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold text-[#003366] mb-4">Rex</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Espèce</p>
                  <p className="font-medium">Chien</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Race</p>
                  <p className="font-medium">Golden Retriever</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Date de naissance</p>
                  <p className="font-medium">15/04/2019</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Sexe</p>
                  <p className="font-medium">Mâle</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Poids</p>
                  <p className="font-medium">32 kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Puce électronique</p>
                  <p className="font-medium">250268712345678</p>
                </div>
              </div>
              <div className="mt-6">
                <p className="text-sm text-gray-500">Notes</p>
                <p className="font-medium">Allergie alimentaire aux céréales, adore jouer à la balle et faire de longues balades en forêt.</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Santé",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
      ),
      content: (
        <div className="bg-white p-5 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold text-[#003366] mb-4">Historique médical</h3>
          
          <div className="space-y-4">
            {[
              {
                date: "15/06/2023",
                title: "Vaccination annuelle",
                description: "CHPL + Rage, poids stable à 32kg, bonne santé générale",
                doctor: "Dr. Dupont"
              },
              {
                date: "03/02/2023",
                title: "Traitement dermatologique",
                description: "Points chauds sur la patte avant droite, traitement antibiotique pour 10 jours",
                doctor: "Dr. Martin"
              },
              {
                date: "12/09/2022",
                title: "Contrôle dentaire",
                description: "Légère accumulation de tartre, recommandation de jouets dentaires spécifiques",
                doctor: "Dr. Dupont"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-l-4 border-[#40E0D0] pl-4 py-2"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-[#003366]">{item.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    <p className="text-xs text-gray-500 mt-2">Vétérinaire: {item.doctor}</p>
                  </div>
                  <p className="text-xs bg-[#F0FFFF] px-2 py-1 rounded text-[#003366]">{item.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-6 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm bg-[#40E0D0] text-white px-4 py-2 rounded-full"
            >
              Ajouter un événement
            </motion.button>
          </div>
        </div>
      )
    },
    {
      title: "Documents",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
      ),
      content: (
        <div className="bg-white p-5 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold text-[#003366] mb-4">Documents importants</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Carnet de vaccination",
                date: "15/06/2023",
                type: "PDF",
                size: "2.4 MB"
              },
              {
                title: "Passeport européen",
                date: "03/05/2020",
                type: "PDF",
                size: "1.8 MB"
              },
              {
                title: "Certificat de puce électronique",
                date: "20/07/2019",
                type: "PDF",
                size: "0.8 MB"
              },
              {
                title: "Assurance santé animale",
                date: "01/01/2023",
                type: "PDF",
                size: "1.2 MB"
              }
            ].map((doc, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-[#F0FFFF] transition-colors"
              >
                <div className="w-10 h-10 bg-[#E6F2F8] rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-[#003366]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div className="flex-grow">
                  <p className="font-medium text-[#003366]">{doc.title}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-xs text-gray-500">{doc.date}</span>
                    <span className="text-xs mx-2 text-gray-300">•</span>
                    <span className="text-xs text-gray-500">{doc.type}</span>
                    <span className="text-xs mx-2 text-gray-300">•</span>
                    <span className="text-xs text-gray-500">{doc.size}</span>
                  </div>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                </svg>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-6 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm bg-[#40E0D0] text-white px-4 py-2 rounded-full flex items-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              Ajouter un document
            </motion.button>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4">
          Gérez le profil de vos animaux
        </h2>
        <p className="text-lg text-[#555555] max-w-2xl mx-auto">
          Un tableau de bord complet pour suivre et organiser toutes les informations importantes de vos compagnons.
        </p>
      </motion.div>

      <div className="bg-[#F5F9FC] p-6 rounded-2xl shadow-lg">
        <div className="flex mb-6 border-b overflow-x-auto scrollbar-hide">
          {tabContent.map((tab, index) => (
            <motion.button
              key={index}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center px-5 py-3 border-b-2 whitespace-nowrap ${
                activeTab === index
                  ? 'border-[#40E0D0] text-[#003366]'
                  : 'border-transparent text-gray-500 hover:text-[#003366]'
              }`}
              onClick={() => setActiveTab(index)}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.title}
            </motion.button>
          ))}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {tabContent[activeTab].content}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {[
          {
            icon: (
              <svg className="w-8 h-8 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
              </svg>
            ),
            title: "Gestion multi-animaux",
            description: "Gérez facilement plusieurs animaux avec des profils séparés et personnalisables."
          },
          {
            icon: (
              <svg className="w-8 h-8 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            ),
            title: "Calendrier intelligent",
            description: "Visualisez les rendez-vous à venir et recevez des rappels en temps opportun."
          },
          {
            icon: (
              <svg className="w-8 h-8 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            ),
            title: "Données sécurisées",
            description: "Vos informations sont cryptées et protégées selon les normes RGPD les plus strictes."
          }
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <div className="rounded-full bg-[#F0FFFF] w-16 h-16 flex items-center justify-center mb-4">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-[#003366] mb-2">{item.title}</h3>
            <p className="text-[#555555]">{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default PetProfileSection;
