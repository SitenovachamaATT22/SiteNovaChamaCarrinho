import React from 'react';
import ProductCard from './ProductCard';
import { getNewProducts } from '../data/products';

const NewProductsSection: React.FC = () => {
  const newProducts = getNewProducts();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          NOVIDADES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} size="large" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewProductsSection;