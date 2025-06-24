'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import { Minus, Plus, Trash2, Tag } from 'lucide-react';
import Link from 'next/link';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, subtotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  const handleApplyPromoCode = () => {
    // Basic promo code logic
    if (promoCode.toUpperCase() === 'SAVE20') {
      setDiscount(subtotal * 0.2);
    } else {
      alert('Invalid promo code');
    }
  };

  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-sm text-gray-500 mb-4">
          Home &gt; Cart
        </div>
        <h1 className="text-3xl font-bold mb-8">YOUR CART</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
                <Link href="/shop" passHref>
                  <span className="bg-black text-white px-6 py-3 rounded-full font-semibold cursor-pointer">
                    Continue Shopping
                  </span>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                        <Image src={item.image} alt={item.name} width={96} height={96} className="object-cover" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-gray-500">Size: Large</p>
                        <p className="text-sm text-gray-500">Color: White</p>
                        <p className="font-bold mt-2">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center bg-gray-100 rounded-full">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2"><Minus className="w-4 h-4" /></button>
                        <span className="px-4">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2"><Plus className="w-4 h-4" /></button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-white p-6 rounded-lg shadow-sm h-fit">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount (-20%)</span>
                <span className="text-red-500">-${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 my-4"></div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-6 flex">
              <input 
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Add promo code"
                className="flex-grow bg-gray-100 rounded-l-full px-4 py-2 focus:outline-none"
              />
              <button onClick={handleApplyPromoCode} className="bg-black text-white px-6 py-2 rounded-r-full font-semibold">
                Apply
              </button>
            </div>
            <Link href="/checkout" passHref>
              <span className="w-full block text-center bg-black text-white py-3 rounded-full mt-6 font-semibold hover:bg-gray-800 cursor-pointer">Go to Checkout →</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage; 