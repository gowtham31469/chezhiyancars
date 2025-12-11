import React from 'react';
import { cars } from '../constants';
import CarCard from './CarCard';
import { Car } from '../types';

interface FeaturedCarsProps {
  onViewDetails: (car: Car) => void;
}

const FeaturedCars: React.FC<FeaturedCarsProps> = ({ onViewDetails }) => {
  const featuredCars = cars.filter(car => car.featured);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">Featured Listings</h2>
          <p className="text-lg text-gray-600 mt-2">Check out our hand-picked selection of top-quality cars.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} onViewDetails={onViewDetails} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button 
            onClick={() => {
              globalThis.history.pushState({}, '', '/cars');
              globalThis.dispatchEvent(new Event('pushstate'));
            }}
            className="bg-primary text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-800 transition-all duration-300"
          >
            View All Cars
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;