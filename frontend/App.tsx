import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCars from './components/FeaturedCars';
import SearchByCategory from './components/SearchByCategory';
import WhyChooseUs from './components/WhyChooseUs';
import PopularBrands from './components/PopularBrands';
import LatestListings from './components/LatestListings';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import CarDetailPage from './components/CarDetailPage';
import CarListingPage from './components/CarListingPage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { Car } from './types';

const App: React.FC = () => {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [currentPath, setCurrentPath] = useState(globalThis.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(globalThis.location.pathname);
    };

    // Listen for popstate events (back/forward buttons)
    globalThis.addEventListener('popstate', handleLocationChange);
    
    // Listen for custom navigation events
    globalThis.addEventListener('pushstate', handleLocationChange);
    globalThis.addEventListener('replacestate', handleLocationChange);

    return () => {
      globalThis.removeEventListener('popstate', handleLocationChange);
      globalThis.removeEventListener('pushstate', handleLocationChange);
      globalThis.removeEventListener('replacestate', handleLocationChange);
    };
  }, []);

  const handleViewDetails = (car: Car) => {
    setSelectedCar(car);
    globalThis.scrollTo(0, 0);
  };

  const handleGoBack = () => {
    setSelectedCar(null);
    // If we came from /cars, go back to /cars, otherwise go to home
    if (currentPath === '/cars' || currentPath === '/cars/') {
      globalThis.history.pushState({}, '', '/cars');
      setCurrentPath('/cars');
    } else {
      globalThis.history.pushState({}, '', '/');
      setCurrentPath('/');
    }
  };

  // Handle admin routes
  if (currentPath === '/admin') {
    return (
      <div className="bg-secondary text-dark font-sans">
        <AdminLogin />
      </div>
    );
  }

  if (currentPath === '/admin/dashboard') {
    return (
      <div className="bg-secondary text-dark font-sans">
        <AdminDashboard />
      </div>
    );
  }

  // Handle cars listing route
  if (currentPath === '/cars' || currentPath === '/cars/') {
    return (
      <div className="bg-secondary text-dark font-sans">
        <Header />
        <main>
          <CarListingPage 
            onViewDetails={handleViewDetails} 
            onGoBack={() => {
              globalThis.history.pushState({}, '', '/');
              setCurrentPath('/');
            }}
          />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-secondary text-dark font-sans">
      <Header />
      <main>
        {selectedCar ? (
          <CarDetailPage car={selectedCar} onGoBack={handleGoBack} onViewDetails={handleViewDetails} />
        ) : (
          <>
            <Hero />
            <FeaturedCars onViewDetails={handleViewDetails} />
            <SearchByCategory />
            <WhyChooseUs />
            <PopularBrands />
            <LatestListings onViewDetails={handleViewDetails} />
            <CallToAction />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;