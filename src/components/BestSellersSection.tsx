import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';
import { getBestSellers } from '../data/products';

const BestSellersSection: React.FC = () => {
  const bestSellers = getBestSellers();
  const navigate = useNavigate();

  const handleViewAllProducts = () => {
    navigate('/produtos');
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  return (
    <section id="best-sellers" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Mais vendidos!
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {/* Botão Ver Todos os Produtos */}
        <div className="text-center mt-12">
          <button
            onClick={handleViewAllProducts}
            className="inline-block px-8 py-4 text-white font-inter font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg"
            style={{ backgroundColor: '#fe5f05' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5540a'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fe5f05'}
          >
            Ver todos os produtos
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSellersSection;