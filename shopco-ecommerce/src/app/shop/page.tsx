'use client';

import { useState, useCallback } from 'react';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Filters from '@/components/Filters';
import { LayoutGrid, List } from 'lucide-react';

const ShopPage = () => {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortOption, setSortOption] = useState('most-popular');
  const [viewMode, setViewMode] = useState('grid');

  const handleFilterChange = useCallback((filters: Record<string, unknown>) => {
    // In a real app, this would be a more complex filtering logic
    let tempProducts = [...products];

    if (filters.category.length > 0) {
      tempProducts = tempProducts.filter(p => filters.category.includes(p.category));
    }
    
    tempProducts = tempProducts.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    setFilteredProducts(tempProducts);
  }, []);
  
  // Sorting logic can be expanded here
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-low-to-high') {
      return a.price - b.price;
    }
    if (sortOption === 'price-high-to-low') {
      return b.price - a.price;
    }
    // "most-popular" would need a popularity score in a real app
    return b.rating - a.rating;
  });

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <div className="text-sm text-gray-500 mb-6">
          Home &gt; Casual
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-1/4">
            <Filters onFilterChange={handleFilterChange} />
          </aside>

          {/* Main Content */}
          <main className="w-full lg:w-3/4">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
              <h1 className="text-3xl font-bold mb-4 sm:mb-0">Casual</h1>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">Showing 1-10 of {sortedProducts.length} Products</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">Sort by:</span>
                  <select 
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none"
                  >
                    <option value="most-popular">Most Popular</option>
                    <option value="price-low-to-high">Price: Low to High</option>
                    <option value="price-high-to-low">Price: High to Low</option>
                    <option value="rating">Highest Rating</option>
                  </select>
                </div>
                <div className="hidden md:flex items-center gap-2">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-gray-200' : ''}`}><LayoutGrid className="w-5 h-5" /></button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-gray-200' : ''}`}><List className="w-5 h-5" /></button>
                </div>
              </div>
            </div>

            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1'}`}>
              {sortedProducts.map(product => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ShopPage; 