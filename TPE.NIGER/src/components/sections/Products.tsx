import React from 'react';
import { ShoppingCart, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const products = [
  {
    id: 1,
    name: 'Panneau Solaire Monocristallin',
    category: 'Solaire',
    price: 'Sur Devis',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/solar-installation-662ca6a6-1771610064048.webp',
    features: ['Haute Efficacité', 'Résistant aux fortes chaleurs', 'Garantie 25 ans']
  },
  {
    id: 2,
    name: 'Batterie Lithium LiFePO4',
    category: 'Stockage',
    price: 'Sur Devis',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/electrical-store-dc90768e-1771610057317.webp',
    features: ['6000+ Cycles', 'Gestion BMS intégrée', 'Installation murale']
  },
  {
    id: 3,
    name: 'Boîtier de Protection DC/AC',
    category: 'Composants',
    price: 'Sur Devis',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/86eae2a3-92f3-4a13-866b-6ba4469df9d3/industrial-electricity-f80ed5f7-1771610057981.webp',
    features: ['Parafoudre intégré', 'Étanchéité IP65', 'Normes CE/NF']
  }
];

const Products = () => {
  const handleQuote = (productName: string) => {
    toast.success(`Demande de devis pour ${productName} enregistrée !`);
  };

  return (
    <section id="boutique" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-3">Vente de Matériel</h2>
            <p className="text-3xl md:text-5xl font-bold text-gray-900">Notre Catalogue Premium</p>
          </div>
          <p className="max-w-md text-gray-600">
            Nous sélectionnons le meilleur matériel électrique mondial pour garantir la performance et la sécurité de vos installations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product) => (
            <div key={product.id} className="group border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">{product.name}</h3>
                <p className="text-yellow-600 font-bold text-xl mb-6">{product.price}</p>
                
                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleQuote(product.name)}
                  className="w-full flex items-center justify-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-xl font-bold transition-colors"
                >
                  <ShoppingCart size={20} />
                  <span>Demander un prix</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;