import React from 'react';
import { useNavigate } from 'react-router-dom';

const PromotionalBanner: React.FC = () => {
  const navigate = useNavigate();

  const banners = [
    {
      image: 'https://i.ibb.co/XrtDr2Ld/velas.png',
      category: 'velas',
      alt: 'Velas'
    },
    {
      image: 'https://i.ibb.co/39WW76Jt/incensos.png',
      category: 'incensos',
      alt: 'Incensos'
    },
    {
      image: 'https://i.ibb.co/7fByKgK/metais.png',
      category: 'metais',
      alt: 'Metais'
    }
  ];

  const handleCategoryClick = (categorySlug: string) => {
    navigate(`/produtos/${categorySlug}`);
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {banners.map((banner, index) => (
            <button
              key={index}
              onClick={() => handleCategoryClick(banner.category)}
              className="group w-full"
            >
              <div className="h-64 rounded-lg overflow-hidden transition-transform duration-200 group-hover:scale-105">
                <img
                  src={banner.image}
                  alt={banner.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromotionalBanner;