import { brands } from '@/data/products';

const Brands = () => {
  return (
    <section className="pt-0 pb-8">
      <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-32 bg-black rounded-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-red-500 pt-10 mb-4">
            Trusted by Top Brands
          </h2>
          <p className="text-lg text-white max-w-2xl mx-auto">
            Shop from the world&apos;s most prestigious fashion brands and designers
          </p>
        </div>
        
        <div className="flex flex-wrap justify-around items-center gap-8 pb-10">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center"
            >
              <div className="text-2xl lg:text-3xl font-bold text-white tracking-wider">
                {brand.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
        
        {/* Alternative: If you want to use actual brand logos */}
        
        {/* <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-60">
          <img src="/brands/versace.svg" alt="Versace" className="h-12 lg:h-16" />
          <img src="/brands/zara.svg" alt="Zara" className="h-12 lg:h-16" />
          <img src="/brands/gucci.svg" alt="Gucci" className="h-12 lg:h-16" />
          <img src="/brands/prada.svg" alt="Prada" className="h-12 lg:h-16" />
          <img src="/brands/calvin-klein.svg" alt="Calvin Klein" className="h-12 lg:h-16" />
        </div> */}
       
      </div>
      <div className="text-center mt-8">
        <a href="#dress-style" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">Browse by Dress Style</a>
      </div>
    </section>
  );
};

export default Brands; 