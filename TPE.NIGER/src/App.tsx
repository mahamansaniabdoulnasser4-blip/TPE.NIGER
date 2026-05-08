import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Products from './components/sections/Products';
import Portfolio from './components/sections/Portfolio';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import { Toaster } from 'sonner';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-center" richColors />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Products />
        <Portfolio />
        <section id="a-propos" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/team-at-work-31c6ffed-1771610060086.webp"
                    alt="L'équipe TPE"
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-yellow-500 p-8 rounded-2xl hidden md:block">
                  <p className="text-4xl font-black text-blue-900">20+</p>
                  <p className="text-sm font-bold text-blue-950 uppercase tracking-tighter">Années de Succès</p>
                </div>
              </div>
              <div className="lg:w-1/2">
                <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-3">À Propos de TPE</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Un Leader de l'Énergie au Niger depuis 2004</h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  Toute Prestations en Électricité (TPE) est née d'une vision : apporter des solutions électriques fiables et modernes aux entreprises et particuliers du Niger. 
                  En deux décennies, nous avons étendu notre expertise bien au-delà de nos frontières.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-gray-700 font-medium">Interventions dans 6 pays de la sous-région</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-gray-700 font-medium">Spécialiste certifié en énergies renouvelables</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-gray-700 font-medium">Plus de 1000 installations réussies</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-8 py-8 border-t border-gray-100">
                  <div>
                    <h5 className="text-blue-900 font-bold text-xl">50+</h5>
                    <p className="text-gray-500 text-sm">Experts Techniques</p>
                  </div>
                  <div>
                    <h5 className="text-blue-900 font-bold text-xl">24/7</h5>
                    <p className="text-gray-500 text-sm">Support Maintenance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;