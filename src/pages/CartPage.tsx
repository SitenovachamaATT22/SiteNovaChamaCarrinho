import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCartContext } from '../context/CartContext';
import { ShippingAddress } from '../types/Cart';

const CartPage: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCartContext();
  const [address, setAddress] = useState<ShippingAddress>({
    street: '',
    number: '',
    neighborhood: '',
    city: '',
    complement: ''
  });

  const formatPrice = (price: number): string => {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  const handleAddressChange = (field: keyof ShippingAddress, value: string) => {
    setAddress(prev => ({ ...prev, [field]: value }));
  };

  const isAddressComplete = (): boolean => {
    return !!(address.street && address.number && address.neighborhood && address.city);
  };

  const generateWhatsAppMessage = (): string => {
    let message = '*Nova Chama Comércio Católico*\n\n';
    message += '*PEDIDO:*\n';
    
    cart.items.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      if (item.variations) {
        const variations = Object.entries(item.variations)
          .map(([key, value]) => `${key}: ${value}`)
          .join(', ');
        message += `   Variações: ${variations}\n`;
      }
      message += `   Quantidade: ${item.quantity}\n`;
      message += `   Preço unitário: ${formatPrice(item.price)}\n`;
      message += `   Subtotal: ${formatPrice(item.price * item.quantity)}\n\n`;
    });

    message += `*VALOR TOTAL: ${formatPrice(cart.total)}*\n\n`;

    if (isAddressComplete()) {
      message += '*ENDEREÇO DE ENTREGA:*\n';
      message += `${address.street}, ${address.number}\n`;
      message += `${address.neighborhood}\n`;
      message += `${address.city}\n`;
      if (address.complement) {
        message += `Complemento: ${address.complement}\n`;
      }
      message += '\n';
    }

    message += 'Obrigado por escolher a Nova Chama! 🙏\n';
    message += 'Aguardo confirmação da disponibilidade e prazo de entrega.';

    return message;
  };

  const handleWhatsAppCheckout = () => {
    if (cart.items.length === 0) return;

    const message = generateWhatsAppMessage();
    const url = `https://wa.me/5511965943086?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  if (cart.items.length === 0) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <ShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
            <h1 className="font-playfair text-3xl font-bold text-gray-900 mb-4">
              Seu carrinho está vazio
            </h1>
            <p className="font-inter text-gray-600 mb-8">
              Adicione alguns produtos ao seu carrinho para continuar
            </p>
            <Link
              to="/produtos"
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-inter font-semibold px-8 py-3 rounded-lg transition-colors duration-200"
            >
              Ver Produtos
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-playfair text-3xl font-bold text-gray-900 mb-8">
          Carrinho de Compras
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-playfair text-xl font-semibold text-gray-900">
                    Itens do Pedido
                  </h2>
                  <button
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700 font-inter text-sm"
                  >
                    Limpar carrinho
                  </button>
                </div>

                <div className="space-y-4">
                  {cart.items.map((item) => (
                    <div key={item.id} className="p-4 border border-gray-200 rounded-lg">
                      {/* Mobile Layout */}
                      <div className="block sm:hidden">
                        <div className="flex items-start space-x-3 mb-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-inter font-medium text-gray-900 text-sm leading-tight">
                              {item.name}
                            </h3>
                            {item.variations && (
                              <p className="font-inter text-xs text-gray-500 mt-1">
                                {Object.entries(item.variations)
                                  .map(([key, value]) => `${key}: ${value}`)
                                  .join(', ')}
                              </p>
                            )}
                            <p className="font-inter text-amber-600 font-medium text-sm mt-1">
                              {formatPrice(item.price)}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:text-red-700 p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-2 rounded-full hover:bg-gray-100 border border-gray-200"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-inter font-medium text-base min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-2 rounded-full hover:bg-gray-100 border border-gray-200"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          
                          <div className="text-right">
                            <p className="font-inter font-semibold text-gray-900 text-base">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Desktop Layout */}
                      <div className="hidden sm:flex items-center space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <h3 className="font-inter font-medium text-gray-900">{item.name}</h3>
                        {item.variations && (
                          <p className="font-inter text-sm text-gray-500">
                            {Object.entries(item.variations)
                              .map(([key, value]) => `${key}: ${value}`)
                              .join(', ')}
                          </p>
                        )}
                        <p className="font-inter text-amber-600 font-medium">
                          {formatPrice(item.price)}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded-full hover:bg-gray-100"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-inter font-medium w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded-full hover:bg-gray-100"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-inter font-semibold text-gray-900">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600 hover:text-red-700 mt-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary and Address */}
          <div className="space-y-6">
            {/* Address Form */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-4">
                Endereço de Entrega
              </h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block font-inter text-sm font-medium text-gray-700 mb-1">
                      Rua/Avenida *
                    </label>
                    <input
                      type="text"
                      value={address.street}
                      onChange={(e) => handleAddressChange('street', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg font-inter text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      placeholder="Nome da rua"
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-sm font-medium text-gray-700 mb-1">
                      Número *
                    </label>
                    <input
                      type="text"
                      value={address.number}
                      onChange={(e) => handleAddressChange('number', e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg font-inter text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      placeholder="123"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-inter text-sm font-medium text-gray-700 mb-1">
                    Bairro *
                  </label>
                  <input
                    type="text"
                    value={address.neighborhood}
                    onChange={(e) => handleAddressChange('neighborhood', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg font-inter text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                    placeholder="Nome do bairro"
                  />
                </div>

                <div>
                  <label className="block font-inter text-sm font-medium text-gray-700 mb-1">
                    Cidade *
                  </label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => handleAddressChange('city', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg font-inter text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                    placeholder="Nome da cidade"
                  />
                </div>

                <div>
                  <label className="block font-inter text-sm font-medium text-gray-700 mb-1">
                    Complemento
                  </label>
                  <input
                    type="text"
                    value={address.complement}
                    onChange={(e) => handleAddressChange('complement', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg font-inter text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                    placeholder="Apartamento, bloco, etc."
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-4">
                Resumo do Pedido
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between font-inter">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">{formatPrice(cart.total)}</span>
                </div>
                <div className="flex justify-between font-inter">
                  <span className="text-gray-600">Frete:</span>
                  <span className="font-medium">A calcular</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between font-playfair text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-amber-600">{formatPrice(cart.total)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleWhatsAppCheckout}
                disabled={!isAddressComplete()}
                className={`w-full mt-6 py-4 px-6 rounded-lg font-inter font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                  isAddressComplete()
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <MessageCircle size={20} />
                <span>Finalizar Pedido no WhatsApp</span>
              </button>

              {!isAddressComplete() && (
                <p className="font-inter text-sm text-red-600 mt-2 text-center">
                  Preencha todos os campos obrigatórios do endereço
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;