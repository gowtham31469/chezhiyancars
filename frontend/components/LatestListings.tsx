import React from 'react';
import { cars } from '../constants';
import CarCard from './CarCard';
import { Car } from '../types';

interface LatestListingsProps {
  onViewDetails: (car: Car) => void;
}

const LatestListings: React.FC<LatestListingsProps> = ({ onViewDetails }) => {
  // Simple logic to get the last 4 added cars
  const latestCars = cars.slice(-4).reverse();

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">Latest Listings</h2>
          <p className="text-lg text-gray-600 mt-2">Fresh on the lot! These are the newest additions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {latestCars.map((car) => (
            <CarCard key={car.id} car={car} onViewDetails={onViewDetails} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestListings;