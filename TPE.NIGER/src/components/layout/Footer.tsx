import React from 'react';
import { Zap, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-yellow-500 p-2 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">TPE NIGER</span>
            </div>
            <p className="text-blue-200 leading-relaxed">
              Toute Prestations en Électricité - Expert en solutions énergétiques durables et maintenance haute performance au Niger et en Afrique de l'Ouest.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-blue-900/50 p-2 rounded-full hover:bg-yellow-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-blue-900/50 p-2 rounded-full hover:bg-yellow-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-blue-900/50 p-2 rounded-full hover:bg-yellow-500 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-yellow-500 pl-4">Liens Rapides</h4>
            <ul className="space-y-4 text-blue-200">
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Accueil</a></li>
              <li><a href="#services" className="hover:text-yellow-500 transition-colors">Nos Services</a></li>
              <li><a href="#boutique" className="hover:text-yellow-500 transition-colors">Boutique Solaire</a></li>
              <li><a href="#projets" className="hover:text-yellow-500 transition-colors">Réalisations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-yellow-500 pl-4">Services</h4>
            <ul className="space-y-4 text-blue-200">
              <li>Maintenance Industrielle</li>
              <li>Énergie Solaire</li>
              <li>Installation Tertiaire</li>
              <li>Vente de Matériel</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-l-4 border-yellow-500 pl-4">Newsletter</h4>
            <p className="text-blue-200 mb-4">Inscrivez-vous pour recevoir nos conseils énergétiques.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="bg-blue-900/50 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-yellow-500 outline-none"
              />
              <button className="bg-yellow-500 px-4 py-2 rounded-r-lg font-bold hover:bg-yellow-600 transition-colors">
                OK
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-300">
          <p>© 2024 TPE (Toute Prestations en Électricité) Niger. Tous droits réservés.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Mentions Légales</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;