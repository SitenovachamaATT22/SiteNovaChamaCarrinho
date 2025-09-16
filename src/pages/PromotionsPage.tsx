import React from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const PromotionsPage: React.FC = () => {
  // For now, show best sellers as promotional items
  const promotionalProducts = products.filter(product => product.isBestSeller);

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Promoções
          </h1>
          <p className="font-inter text-gray-600 max-w-2xl mx-auto">
            Confira nossa seleção especial de produtos com condições especiais. 
            Entre em contato via WhatsApp para saber mais sobre preços e disponibilidade.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {promotionalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {promotionalProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="font-inter text-gray-500">
              Nenhuma promoção ativa no momento. Visite novamente em breve!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PromotionsPage;