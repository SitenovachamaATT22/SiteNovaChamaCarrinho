import React, { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { useCartContext } from '../context/CartContext';
import { Product } from '../types/Product';

interface AddToCartButtonProps {
  product: Product;
  selectedVariations?: { [key: string]: string };
  price?: number;
  className?: string;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ 
  product, 
  selectedVariations = {}, 
  price,
  className = ""
}) => {
  const { addToCart } = useCartContext();
  const [isAdded, setIsAdded] = useState(false);

  const getPrice = (): number => {
    if (price) return price;
    if (product.price) return product.price;
    if (product.pricing) {
      const prices = Object.values(product.pricing);
      return Math.min(...prices);
    }
    return 0;
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const cartItem = {
      id: `${product.id}-${JSON.stringify(selectedVariations)}`,
      productId: product.id,
      name: product.name,
      image: product.images[0],
      price: getPrice(),
      variations: Object.keys(selectedVariations).length > 0 ? selectedVariations : undefined
    };

    addToCart(cartItem);
    setIsAdded(true);

    // Reset the "added" state after 2 seconds
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const finalPrice = getPrice();
  const canAddToCart = finalPrice > 0;

  if (!canAddToCart) {
    return null;
  }

  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdded}
      className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-inter font-medium transition-all duration-200 ${
        isAdded
          ? 'bg-green-500 text-white'
          : 'bg-amber-600 hover:bg-amber-700 text-white'
      } ${className}`}
    >
      {isAdded ? (
        <>
          <Check size={18} />
          <span>Adicionado!</span>
        </>
      ) : (
        <>
          <ShoppingCart size={18} />
          <span>Adicionar ao Carrinho</span>
        </>
      )}
    </button>
  );
};

export default AddToCartButton;