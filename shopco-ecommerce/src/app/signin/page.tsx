'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function SigninPage() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const form = e.currentTarget;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;
    if (!email || !password) {
      setError('Both fields are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setSuccess(true);
  }

  return (
    <div className="max-w-md mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Sign In</h1>
      <div className="bg-white rounded-lg shadow-md p-6">
        {success ? (
          <div className="text-green-600 font-semibold text-center">Signed in successfully!</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input name="email" type="email" required className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Password</label>
              <input name="password" type="password" required minLength={6} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            {error && <div className="text-red-600 text-sm text-center">{error}</div>}
            <button type="submit" className="w-full bg-black text-white py-2 rounded-md font-semibold hover:bg-gray-800 transition-colors">Sign In</button>
            <div className="text-center text-sm mt-4">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-blue-600 hover:underline">Sign up</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
} 