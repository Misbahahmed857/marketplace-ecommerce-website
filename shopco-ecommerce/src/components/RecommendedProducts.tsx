import { products } from '@/data/products';
import ProductCard from './ProductCard';

const RecommendedProducts = () => {
  // Simple logic to get some products. In a real app, this would be more sophisticated.
  const recommended = products.slice(0, 4);

  return (
    <div className="py-16">
      <h2 className="text-center text-3xl font-bold mb-12">YOU MIGHT ALSO LIKE</h2>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {recommended.map(product => (
            <ProductCard key={product.id} product={product} viewMode="grid" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendedProducts; 