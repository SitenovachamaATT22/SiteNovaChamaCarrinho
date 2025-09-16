import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types/Product';
import AddToCartButton from './AddToCartButton';

interface ProductCardProps {
  product: Product;
  size?: 'normal' | 'large';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, size = 'normal' }) => {
  const navigate = useNavigate();
  const isLarge = size === 'large';
  
  const handleProductClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(`/produto/${product.slug}`);
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  // Get the base price for display
  const getDisplayPrice = () => {
    if (product.price) {
      return `R$ ${product.price.toFixed(2).replace('.', ',')}`;
    }
    if (product.pricing) {
      const prices = Object.values(product.pricing);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);
      if (minPrice === maxPrice) {
        return `R$ ${minPrice.toFixed(2).replace('.', ',')}`;
      }
      return `A partir de R$ ${minPrice.toFixed(2).replace('.', ',')}`;
    }
    return 'Solicitar orçamento';
  };

  return (
    <Link to={`/produto/${product.slug}`} onClick={handleProductClick} className="group">
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
        <div className={`relative overflow-hidden ${isLarge ? 'h-80' : 'h-48'}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {product.isNew && (
            <span className="absolute top-3 left-3 bg-amber-600 text-white text-xs font-inter font-semibold px-2 py-1 rounded">
              Novo
            </span>
          )}
        </div>
        <div className="p-4">
          <p className="text-xs font-inter text-gray-500 mb-1">{product.category}</p>
          <h3 className={`font-playfair font-semibold text-gray-900 mb-2 ${isLarge ? 'text-lg' : 'text-base'}`}>
            {product.name}
          </h3>
          <p className={`font-inter text-amber-600 font-medium ${isLarge ? 'text-base' : 'text-sm'}`}>
            {getDisplayPrice()}
          </p>
          <AddToCartButton 
            product={product} 
            className="w-full text-sm py-2"
          />
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;