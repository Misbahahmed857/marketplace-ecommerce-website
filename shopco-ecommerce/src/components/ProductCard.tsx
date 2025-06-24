import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
}

const ProductCard = ({ product, viewMode }: ProductCardProps) => {
  const renderStars = (rating: number) => (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
        />
      ))}
      <span className="ml-1 text-sm text-gray-600">({product.rating})</span>
    </div>
  );

  return (
    <Link href={`/products/${product.id}`} passHref>
      <div className={`bg-gray-50 rounded-lg overflow-hidden group transition-shadow duration-300 hover:shadow-lg ${viewMode === 'list' ? 'flex gap-4' : ''}`}>
        <div className={`relative ${viewMode === 'list' ? 'w-1/3' : 'w-full h-64'}`}>
          <Image src={product.image} alt={product.name} layout="fill" objectFit="cover" className="group-hover:scale-105 transition-transform duration-300" />
           {product.originalPrice && (
            <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              - {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </span>
          )}
        </div>
        <div className={`p-4 ${viewMode === 'list' ? 'w-2/3' : ''}`}>
          <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>
          <div className="my-2">
            {renderStars(product.rating)}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">${product.price}</span>
            {product.originalPrice && <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard; 