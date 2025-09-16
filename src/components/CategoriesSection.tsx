import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Flame, Wine, Sparkles, Cross, Circle } from 'lucide-react';
import { categories } from '../data/products';

const CategoriesSection: React.FC = () => {
  const navigate = useNavigate();

  const categoryIcons = {
    'velas': Flame,
    'vinhos': Wine,
    'incensos': Sparkles,
    'metais': Cross,
    'hostias': Circle
  };

  const handleCategoryClick = (categorySlug: string) => {
    navigate(`/produtos/${categorySlug}`);
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Nossas Categorias
        </h2>
        
        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 lg:grid-cols-5 gap-8">
          {categories.map((category) => {
            const IconComponent = categoryIcons[category.slug as keyof typeof categoryIcons];
            
            return (
              <button
                key={category.slug}
                onClick={() => handleCategoryClick(category.slug)}
                className="group flex flex-col items-center"
              >
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-colors duration-300 shadow-lg group-hover:opacity-90"
                  style={{ backgroundColor: '#fe5f05' }}
                >
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-playfair font-semibold text-gray-900 text-center group-hover:text-amber-600 transition-colors duration-300">
                  {category.name}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
          {categories.map((category) => {
            const IconComponent = categoryIcons[category.slug as keyof typeof categoryIcons];
            
            return (
              <button
                key={category.slug}
                onClick={() => handleCategoryClick(category.slug)}
                className="group flex flex-col items-center flex-shrink-0"
              >
                <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-colors duration-300 shadow-lg" style={{ backgroundColor: '#fe5f05' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5540a'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fe5f05'}>
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-playfair font-semibold text-gray-900 text-center group-hover:text-amber-600 transition-colors duration-300 text-sm whitespace-nowrap">
                  {category.name}
                </h3>
              </button>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;