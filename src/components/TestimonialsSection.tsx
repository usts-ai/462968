import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sophie Martin',
      role: 'Propriétaire de 2 chats',
      content: 'SecuAnimale a complètement révolutionné ma façon de suivre la santé de mes chats. Les rappels automatiques me permettent de ne plus jamais rater un rendez-vous vétérinaire ou un traitement important. Une vraie tranquillité d\'esprit !',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      rating: 5,
    },
    {
      id: 2,
      name: 'Thomas Dubois',
      role: 'Propriétaire d\'un golden retriever',
      content: 'L\'application est incroyablement intuitive et le carnet de santé digital est une fonctionnalité que j\'utilise au quotidien. Pouvoir partager les informations médicales avec mon vétérinaire en un clic est vraiment pratique.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      rating: 4,
    },
    {
      id: 3,
      name: 'Dr. Claire Leroy',
      role: 'Vétérinaire à Paris',
      content: 'En tant que vétérinaire, je recommande SecuAnimale à tous mes clients. Cela facilite énormément le suivi médical et permet d\'avoir un historique complet à disposition lors des consultations. Un outil précieux pour notre profession !',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      rating: 5,
    },
    {
      id: 4,
      name: 'Antoine Berger',
      role: 'Toiletteur professionnel',
      content: 'L\'abonnement professionnel m\'a permis d\'améliorer considérablement ma visibilité et la gestion de mes rendez-vous. Mes clients apprécient les rappels automatiques et le suivi personnalisé que je peux désormais offrir.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      rating: 5,
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-16 md:py-24 relative overflow-hidden" id="témoignages">
      {/* Background decorations */}
      <motion.div
        className="absolute -top-20 -left-20 w-64 h-64 bg-[#F0FFFF] rounded-full opacity-60"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-32 h-32 bg-[#D4F1F9] rounded-full opacity-50"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4">
            Ce que nos utilisateurs en disent
          </h2>
          <p className="text-lg text-[#555555] max-w-2xl mx-auto">
            Découvrez comment SecuAnimale aide les propriétaires d'animaux et les professionnels au quotidien.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-8 rounded-2xl shadow-lg relative">
              <div className="absolute -top-4 -left-4 text-5xl text-[#40E0D0] opacity-50 font-serif">
                "
              </div>
              
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
              >
                <p className="text-lg text-[#333333] mb-6">
                  {testimonials[currentTestimonial].content}
                </p>
                
                <div className="flex items-center">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-[#003366]">
                      {testimonials[currentTestimonial].name}
                    </h4>
                    <p className="text-sm text-[#555555]">
                      {testimonials[currentTestimonial].role}
                    </p>
                  </div>
                </div>
                
                <div className="absolute bottom-0 right-0">
                  <div className="flex mt-3">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${
                          i < testimonials[currentTestimonial].rating
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-[#40E0D0]' : 'bg-gray-300'
                  }`}
                  aria-label={`Voir le témoignage ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-[#003366] to-[#004080] rounded-2xl overflow-hidden shadow-lg">
              <div className="p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Statistiques SecuAnimale</h3>
                <p className="opacity-90 mb-8">L'impact de notre application sur la santé animale</p>
                
                {[
                  { value: '15,000+', label: 'Utilisateurs actifs' },
                  { value: '98%', label: 'Taux de satisfaction' },
                  { value: '2,500+', label: 'Professionnels partenaires' },
                  { value: '50,000+', label: 'Rappels de santé envoyés' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 + index * 0.2 }}
                    className="mb-6 last:mb-0"
                  >
                    <div className="flex justify-between mb-2">
                      <span>{stat.label}</span>
                      <span className="font-bold">{stat.value}</span>
                    </div>
                    <div className="bg-white/20 h-2 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.6 + index * 0.2 }}
                        className="h-full bg-[#40E0D0] rounded-full"
                      ></motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white mt-6 p-6 rounded-xl shadow-md flex items-center"
            >
              <div className="mr-4 flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-[#F0FFFF] flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-[#003366] mb-1">Téléchargez notre rapport annuel</h4>
                <p className="text-sm text-[#555555]">Découvrez comment SecuAnimale a transformé la santé animale en 2023</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
