import React, { useState, useEffect, useRef } from 'react';
import { Car } from '../types';
import { cars } from '../constants';
import CarCard from './CarCard';
import EmiCalculator from './EmiCalculator';

interface CarDetailPageProps {
  car: Car;
  onGoBack: () => void;
  onViewDetails: (car: Car) => void;
}

const CarDetailPage: React.FC<CarDetailPageProps> = ({ car, onGoBack, onViewDetails }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mainImage, setMainImage] = useState(car.imageGallery[0] || car.imageUrl);
  const [activeTab, setActiveTab] = useState('overview');
  const [isShortlisted, setIsShortlisted] = useState(false);

  const overviewRef = useRef<HTMLDivElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const financeRef = useRef<HTMLDivElement>(null);

  const similarCars = cars.filter(c => c.make === car.make && c.id !== car.id).slice(0, 4);

  // Calculate EMI (simplified)
  const emiAmount = Math.round((car.price * 0.8) / (5 * 12));

  const tabs = [
    { id: 'overview', label: 'OVERVIEW', ref: overviewRef },
    { id: 'report', label: 'REPORT', ref: reportRef },
    { id: 'features', label: 'FEATURE & SPECS', ref: featuresRef },
    { id: 'finance', label: 'FINANCE', ref: financeRef },
  ];

  // Scroll detection to update active tab
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for better detection

      for (let i = tabs.length - 1; i >= 0; i--) {
        const tab = tabs[i];
        if (tab.ref.current) {
          const elementTop = tab.ref.current.offsetTop;
          if (scrollPosition >= elementTop) {
            setActiveTab(tab.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Image slider functions
  const goToPreviousImage = () => {
    const newIndex = currentImageIndex === 0 ? car.imageGallery.length - 1 : currentImageIndex - 1;
    setCurrentImageIndex(newIndex);
    setMainImage(car.imageGallery[newIndex]);
  };

  const goToNextImage = () => {
    const newIndex = currentImageIndex === car.imageGallery.length - 1 ? 0 : currentImageIndex + 1;
    setCurrentImageIndex(newIndex);
    setMainImage(car.imageGallery[newIndex]);
  };

  const handleThumbnailClick = (img: string, index: number) => {
    setMainImage(img);
    setCurrentImageIndex(index);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-gray-600">
          <button onClick={onGoBack} className="text-primary hover:underline">HOME</button>
          <span className="mx-2">&gt;</span>
          <span>USED CARS IN {car.location.toUpperCase()}</span>
          <span className="mx-2">&gt;</span>
          <span>{car.make.toUpperCase()} CARS</span>
          <span className="mx-2">&gt;</span>
          <span className="text-gray-800">USED {car.year} {car.make.toUpperCase()} {car.model.toUpperCase()} CARS</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="bg-gray-100 rounded-xl overflow-hidden shadow-lg relative group">
              <img 
                src={mainImage} 
                alt={`${car.make} ${car.model}`} 
                className="w-full h-auto object-cover aspect-[4/3]" 
              />
              {car.imageGallery.length > 1 && (
                <>
                  <button 
                    onClick={goToPreviousImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    aria-label="Previous image"
                  >
                    <svg className="w-6 h-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={goToNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    aria-label="Next image"
                  >
                    <svg className="w-6 h-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {car.imageGallery.map((img, index) => (
                <button
                  key={img}
                  onClick={() => handleThumbnailClick(img, index)}
                  className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    currentImageIndex === index ? 'border-primary shadow-md' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} className="w-24 h-20 object-cover" />
                </button>
              ))}
            </div>

            {/* Sticky Tabs */}
            <div className="sticky top-20 bg-white z-40 border-b border-gray-200 -mx-4 px-4">
              <div className="flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => scrollToSection(tab.ref)}
                    className={`pb-4 px-1 font-semibold text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* All Content - Scrollable */}
            <div className="py-6 space-y-12">
              {/* Overview Section */}
              <div ref={overviewRef} className="scroll-mt-24">
                  {/* Car Overview */}
                  <div className="bg-gray-100 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-primary mb-6">Car Overview</h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">Make Year</span>
                        <span className="font-bold text-primary text-sm">{new Date(car.year, 8).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">Registration Year</span>
                        <span className="font-bold text-primary text-sm">{new Date(car.year, 9).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">Fuel Type</span>
                        <span className="font-bold text-primary text-sm">{car.fuelType}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">Km driven</span>
                        <span className="font-bold text-primary text-sm">{car.mileage.toLocaleString('en-IN')}K km</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">Transmission</span>
                        <div className="flex items-center gap-1">
                          <span className="font-bold text-primary text-sm">{car.transmission} (Regular)</span>
                          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">No. of Owner</span>
                        <span className="font-bold text-primary text-sm">{car.owner}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">Insurance Validity</span>
                        <span className="font-bold text-primary text-sm">{car.insurance.split('until ')[1] || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">Insurance Type</span>
                        <span className="font-bold text-primary text-sm">{car.insurance.includes('Comprehensive') ? 'Comprehensive' : 'Third Party'}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">RTO</span>
                        <span className="font-bold text-primary text-sm">{car.registration.split('-')[0]}{car.registration.split('-')[1]}</span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 text-sm">Car Location</span>
                        <span className="font-bold text-primary text-sm">{car.location}</span>
                      </div>
                    </div>
                  </div>
              </div>

              {/* Report Section */}
              <div ref={reportRef} className="scroll-mt-24">
                  {/* Quality Report */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-primary mb-4">Quality Report</h3>
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">1574 parts evaluated by 5 automotive experts</p>
                      <div className="flex gap-4 text-sm text-gray-700">
                        <span className="flex items-center">
                          <svg className="w-5 h-5 text-green-600 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Meter not tampered
                        </span>
                        <span className="flex items-center">
                          <svg className="w-5 h-5 text-green-600 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Non-flooded
                        </span>
                        <span className="flex items-center">
                          <svg className="w-5 h-5 text-green-600 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Core structure intact
                        </span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold text-dark">Core systems</p>
                          <p className="text-sm text-gray-600">Engine, transmission & chassis</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-600">9.8</p>
                          <p className="text-sm text-gray-600">Excellent</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold text-dark">Interiors & AC</p>
                          <p className="text-sm text-gray-600">Seats, AC, audio & other features</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-600">9.4</p>
                          <p className="text-sm text-gray-600">Excellent</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold text-dark">Wear & tear parts</p>
                          <p className="text-sm text-gray-600">Tyres, clutch, brakes & more</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-yellow-600">8.7</p>
                          <p className="text-sm text-gray-600">Good</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold text-dark">Supporting systems</p>
                          <p className="text-sm text-gray-600">Fuel supply, ignition & other systems</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-600">9.7</p>
                          <p className="text-sm text-gray-600">Excellent</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold text-dark">Exteriors & lights</p>
                          <p className="text-sm text-gray-600">Panels, glasses, lights & fixtures</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-yellow-600">8.7</p>
                          <p className="text-sm text-gray-600">Good</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-800">
                        <strong>Service Information:</strong> Next service due after 12 months or 15,000 km (whichever comes first post delivery)
                      </p>
                    </div>
                    <button className="mt-6 w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors">
                      View full report
                    </button>
                  </div>

                  {/* Benefits & Add-ons */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded mr-3">Assured</span>
                      <h3 className="text-lg font-bold text-dark">Benefits & add-ons</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[
                        { icon: '🛡️', text: '1 year warranty' },
                        { icon: '✓', text: '200-points inspected' },
                        { icon: '5', text: '5-day money back' },
                        { icon: '↻', text: 'Buyback guarantee' },
                        { icon: '₹', text: 'Fixed price assurance' },
                        { icon: '🚗', text: 'Roadside assistance' },
                      ].map((benefit) => (
                        <div key={benefit.text} className="flex items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-2xl mr-3">{benefit.icon}</span>
                          <span className="text-sm font-medium text-dark">{benefit.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
              </div>

              {/* Features Section */}
              <div ref={featuresRef} className="scroll-mt-24">
                  {/* Car Specifications */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-primary mb-4">Car Specifications</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <svg className="w-8 h-8 text-primary mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                        <p className="text-xs text-gray-600 mb-1">Mileage (ARAI)</p>
                        <p className="font-bold text-dark">{car.fuelEconomy}</p>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <svg className="w-8 h-8 text-primary mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                        <p className="text-xs text-gray-600 mb-1">Ground clearance</p>
                        <p className="font-bold text-dark">165 mm</p>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <svg className="w-8 h-8 text-primary mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <p className="text-xs text-gray-600 mb-1">Boot space</p>
                        <p className="font-bold text-dark">345 litres</p>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <svg className="w-8 h-8 text-primary mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <p className="text-xs text-gray-600 mb-1">Displacement</p>
                        <p className="font-bold text-dark">{car.engine}</p>
                      </div>
                    </div>
                    <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors">
                      VIEW ALL SPECIFICATIONS
                    </button>
                  </div>

                  {/* Top Features */}
                  <div className="bg-white border border-gray-200 rounded-lg p-8">
                    <h3 className="text-2xl font-bold text-dark mb-8">Top Features of this car</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {/* COMFORT & CONVENIENCE */}
                      <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center mb-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                            <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                          </div>
                          <h4 className="font-bold text-dark text-sm uppercase tracking-wide">COMFORT & CONVENIENCE</h4>
                        </div>
                        <div className="space-y-3">
                          {car.features.slice(0, 3).map((feature) => (
                            <div key={feature} className="flex items-center group">
                              <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 group-hover:bg-green-200 transition-colors">
                                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                              <span className="text-gray-800 font-medium text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* SAFETY */}
                      <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center mb-4">
                          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                            <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                          <h4 className="font-bold text-dark text-sm uppercase tracking-wide">SAFETY</h4>
                        </div>
                        <div className="space-y-3">
                          {car.features.slice(3, 5).map((feature) => (
                            <div key={feature} className="flex items-center group">
                              <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 group-hover:bg-green-200 transition-colors">
                                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                              <span className="text-gray-800 font-medium text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* ENTERTAINMENT & COMMUNICATION */}
                      <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center mb-4">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                            <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                            </svg>
                          </div>
                          <h4 className="font-bold text-dark text-sm uppercase tracking-wide">ENTERTAINMENT & COMMUNICATION</h4>
                        </div>
                        <div className="space-y-3">
                          {car.features.slice(5).length > 0 ? (
                            car.features.slice(5).map((feature) => (
                              <div key={feature} className="flex items-center group">
                                <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 group-hover:bg-green-200 transition-colors">
                                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </div>
                                <span className="text-gray-800 font-medium text-sm">{feature}</span>
                              </div>
                            ))
                          ) : (
                            <p className="text-sm text-gray-500 italic">No features listed</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
              </div>

              {/* Finance Section */}
              <div ref={financeRef} className="scroll-mt-24">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <EmiCalculator carPrice={car.price} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Sidebar */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6 shadow-lg">
              {/* Car Title */}
              <div>
                <h1 className="text-2xl font-bold text-dark mb-2">{car.year} {car.make} {car.model}</h1>
                <p className="text-gray-600 mb-4">{car.mileage.toLocaleString('en-IN')} km · {car.fuelType} · {car.transmission}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    Home Test Drive: Available
                  </div>
                  <button
                    onClick={() => setIsShortlisted(!isShortlisted)}
                    className="flex flex-col items-center text-sm"
                  >
                    <svg className={`w-6 h-6 ${isShortlisted ? 'text-red-500 fill-current' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span className="text-xs text-gray-600 mt-1">72 people shortlisted</span>
                  </button>
                </div>

                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {car.location}
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                <div className="flex items-center mb-4">
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded mr-2">Assured</span>
                  <span className="text-sm text-gray-600">High quality, less driven</span>
                  <svg className="w-4 h-4 text-gray-400 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>

              {/* Price */}
              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-600 mb-1">Fixed on road price</p>
                <div className="flex items-baseline mb-2">
                  <p className="text-3xl font-bold text-dark">₹{(car.price / 100000).toFixed(2)} Lakh</p>
                  <svg className="w-4 h-4 text-gray-400 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs text-gray-600 mb-4">Includes RC transfer, insurance & more</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600">or</p>
                    <p className="text-lg font-bold text-dark">₹{emiAmount.toLocaleString('en-IN')}/m</p>
                    <p className="text-xs text-gray-600">Starting EMI</p>
                  </div>
                  <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800 transition-colors">
                    Calculate your EMI
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 border-t border-gray-200 pt-4">
                <button className="w-full bg-primary text-white py-4 rounded-lg text-lg font-semibold hover:bg-blue-800 transition-colors shadow-md">
                  BOOK NOW
                </button>
                <p className="text-xs text-center text-gray-600">100% refundable</p>
                <button className="w-full bg-red-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors shadow-md">
                  FREE TEST DRIVE
                </button>
              </div>

              {/* Share */}
              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-600 mb-3">Share with a friend:</p>
                <div className="flex gap-3">
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg className="w-5 h-5 text-gray-800" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Cars Section */}
        {similarCars.length > 0 && (
          <div className="mt-16 border-t pt-12">
            <h2 className="text-2xl font-bold text-dark mb-8 text-center">Similar Cars</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {similarCars.map((similarCar) => (
                <CarCard key={similarCar.id} car={similarCar} onViewDetails={onViewDetails} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarDetailPage;
