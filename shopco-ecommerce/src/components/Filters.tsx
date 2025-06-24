'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FiltersProps {
  onFilterChange: (filters: Record<string, unknown>) => void;
}

const FilterSection = ({ title, children, defaultOpen = true }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-200 py-6">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center">
        <h3 className="font-semibold">{title}</h3>
        {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>
      {isOpen && <div className="mt-4">{children}</div>}
    </div>
  );
};

const Filters = ({ onFilterChange }: FiltersProps) => {
  const [filters, setFilters] = useState({
    category: [] as string[],
    priceRange: [0, 1000] as [number, number],
    colors: [] as string[],
    sizes: [] as string[],
    dressStyle: [] as string[],
  });

  const dressStyles = ["Casual", "Formal", "Party", "Gym"];
  const colorOptions = ["#00C12B", "#F50606", "#F5DD06", "#F57906", "#06CAF5", "#063AF5", "#7D06F5", "#F506A4", "#FFFFFF", "#000000"];
  const sizeOptions = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];

  const handleCheckboxChange = (field: keyof typeof filters, value: string) => {
    setFilters(prev => {
      const newValues = prev[field] as string[];
      if (newValues.includes(value)) {
        return { ...prev, [field]: newValues.filter(v => v !== value) };
      } else {
        return { ...prev, [field]: [...newValues, value] };
      }
    });
  };
  
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setFilters(prev => ({...prev, priceRange: [prev.priceRange[0], value]}));
  };

  useEffect(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  return (
    <div className="border border-gray-200 rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Filters</h2>
        <button className="text-sm text-gray-500 hover:underline">Clear All</button>
      </div>

      <FilterSection title="Category">
        <div className="space-y-2">
          {["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"].map(cat => (
             <label key={cat} className="flex items-center">
               <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" onChange={() => handleCheckboxChange('category', cat)} />
               <span className="ml-3 text-sm text-gray-600">{cat}</span>
             </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price">
        <div className="flex flex-col gap-2">
          <input type="range" min="0" max="1000" value={filters.priceRange[1]} onChange={handlePriceChange} className="w-full" />
          <div className="flex justify-between text-sm text-gray-600">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Colors">
        <div className="flex flex-wrap gap-3">
          {colorOptions.map(color => (
            <button key={color} style={{ backgroundColor: color }} className={`w-8 h-8 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-black ${filters.colors.includes(color) ? 'ring-2 ring-black' : ''}`} onClick={() => handleCheckboxChange('colors', color)} />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {sizeOptions.map(size => (
            <button key={size} className={`px-4 py-2 text-sm rounded-full ${filters.sizes.includes(size) ? 'bg-black text-white' : 'bg-gray-100 hover:bg-gray-200'}`} onClick={() => handleCheckboxChange('sizes', size)}>
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Dress Style">
        <div className="space-y-2">
          {dressStyles.map(style => (
             <label key={style} className="flex items-center">
               <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" onChange={() => handleCheckboxChange('dressStyle', style)} />
               <span className="ml-3 text-sm text-gray-600">{style}</span>
             </label>
          ))}
        </div>
      </FilterSection>

      <button className="w-full bg-black text-white py-3 rounded-full mt-6 font-semibold hover:bg-gray-800">
        Apply Filter
      </button>
    </div>
  );
};

export default Filters; 