'use client';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface ProductSectionProps {
  title: string;
  subtitle: string;
  products: Product[];
  showViewAll?: boolean;
}

const ProductSection = ({ title, subtitle, products, showViewAll = true }: ProductSectionProps) => {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState<{ [key: number]: boolean }>({});

  const handleLike = (productId: number) => {
    setLiked(prev => ({ ...prev, [productId]: !prev[productId] }));
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-lg text-gray-600">{subtitle}</p>
          </div>
          {showViewAll && (
            <button className="mt-4 md:mt-0 text-blue-600 hover:text-blue-700 font-semibold text-lg transition-colors duration-200">
              View All →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 text-lg py-12">Product not found</div>
          ) : (
            products.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} passHref className="block group">
                <div
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group h-full"
                >
                  {/* Product Image */}
                  <div className="relative overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={256}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.isNew && (
                        <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                          NEW
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                          SALE
                        </span>
                      )}
                    </div>
                    {/* Action Buttons - always visible */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                      <button
                        className={`w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors duration-200 ${liked[product.id] ? 'ring-2 ring-red-400' : ''}`}
                        onClick={e => { e.preventDefault(); handleLike(product.id); }}
                        aria-label="Like"
                      >
                        <Heart className={`h-4 w-4 ${liked[product.id] ? 'text-red-500 fill-current' : 'text-gray-600'}`} fill={liked[product.id] ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors duration-200"
                        onClick={e => { e.preventDefault(); handleAddToCart(product); }}
                        aria-label="Add to cart"
                      >
                        <ShoppingCart className="h-4 w-4 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                      {renderStars(product.rating)}
                      <span className="text-sm text-gray-600 ml-1">
                        ({product.rating})
                      </span>
                    </div>
                    {/* Price */}
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductSection; 