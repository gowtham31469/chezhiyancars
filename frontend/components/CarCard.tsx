import React, { useState } from 'react';
import type { Car } from '../types';

interface CarCardProps {
  car: Car;
  onViewDetails: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onViewDetails }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="relative">
        <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-48 object-cover" />
        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 bg-white bg-opacity-75 rounded-full p-2 hover:bg-opacity-100 transition-all"
          aria-label="Add to favorites"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${isFavorite ? 'text-red-500' : 'text-gray-500'}`} fill={isFavorite ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 016.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
          </svg>
        </button>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-dark">{car.make} {car.model}</h3>
        <p className="text-sm text-gray-500 mb-3">{car.year}</p>
        
        <p className="text-2xl font-bold text-primary mb-4">
          ₹{car.price.toLocaleString('en-IN')}
        </p>

        <div className="grid grid-cols-3 gap-2 text-center text-sm text-gray-600 mb-4 border-t border-b py-2">
          <div>
            <span className="font-semibold block">{car.mileage.toLocaleString('en-IN')}</span>
            <span className="text-xs">Kms</span>
          </div>
          <div>
            <span className="font-semibold block">{car.fuelType}</span>
            <span className="text-xs">Fuel</span>
          </div>
          <div>
            <span className="font-semibold block">{car.transmission}</span>
            <span className="text-xs">Type</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-4 flex items-center">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {car.location}
        </p>
        <div className="mt-auto">
          <button 
            onClick={() => onViewDetails(car)}
            className="w-full bg-accent text-white px-4 py-2 rounded-md font-semibold hover:bg-orange-600 transition-all duration-300"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;