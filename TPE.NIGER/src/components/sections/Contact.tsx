import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Merci ! Votre message a été envoyé. Nous vous répondrons dans les plus brefs délais.');
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-3">Nous Contacter</h2>
            <p className="text-3xl md:text-5xl font-bold text-gray-900 mb-8">Parlons de Votre Projet</p>
            <p className="text-gray-600 mb-12 leading-relaxed">
              Basé à Niamey, TPE intervient sur tout le territoire national nigérien et dans la sous-région. 
              Nos experts sont disponibles pour étudier vos besoins énergétiques.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-yellow-500 p-4 rounded-xl mr-6">
                  <MapPin className="text-white h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-lg mb-1">Siège Social</h4>
                  <p className="text-gray-600">Quartier Aéroport, Niamey, Niger</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-yellow-500 p-4 rounded-xl mr-6">
                  <Phone className="text-white h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-lg mb-1">Téléphone</h4>
                  <p className="text-gray-600">+227 00 00 00 00 / +227 00 00 00 01</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-yellow-500 p-4 rounded-xl mr-6">
                  <Mail className="text-white h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-lg mb-1">Email</h4>
                  <p className="text-gray-600">contact@tpe-niger.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom Complet</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                    placeholder="+227..."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Intéressé</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all">
                  <option>Installation Solaire</option>
                  <option>Maintenance Industrielle</option>
                  <option>Installation Résidentielle</option>
                  <option>Achat de Matériel</option>
                  <option>Autre</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                  placeholder="Décrivez votre projet..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-colors"
              >
                <span>Envoyer le Message</span>
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;