'use client';

import { useState, useEffect } from 'react';
import { products, testimonials } from '@/data/products';
import { Star, Minus, Plus, CheckCircle2, Heart, ShoppingCart, ChevronDown, ThumbsUp, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import RecommendedProducts from '@/components/RecommendedProducts';

// Helper to find a product. In a real app, this would be an API call.
const getProductById = (id: number) => products.find(p => p.id === id);

const ProductDetailPage = ({ params }: { params: { id: string } }) => {
  const product = getProductById(parseInt(params.id));
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState('Khaki');
  const [selectedSize, setSelectedSize] = useState('Large');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Rating & Reviews');

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
    }
  }, [product]);

  if (!product) {
    return <div className="text-center py-20">Product not found.</div>;
  }

  const images = [
    product.image,
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop"
  ];

  const colors = [
    { name: 'Khaki', hex: '#C3B091' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Teal', hex: '#008080' },
  ];

  const sizes = ['Small', 'Medium', 'Large', 'X-Large'];

  const handleQuantityChange = (amount: number) => {
    setQuantity(prev => Math.max(1, prev + amount));
  };
  
  const renderStars = (rating: number) => (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${quantity} x ${product.name} added to cart!`);
  };

  return (
    <div className="bg-white">
      {/* Top Banner */}
      <div className="bg-gray-900 text-white text-center py-2 text-sm">
        Sign up and get 20% off to your first order. <a href="/signup" className="underline">Sign Up Now</a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <div className="text-sm text-gray-500 mb-6">
          Home &gt; Shop &gt; Men &gt; T-Shirts
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="flex flex-col-reverse lg:flex-row gap-4">
            <div className="flex lg:flex-col gap-4">
              {images.map((img, idx) => (
                <div key={idx} className={`cursor-pointer rounded-lg overflow-hidden border-2 ${selectedImage === img ? 'border-black' : 'border-transparent'}`} onClick={() => setSelectedImage(img)}>
                  <Image src={img} alt={`${product.name} thumbnail ${idx + 1}`} width={100} height={120} className="object-cover" />
                </div>
              ))}
            </div>
            <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
              <Image src={selectedImage || product.image} alt={product.name} width={600} height={750} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl lg:text-4xl font-bold mb-3">{product.name.toUpperCase()}</h1>
            <div className="flex items-center mb-4">
              {renderStars(product.rating)}
              <span className="ml-2 text-gray-600">{product.rating}/5</span>
            </div>
            <div className="flex items-center mb-4">
              <span className="text-3xl font-bold mr-3">${product.price}</span>
              {product.originalPrice && <span className="text-2xl text-gray-400 line-through mr-3">${product.originalPrice}</span>}
              <span className="bg-red-100 text-red-600 text-sm font-semibold px-3 py-1 rounded-full">-40%</span>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.
            </p>

            {/* Color Selector */}
            <div className="mb-6">
              <h3 className="text-gray-700 font-semibold mb-3">Select Colors</h3>
              <div className="flex space-x-3">
                {colors.map(color => (
                  <button key={color.name} onClick={() => setSelectedColor(color.name)} className={`w-8 h-8 rounded-full border-2 ${selectedColor === color.name ? 'border-black ring-2 ring-offset-1 ring-black' : 'border-gray-300'}`} style={{ backgroundColor: color.hex }} />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <h3 className="text-gray-700 font-semibold mb-3">Choose Size</h3>
              <div className="flex flex-wrap gap-3">
                {sizes.map(size => (
                  <button key={size} onClick={() => setSelectedSize(size)} className={`px-6 py-2 rounded-full border text-sm font-semibold ${selectedSize === size ? 'bg-black text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-gray-100 rounded-full">
                <button onClick={() => handleQuantityChange(-1)} className="p-3 text-gray-700 hover:bg-gray-200 rounded-l-full"><Minus className="w-4 h-4" /></button>
                <span className="px-4 font-semibold">{quantity}</span>
                <button onClick={() => handleQuantityChange(1)} className="p-3 text-gray-700 hover:bg-gray-200 rounded-r-full"><Plus className="w-4 h-4" /></button>
              </div>
              <button onClick={handleAddToCart} className="flex-1 bg-black text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-800 transition-colors duration-300">
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Details, Reviews, FAQs Section */}
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button onClick={() => setActiveTab('Product Details')} className={`py-4 px-1 border-b-2 font-semibold ${activeTab === 'Product Details' ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Product Details</button>
              <button onClick={() => setActiveTab('Rating & Reviews')} className={`py-4 px-1 border-b-2 font-semibold ${activeTab === 'Rating & Reviews' ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>Rating & Reviews</button>
              <button onClick={() => setActiveTab('FAQs')} className={`py-4 px-1 border-b-2 font-semibold ${activeTab === 'FAQs' ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>FAQs</button>
            </nav>
          </div>

          <div className="py-8">
            {activeTab === 'Rating & Reviews' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">All Reviews <span className="text-gray-500 font-normal">({testimonials.length})</span></h2>
                  <div className="flex items-center gap-4">
                    <button className="p-2 bg-gray-100 rounded-full"><Heart className="w-5 h-5" /></button>
                    <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full font-semibold">
                      Latest <ChevronDown className="w-4 h-4" />
                    </button>
                    <button className="bg-black text-white px-6 py-2 rounded-full font-semibold">Write a Review</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {testimonials.map(testimonial => (
                    <div key={testimonial.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-2">
                        {renderStars(testimonial.rating)}
                        <button className="text-gray-500">...</button>
                      </div>
                      <div className="flex items-center mb-2">
                        <h4 className="font-bold mr-2">{testimonial.name}</h4>
                        <CheckCircle2 className="w-4 h-4 text-green-500 fill-current" />
                      </div>
                      <p className="text-gray-600 mb-4">&quot;{testimonial.review}&quot;</p>
                      <div className="text-sm text-gray-500">Posted on August 14, 2023</div>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-8">
                  <button className="border border-gray-300 rounded-full px-8 py-3 font-semibold hover:bg-gray-100 transition">
                    Load More Reviews
                  </button>
                </div>
              </div>
            )}
            {activeTab === 'Product Details' && <p>Detailed product information goes here...</p>}
            {activeTab === 'FAQs' && <p>Frequently asked questions go here...</p>}
          </div>
        </div>
      </div>
      
      <RecommendedProducts />
    </div>
  );
};

export default ProductDetailPage; 