import React from 'react';
import SearchBar from './SearchBar';

const HeroSection: React.FC = () => {
  return (
    <section className="relative">
      {/* Search Bar */}
      <div className="bg-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SearchBar />
        </div>
      </div>
      
      {/* Hero Banner - Altura responsiva adequada */}
      <div 
        className="relative h-48 sm:h-64 md:h-80 lg:h-96 xl:h-[500px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://i.ibb.co/kVJgBMGf/Novo-banner.png)'
        }}
      >
        {/* Overlay sutil para melhor contraste */}
        <div className="absolute inset-0 bg-black bg-opacity-5"></div>
      </div>
    </section>
  );
};

export default HeroSection;