import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';

const CartIcon: React.FC = () => {
  const { getItemCount } = useCartContext();
  const navigate = useNavigate();
  const itemCount = getItemCount();

  const handleCartClick = () => {
    navigate('/carrinho');
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  return (
    <button
      onClick={handleCartClick}
      className="relative p-2 text-gray-700 hover:text-amber-600 transition-colors duration-200"
      aria-label="Carrinho de compras"
    >
      <ShoppingCart size={24} />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </button>
  );
};

export default CartIcon;