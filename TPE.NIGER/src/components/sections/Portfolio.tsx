import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const projects = [
  {
    title: 'Installation Résidentielle de Luxe',
    location: 'Dakar, Sénégal',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/residential-project-senegal-285611a3-1771610057640.webp',
    type: 'Résidentiel'
  },
  {
    title: 'Centrale Solaire Villageoise',
    location: 'Tahoua, Niger',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/solar-farm-niger-67c39701-1771610062662.webp',
    type: 'Industriel'
  },
  {
    title: 'Maintenance Industrielle',
    location: 'Ouagadougou, Burkina Faso',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/team-at-work-31c6ffed-1771610060086.webp',
    type: 'Maintenance'
  },
  {
    title: 'Électrification de Siège Social',
    location: 'Libreville, Gabon',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/industrial-electricity-f80ed5f7-1771610057981.webp',
    type: 'Tertiaire'
  },
  {
    title: 'Boutique Électrique & Solaire',
    location: 'Niamey, Niger',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/electrical-store-dc90768e-1771610057317.webp',
    type: 'Boutique'
  },
  {
    title: 'Système Solaire Hybride',
    location: 'Cotonou, Bénin',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/solar-installation-662ca6a6-1771610064048.webp',
    type: 'Solaire'
  }
];

const Portfolio = () => {
  return (
    <section id="projets" className="py-24 bg-blue-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-yellow-500 text-sm font-bold uppercase tracking-widest mb-3">Réalisations</h2>
          <p className="text-3xl md:text-5xl font-bold">Nos Projets en Afrique</p>
          <p className="text-blue-200 mt-4 max-w-2xl">
            Découvrez nos interventions majeures au Niger, Sénégal, Burkina Faso, Nigeria, Gabon et Bénin. 
            Une expertise locale avec des standards internationaux.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="text-yellow-500 font-bold text-sm uppercase mb-2 block">{project.type}</span>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <div className="flex items-center text-gray-300">
                  <MapPin size={16} className="mr-2 text-yellow-500" />
                  <span>{project.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;