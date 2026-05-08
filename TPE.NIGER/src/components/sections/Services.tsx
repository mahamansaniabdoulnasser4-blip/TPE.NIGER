import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Lightbulb, Zap, Factory, Home, Drill } from 'lucide-react';

const services = [
  {
    icon: <Factory className="w-8 h-8" />,
    title: 'Électricité Industrielle',
    description: "Conception, installation et maintenance de réseaux électriques pour les usines et complexes industriels."
  },
  {
    icon: <Home className="w-8 h-8" />,
    title: 'Installations Résidentielles',
    description: "Électrification complète de villas et appartements avec des finitions modernes et sécurisées."
  },
  {
    icon: <Settings className="w-8 h-8" />,
    title: 'Maintenance Préventive',
    description: "Programmes de maintenance pour assurer la pérennité et la sécurité de vos installations."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Énergie Solaire',
    description: "Solutions hybrides et autonomes avec panneaux solaires pour une indépendance énergétique."
  },
  {
    icon: <Drill className="w-8 h-8" />,
    title: 'Forage Électrique',
    description: "Installation de systèmes de pompage solaire et électrique pour l'agriculture et l'eau potable."
  },
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: 'Éclairage Public',
    description: "Solutions d'éclairage urbain et périmétrique utilisant les dernières technologies LED."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-3">Ce Que Nous Faisons</h2>
          <p className="text-3xl md:text-5xl font-bold text-gray-900">Nos Prestations de Services</p>
          <div className="w-20 h-1.5 bg-yellow-500 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all"
            >
              <div className="text-yellow-500 mb-6 bg-yellow-50 p-4 inline-block rounded-xl">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;