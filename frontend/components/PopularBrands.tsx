
import React from 'react';
import { popularBrands } from '../constants';

const PopularBrands: React.FC = () => {
  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">Popular Brands</h2>
          <p className="text-lg text-gray-600 mt-2">We deal in a wide variety of trusted car brands.</p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {popularBrands.map((brand) => (
            <div key={brand} className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <span className="text-gray-700 font-semibold">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularBrands;
