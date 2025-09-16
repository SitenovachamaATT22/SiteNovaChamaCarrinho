import React from 'react';
import HeroSection from '../components/HeroSection';
import CategoriesSection from '../components/CategoriesSection';
import NewProductsSection from '../components/NewProductsSection';
import PromotionalBanner from '../components/PromotionalBanner';
import BestSellersSection from '../components/BestSellersSection';

const Home: React.FC = () => {
  return (
    <div className="pt-16">
      <HeroSection />
      <CategoriesSection />
      <NewProductsSection />
      <PromotionalBanner />
      <BestSellersSection />
    </div>
  );
};

export default Home;