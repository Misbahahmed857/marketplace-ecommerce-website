'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { products as allProducts } from '@/data/products';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const { cartCount } = useCart();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navigationLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'On Sale', href: '/shop/on-sale' },
    { name: 'New Arrivals', href: '/shop/new-arrivals' },
    { name: 'Brands', href: '#dress-style' },
  ];

  // Filter products by search query (name or description)
  const filteredProducts = allProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Hide dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" passHref>
              <h1 className="text-2xl font-bold text-gray-900 cursor-pointer">SHOP.CO</h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigationLinks.map((link) => (
                <Link key={link.name} href={link.href} passHref>
                  <span className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer">
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Single Responsive Search Bar with Dropdown */}
          <div className="relative w-full max-w-xs mx-4" ref={dropdownRef}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setShowDropdown(e.target.value.length > 0);
              }}
              onFocus={() => setShowDropdown(searchQuery.length > 0)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            {/* Dropdown */}
            {showDropdown && (
              <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-80 overflow-y-auto">
                {filteredProducts.length === 0 ? (
                  <div className="p-4 text-gray-500 text-center">Product not found</div>
                ) : (
                  filteredProducts.map(product => (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      passHref
                      className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 transition-colors"
                      onClick={() => {
                        setShowDropdown(false);
                        setSearchQuery('');
                      }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={40}
                        height={40}
                        className="w-10 h-10 object-cover rounded"
                      />
                      <span className="text-gray-800 font-medium">{product.name}</span>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right side icons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/cart" passHref>
              <button className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200">
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </Link>
            <Link href="/account" passHref>
              <button className="p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200">
                <User className="h-6 w-6" />
              </button>
            </Link>
            <Link href="/signin" passHref>
              <span className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer">Sign In</span>
            </Link>
          </div>

          {/* Mobile menu button - only show on small screens */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200 md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
            {navigationLinks.map((link) => (
              <Link key={link.name} href={link.href} passHref>
                <span
                  className="text-gray-700 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors duration-200 cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </span>
              </Link>
            ))}
            <div className="flex items-center space-x-4 pt-4">
              <Link href="/cart" passHref>
                <button className="p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200">
                  <ShoppingCart className="h-6 w-6" />
                </button>
              </Link>
              <Link href="/account" passHref>
                <button className="p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200">
                  <User className="h-6 w-6" />
                </button>
              </Link>
              <Link href="/signin" passHref>
                <span className="text-gray-700 hover:text-gray-900 px-3 py-2 text-base font-medium transition-colors duration-200 cursor-pointer">Sign In</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar; 