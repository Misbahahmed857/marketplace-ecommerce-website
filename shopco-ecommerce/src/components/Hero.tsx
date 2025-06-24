'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="bg-[#f2eded] overflow-hidden pt-2 pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-center relative">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left z-10 w-full"
          >
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 uppercase leading-tight md:leading-none mb-4 tracking-tight text-center lg:text-left">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 drop-shadow-lg animate-fade-in-up delay-100">
                Find
              </span>
              <span className="block text-black dark:text-white animate-fade-in-up delay-200">
                clothes
              </span>
              <span className="block text-black dark:text-white animate-fade-in-up delay-300">
                that <span className="text-pink-600 font-extrabold">matches</span>
              </span>
              <span className="block text-black dark:text-white animate-fade-in-up delay-400">
                your style
              </span>
            </h1>
            <p className="mt-2 sm:mt-4 text-base sm:text-lg md:text-xl text-gray-600 max-w-lg font-medium">
              Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
            </p>
            <Link href="/shop" passHref>
              <button className="mt-6 sm:mt-8 bg-black hover:bg-gray-800 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-colors duration-300 flex items-center gap-2 group">
                Shop Now
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="relative h-[32rem] sm:h-[38rem] md:h-[44rem] lg:h-[52rem] w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto lg:mx-0 bg-white flex items-center justify-center rounded-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Overlay to blend with background */}
            <div className="absolute inset-0 z-0 bg-[#f8f8f8] opacity-70 rounded-2xl" />
            <Image
              src="/image/pro.jpg"
              alt="Fashion Models"
              className="z-10 object-cover object-center w-full h-full rounded-2xl"
              quality={100}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

