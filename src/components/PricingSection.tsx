import React from 'react';
import { motion } from 'framer-motion';

const PricingSection: React.FC = () => {
  const plans = [
    {
      title: 'Particulier',
      price: '3€',
      period: 'par mois',
      features: [
        'Jusqu\'à 5 profils d\'animaux',
        'Carnet de santé digital',
        'Rappels automatiques',
        'Stockage de documents (1 Go)',
        'Support par email',
      ],
      highlight: false,
      cta: 'Essayer gratuitement',
      description: '1 mois gratuit, puis 3€/mois',
    },
    {
      title: 'Professionnel Base',
      price: '10€',
      period: 'par mois',
      features: [
        'Profil professionnel',
        'Visibilité pour les clients',
        'Gestion de rendez-vous',
        'Stockage de documents (5 Go)',
        'Support prioritaire',
        'Statistiques de base',
      ],
      highlight: true,
      cta: 'Commencer maintenant',
      description: 'Pour toiletteurs et pet-sitters',
    },
    {
      title: 'Professionnel Premium',
      price: '30€',
      period: 'par mois',
      features: [
        'Profil professionnel avancé',
        'Visibilité premium dans les recherches',
        'Gestion de rendez-vous avancée',
        'Stockage de documents (15 Go)',
        'Support téléphonique dédié',
        'Statistiques avancées',
        'Intégration agenda externe',
      ],
      highlight: false,
      cta: 'Commencer maintenant',
      description: 'Pour vétérinaires et cliniques',
    },
  ];

  return (
    <section className="py-16 md:py-24" id="tarifs">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4">
          Tarifs simples et transparents
        </h2>
        <p className="text-lg text-[#555555] max-w-2xl mx-auto">
          Des formules adaptées à tous les besoins, que vous soyez propriétaire d'animaux ou professionnel du secteur.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ 
              y: -10,
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
              transition: { duration: 0.3 } 
            }}
            className={`rounded-2xl overflow-hidden ${
              plan.highlight
                ? 'bg-gradient-to-b from-[#40E0D0] to-[#87CEEB] text-white ring-4 ring-[#40E0D0] ring-opacity-50'
                : 'bg-white text-[#333333] border border-gray-200'
            }`}
          >
            {plan.highlight && (
              <div className="bg-[#003366] py-2 text-center text-sm font-medium">
                RECOMMANDÉ
              </div>
            )}
            <div className="p-8">
              <h3 className={`text-2xl font-bold mb-4 ${
                plan.highlight ? 'text-white' : 'text-[#003366]'
              }`}>
                {plan.title}
              </h3>
              
              <div className="flex items-end mb-2">
                <span className={`text-4xl font-bold ${
                  plan.highlight ? 'text-white' : 'text-[#003366]'
                }`}>
                  {plan.price}
                </span>
                <span className={`ml-1 mb-1 ${
                  plan.highlight ? 'text-white opacity-90' : 'text-[#555555]'
                }`}>
                  {plan.period}
                </span>
              </div>
              
              <p className={`text-sm mb-6 ${
                plan.highlight ? 'text-white opacity-90' : 'text-[#555555]'
              }`}>
                {plan.description}
              </p>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 rounded-lg font-medium transition-colors mb-8 ${
                  plan.highlight
                    ? 'bg-white text-[#003366] hover:bg-gray-100'
                    : 'bg-[#40E0D0] text-white hover:bg-[#35C4B5]'
                }`}
              >
                {plan.cta}
              </motion.button>
              
              <ul className="space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg
                      className={`w-5 h-5 mr-2 mt-0.5 ${
                        plan.highlight ? 'text-white' : 'text-[#40E0D0]'
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                    <span className={`text-sm ${
                      plan.highlight ? 'text-white' : 'text-[#555555]'
                    }`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-16 text-center"
      >
        <p className="text-[#555555] mb-6">
          Vous avez des besoins spécifiques ? Contactez-nous pour une offre personnalisée.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-[#003366] border border-[#003366] font-medium py-3 px-6 rounded-lg shadow-sm transition-colors hover:bg-[#F5F9FC]"
        >
          Demander un devis
        </motion.button>
      </motion.div>
    </section>
  );
};

export default PricingSection;
