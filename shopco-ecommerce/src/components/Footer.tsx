import { Facebook, Twitter, Instagram } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = ['About', 'Features', 'Works', 'Career'];
  const helpLinks = ['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'];
  const faqLinks = ['Account', 'Manage Deliveries', 'Orders', 'Payments'];
  const paymentMethods = [
    { name: 'Visa', logo: '/icons/Visa_2021.svg.png' },
    { name: 'MasterCard', logo: '/icons/Mastercard.png' },
    { name: 'PayPal', logo: '/icons/Paypal.png' },
    { name: 'Apple Pay', logo: '/icons/ Pay.png' },
    { name: 'Google Pay', logo: '/icons/G Pay.png' }
  ];

  return (
    <footer className="bg-gray-100 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Newsletter Section */}
        <div className="bg-black text-white rounded-2xl p-8 md:p-12 mb-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center lg:text-left leading-tight max-w-lg">
              STAY UPTO DATE ABOUT OUR LATEST OFFERS
            </h2>
            <form className="w-full max-w-md">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full bg-white text-black px-6 py-4 rounded-full border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors duration-200"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">SHOP.CO</h3>
            <p className="max-w-xs text-gray-600 mb-6">
              We have clothes that suit your style and which you&apos;re proud to wear. From women to men.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-200">
                <Twitter className="h-5 w-5 text-gray-700" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-200">
                <Facebook className="h-5 w-5 text-gray-700" />
              </a>
              <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-200">
                <Instagram className="h-5 w-5 text-gray-700" />
              </a>
            </div>
          </div>

          {/* Link Sections */}
          <div>
            <h4 className="font-bold uppercase mb-4">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map(link => <li key={link}><a href="#" className="hover:underline">{link}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-4">Help</h4>
            <ul className="space-y-2">
              {helpLinks.map(link => <li key={link}><a href="#" className="hover:underline">{link}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase mb-4">FAQ</h4>
            <ul className="space-y-2">
              {faqLinks.map(link => <li key={link}><a href="#" className="hover:underline">{link}</a></li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p className="mb-4 md:mb-0">
            Shop.co © {currentYear}, All Rights Reserved
          </p>
          <div className="flex items-center space-x-4">
            {paymentMethods.map(method => (
              <div key={method.name} className="bg-white px-2 py-1 rounded-md shadow-sm flex items-center">
                <Image src={method.logo} alt={method.name} height={24} width={40} className="h-6 w-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 