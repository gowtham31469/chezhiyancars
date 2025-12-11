import React, { useState, useMemo } from 'react';
import { Car } from '../types';
import { cars } from '../constants';
import CarCard from './CarCard';

interface CarListingPageProps {
  onViewDetails: (car: Car) => void;
  onGoBack: () => void;
}

interface Filters {
  make: string;
  minPrice: number;
  maxPrice: number;
  fuelType: string;
  transmission: string;
  location: string;
  minYear: number;
  maxYear: number;
  minMileage: number;
  maxMileage: number;
}

const CarListingPage: React.FC<CarListingPageProps> = ({ onViewDetails, onGoBack }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'year-desc' | 'mileage-asc'>('price-asc');
  
  // Get unique values for filters
  const makes = useMemo(() => Array.from(new Set(cars.map(car => car.make))).sort(), []);
  const locations = useMemo(() => Array.from(new Set(cars.map(car => car.location))).sort(), []);
  const fuelTypes = useMemo(() => Array.from(new Set(cars.map(car => car.fuelType))).sort(), []);
  const transmissions = useMemo(() => Array.from(new Set(cars.map(car => car.transmission))).sort(), []);
  
  const minPrice = useMemo(() => Math.min(...cars.map(car => car.price)), []);
  const maxPrice = useMemo(() => Math.max(...cars.map(car => car.price)), []);
  const minYear = useMemo(() => Math.min(...cars.map(car => car.year)), []);
  const maxYear = useMemo(() => Math.max(...cars.map(car => car.year)), []);
  const minMileage = useMemo(() => Math.min(...cars.map(car => car.mileage)), []);
  const maxMileage = useMemo(() => Math.max(...cars.map(car => car.mileage)), []);

  const [filters, setFilters] = useState<Filters>({
    make: '',
    minPrice,
    maxPrice,
    fuelType: '',
    transmission: '',
    location: '',
    minYear,
    maxYear,
    minMileage,
    maxMileage,
  });

  // Filter and sort cars
  const filteredCars = useMemo(() => {
    let result = cars.filter(car => {
      if (filters.make && car.make !== filters.make) return false;
      if (car.price < filters.minPrice || car.price > filters.maxPrice) return false;
      if (filters.fuelType && car.fuelType !== filters.fuelType) return false;
      if (filters.transmission && car.transmission !== filters.transmission) return false;
      if (filters.location && car.location !== filters.location) return false;
      if (car.year < filters.minYear || car.year > filters.maxYear) return false;
      if (car.mileage < filters.minMileage || car.mileage > filters.maxMileage) return false;
      return true;
    });

    // Sort cars
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'year-desc':
          return b.year - a.year;
        case 'mileage-asc':
          return a.mileage - b.mileage;
        default:
          return 0;
      }
    });

    return result;
  }, [filters, sortBy]);

  const handleFilterChange = (key: keyof Filters, value: string | number) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      make: '',
      minPrice,
      maxPrice,
      fuelType: '',
      transmission: '',
      location: '',
      minYear,
      maxYear,
      minMileage,
      maxMileage,
    });
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.make) count++;
    if (filters.fuelType) count++;
    if (filters.transmission) count++;
    if (filters.location) count++;
    if (filters.minPrice !== minPrice || filters.maxPrice !== maxPrice) count++;
    if (filters.minYear !== minYear || filters.maxYear !== maxYear) count++;
    if (filters.minMileage !== minMileage || filters.maxMileage !== maxMileage) count++;
    return count;
  }, [filters, minPrice, maxPrice, minYear, maxYear, minMileage, maxMileage]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={onGoBack}
            className="text-primary hover:underline mb-4 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>
          <h1 className="text-3xl font-bold text-dark">Browse All Cars</h1>
          <p className="text-gray-600 mt-2">Find your perfect car from our collection</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-dark">Filters</h2>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-sm text-primary hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Make Filter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Make</label>
                  <select
                    value={filters.make}
                    onChange={(e) => handleFilterChange('make', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">All Makes</option>
                    {makes.map(make => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price Range: ₹{filters.minPrice.toLocaleString('en-IN')} - ₹{filters.maxPrice.toLocaleString('en-IN')}
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min={minPrice}
                      max={maxPrice}
                      step={50000}
                      value={filters.minPrice}
                      onChange={(e) => handleFilterChange('minPrice', Number.parseInt(e.target.value, 10))}
                      className="w-full accent-primary"
                    />
                    <input
                      type="range"
                      min={minPrice}
                      max={maxPrice}
                      step={50000}
                      value={filters.maxPrice}
                      onChange={(e) => handleFilterChange('maxPrice', Number.parseInt(e.target.value, 10))}
                      className="w-full accent-primary"
                    />
                  </div>
                </div>

                {/* Fuel Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Fuel Type</label>
                  <div className="space-y-2">
                    {fuelTypes.map(fuel => (
                      <label key={fuel} className="flex items-center">
                        <input
                          type="radio"
                          name="fuelType"
                          value={fuel}
                          checked={filters.fuelType === fuel}
                          onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                          className="mr-2 accent-primary"
                        />
                        <span className="text-sm text-gray-700">{fuel}</span>
                      </label>
                    ))}
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="fuelType"
                        value=""
                        checked={filters.fuelType === ''}
                        onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                        className="mr-2 accent-primary"
                      />
                      <span className="text-sm text-gray-700">All</span>
                    </label>
                  </div>
                </div>

                {/* Transmission */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Transmission</label>
                  <div className="space-y-2">
                    {transmissions.map(trans => (
                      <label key={trans} className="flex items-center">
                        <input
                          type="radio"
                          name="transmission"
                          value={trans}
                          checked={filters.transmission === trans}
                          onChange={(e) => handleFilterChange('transmission', e.target.value)}
                          className="mr-2 accent-primary"
                        />
                        <span className="text-sm text-gray-700">{trans}</span>
                      </label>
                    ))}
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="transmission"
                        value=""
                        checked={filters.transmission === ''}
                        onChange={(e) => handleFilterChange('transmission', e.target.value)}
                        className="mr-2 accent-primary"
                      />
                      <span className="text-sm text-gray-700">All</span>
                    </label>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <select
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">All Locations</option>
                    {locations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>

                {/* Year Range */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Year: {filters.minYear} - {filters.maxYear}
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min={minYear}
                      max={maxYear}
                      step={1}
                      value={filters.minYear}
                      onChange={(e) => handleFilterChange('minYear', Number.parseInt(e.target.value, 10))}
                      className="w-full accent-primary"
                    />
                    <input
                      type="range"
                      min={minYear}
                      max={maxYear}
                      step={1}
                      value={filters.maxYear}
                      onChange={(e) => handleFilterChange('maxYear', Number.parseInt(e.target.value, 10))}
                      className="w-full accent-primary"
                    />
                  </div>
                </div>

                {/* Mileage Range */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mileage: {filters.minMileage.toLocaleString('en-IN')} - {filters.maxMileage.toLocaleString('en-IN')} km
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min={minMileage}
                      max={maxMileage}
                      step={1000}
                      value={filters.minMileage}
                      onChange={(e) => handleFilterChange('minMileage', Number.parseInt(e.target.value, 10))}
                      className="w-full accent-primary"
                    />
                    <input
                      type="range"
                      min={minMileage}
                      max={maxMileage}
                      step={1000}
                      value={filters.maxMileage}
                      onChange={(e) => handleFilterChange('maxMileage', Number.parseInt(e.target.value, 10))}
                      className="w-full accent-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="bg-primary text-white text-xs rounded-full px-2 py-0.5">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
                <p className="text-gray-600">
                  <span className="font-semibold text-dark">{filteredCars.length}</span> cars found
                </p>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-700">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                >
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="year-desc">Year: Newest First</option>
                  <option value="mileage-asc">Mileage: Low to High</option>
                </select>
              </div>
            </div>

            {/* Car Grid */}
            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} onViewDetails={onViewDetails} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No cars found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters to see more results.</p>
                <button
                  onClick={resetFilters}
                  className="text-primary hover:underline font-semibold"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarListingPage;

