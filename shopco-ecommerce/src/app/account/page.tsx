'use client';

import { useState } from 'react';

export default function AccountPage() {
  const [contactSuccess, setContactSuccess] = useState(false);
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  return (
    <div className="max-w-2xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Contact & Stay in Touch</h1>

      {/* Contact Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
        {contactSuccess ? (
          <div className="text-green-600 font-semibold mb-4">Thank you for reaching out! We will get back to you soon.</div>
        ) : (
          <form
            onSubmit={e => {
              e.preventDefault();
              setContactSuccess(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-gray-700 mb-1">Name</label>
              <input type="text" required className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input type="email" required className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Message</label>
              <textarea required rows={4} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button type="submit" className="w-full bg-black text-white py-2 rounded-md font-semibold hover:bg-gray-800 transition-colors">Send Message</button>
          </form>
        )}
      </div>

      {/* Email Subscription */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Subscribe for Updates</h2>
        {subscribeSuccess ? (
          <div className="text-green-600 font-semibold mb-4">Thank you for subscribing!</div>
        ) : (
          <form
            onSubmit={e => {
              e.preventDefault();
              setSubscribeSuccess(true);
            }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="bg-black text-white px-6 py-2 rounded-md font-semibold hover:bg-gray-800 transition-colors">Subscribe</button>
          </form>
        )}
      </div>
    </div>
  );
} 