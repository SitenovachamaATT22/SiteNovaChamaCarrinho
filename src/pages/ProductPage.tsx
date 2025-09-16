import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Share2, MessageCircle, ArrowLeft } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import AddToCartButton from '../components/AddToCartButton';

const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedVariations, setSelectedVariations] = useState<{[key: string]: string}>({});
  const [currentPrice, setCurrentPrice] = useState<number | null>(null);

  if (!product) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-playfair text-2xl font-bold text-gray-900 mb-4">
            Produto não encontrado
          </h1>
          <Link to="/produtos" className="text-amber-600 hover:text-amber-700">
            Voltar aos produtos
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product);

  const handleVariationChange = (variationType: string, value: string) => {
    setSelectedVariations(prev => ({
      ...prev,
      [variationType]: value
    }));
    
    // Update price based on selected variation
    if (product.pricing && value) {
      setCurrentPrice(product.pricing[value]);
    }
  };

  // Initialize price on component mount
  React.useEffect(() => {
    if (product.price) {
      setCurrentPrice(product.price);
    } else if (product.pricing) {
      const prices = Object.values(product.pricing);
      setCurrentPrice(Math.min(...prices));
    }
  }, [product]);

  const handleWhatsAppClick = () => {
    const variationText = Object.entries(selectedVariations)
      .map(([type, value]) => `${type}: ${value}`)
      .join(', ');
    
    const priceText = currentPrice ? ` - Preço: R$ ${currentPrice.toFixed(2).replace('.', ',')}` : '';
    const message = `Olá, tenho interesse em ${product.name}${variationText ? ` (${variationText})` : ''}${priceText}. Poderia confirmar disponibilidade?`;
    
    const url = `https://wa.me/5511965943086?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleShareClick = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.shortDescription,
        url: window.location.href,
      }).catch(() => {
        // Fallback to clipboard if share fails
        navigator.clipboard.writeText(window.location.href);
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const getDisplayPrice = () => {
    if (currentPrice) {
      return `R$ ${currentPrice.toFixed(2).replace('.', ',')}`;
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
    <div className="pt-16 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => window.history.back()}
            className="flex items-center space-x-2 text-gray-600 hover:text-amber-600 transition-colors duration-200 font-inter"
          >
            <ArrowLeft size={20} />
            <span>Voltar</span>
          </button>
        </div>

        {/* Breadcrumbs */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm font-inter text-gray-500">
            <Link to="/" className="hover:text-amber-600">Início</Link>
            <span>/</span>
            <Link to={`/produtos/${product.categorySlug}`} className="hover:text-amber-600">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </nav>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200"
                  >
                    <ChevronLeft size={20} className="text-gray-700" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200"
                  >
                    <ChevronRight size={20} className="text-gray-700" />
                  </button>
                </>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      index === currentImageIndex 
                        ? 'border-amber-600 shadow-md' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title and Category */}
            <div>
              <h1 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <p className="font-inter text-amber-600 font-medium mb-1">{product.category}</p>
              <p className="font-inter text-gray-600">{product.shortDescription}</p>
            </div>

            {/* Price */}
            <div className="py-2">
              <span className="font-playfair text-3xl font-bold text-green-600">
                {getDisplayPrice()}
              </span>
            </div>

            {/* Features/Highlights */}
            <div>
              <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-3">Destaques</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-amber-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="font-inter text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Variations */}
            {product.variations && product.variations.map((variation) => (
              <div key={variation.type}>
                <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-3">
                  {variation.name}
                </h3>
                <select
                  value={selectedVariations[variation.type] || ''}
                  onChange={(e) => handleVariationChange(variation.type, e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg font-inter text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                >
                  <option value="">Selecione {variation.name.toLowerCase()}</option>
                  {variation.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            {/* Specifications */}
            {product.specifications && (
              <div>
                <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-3">Especificações</h3>
                <div className="space-y-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <span className="font-inter text-gray-600">{key}:</span>
                      <span className="font-inter text-gray-900 font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <AddToCartButton
                product={product}
                selectedVariations={selectedVariations}
                price={currentPrice || undefined}
                className="w-full py-4"
              />
              
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-inter font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>Consultar no WhatsApp</span>
              </button>
              
              <button
                onClick={handleShareClick}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-inter font-medium py-2 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <Share2 size={18} />
                <span>Compartilhar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-16">
          <div className="bg-gray-50 rounded-lg p-8">
            <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-6">Descrição do Produto</h2>
            <p className="font-inter text-gray-700 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-8">
              Produtos Relacionados
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;