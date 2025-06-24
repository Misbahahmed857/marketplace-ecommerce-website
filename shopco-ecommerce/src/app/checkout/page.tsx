'use client';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';

const paymentMethods = [
  { label: 'Credit/Debit Card', value: 'card' },
  { label: 'PayPal', value: 'paypal' },
  { label: 'Cash on Delivery', value: 'cod' },
];

export default function CheckoutPage() {
  const { cartItems, subtotal } = useCart();
  const [shipping, setShipping] = useState({
    name: '', address: '', city: '', country: '', phone: ''
  });
  const [payment, setPayment] = useState('card');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const deliveryFee = 15;
  const total = subtotal + deliveryFee;

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!shipping.name || !shipping.address || !shipping.city || !shipping.country || !shipping.phone) {
      setError('Please fill in all shipping fields.');
      return;
    }
    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    setSuccess(true);
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>
      {success ? (
        <div className="bg-green-100 border border-green-300 text-green-700 p-8 rounded-lg text-center text-xl font-semibold">
          Thank you for your order! Your payment was successful.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Shipping Info */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
            <div className="space-y-4">
              <input name="name" value={shipping.name} onChange={handleInput} required placeholder="Full Name" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input name="address" value={shipping.address} onChange={handleInput} required placeholder="Address" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input name="city" value={shipping.city} onChange={handleInput} required placeholder="City" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input name="country" value={shipping.country} onChange={handleInput} required placeholder="Country" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input name="phone" value={shipping.phone} onChange={handleInput} required placeholder="Phone Number" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <h2 className="text-xl font-semibold mt-8 mb-4">Payment Method</h2>
            <div className="space-y-3">
              {paymentMethods.map(method => (
                <label key={method.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value={method.value}
                    checked={payment === method.value}
                    onChange={() => setPayment(method.value)}
                    className="accent-blue-600"
                  />
                  <span>{method.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              {cartItems.length === 0 ? (
                <div className="text-gray-500 text-center">Your cart is empty.</div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-4 border-b pb-4 last:border-b-0">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                        <Image src={item.image} alt={item.name} width={64} height={64} className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">{item.name}</div>
                        <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            {error && <div className="text-red-600 text-sm text-center mb-4">{error}</div>}
            <button type="submit" className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors mt-4">Place Order</button>
          </div>
        </form>
      )}
    </div>
  );
} 