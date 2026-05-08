import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Zap, ShieldCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/solar-farm-niger-67c39701-1771610062662.webp"
          alt="Infrastructure électrique"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center space-x-2 bg-yellow-500/20 border border-yellow-500/30 rounded-full px-4 py-1 mb-6">
            <span className="text-yellow-400 text-sm font-semibold uppercase tracking-wider">Expertise de 20 Ans au Niger</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            L'Énergie qui Propulse <br /> 
            <span className="text-yellow-500">Votre Développement</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl">
            TPE (Toute Prestations en Électricité) est votre partenaire de confiance pour l'installation, 
            la maintenance et la vente de matériel électrique de pointe au Niger et dans toute la sous-région.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#contact" className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center transition-all group">
              Nos Services <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#boutique" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center transition-all">
              Boutique Solaire
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-500/20 p-2 rounded-full border border-blue-400/30">
                <Award className="text-blue-400 h-6 w-6" />
              </div>
              <span className="text-gray-300 font-medium">20+ Ans d'Expérience</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-blue-500/20 p-2 rounded-full border border-blue-400/30">
                <Zap className="text-blue-400 h-6 w-6" />
              </div>
              <span className="text-gray-300 font-medium">Expertise Solaire</span>
            </div>
            <div className="hidden md:flex items-center space-x-3">
              <div className="bg-blue-500/20 p-2 rounded-full border border-blue-400/30">
                <ShieldCheck className="text-blue-400 h-6 w-6" />
              </div>
              <span className="text-gray-300 font-medium">Garantie & Qualité</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;