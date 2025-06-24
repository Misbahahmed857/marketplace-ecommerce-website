'use client';
import { products } from '@/data/products';
import Link from 'next/link';
import Image from 'next/image';

export default function OnSalePage() {
  const saleProducts = products.filter(p => p.originalPrice);
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">On Sale</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {saleProducts.map(product => (
          <Link key={product.id} href={`/products/${product.id}`} className="block group">
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              <Image src={product.image} alt={product.name} width={400} height={224} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="p-4">
                <h2 className="font-semibold text-gray-900 mb-2 line-clamp-1">{product.name}</h2>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-bold text-gray-900">${product.price}</span>
                  <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                  <span className="bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-full">-{Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)}%</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {saleProducts.length === 0 && <div className="text-center text-gray-500 mt-12">No products on sale right now.</div>}
    </div>
  );
} 