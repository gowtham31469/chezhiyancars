
import React from 'react';
import bannerImage from '../static/images/banner.png';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-cover bg-center h-[70vh] min-h-[500px] text-white" style={{ backgroundImage: `url('${bannerImage}')` }}>
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">Find Your Dream Car at the Best Price</h1>
        <p className="text-lg md:text-xl max-w-3xl mb-8 text-gray-200">Browse thousands of certified, pre-owned cars from trusted dealers across the country.</p>
        <button className="bg-primary text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-blue-800 transition-all duration-300 shadow-lg">Browse Cars</button>
      
        <div className="mt-12 w-full max-w-5xl bg-white bg-opacity-20 backdrop-blur-md p-6 rounded-lg shadow-2xl">
          <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="text-left">
              <label htmlFor="brand" className="block text-sm font-medium text-gray-100 mb-1">Brand/Make</label>
              <select id="brand" className="w-full p-3 rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-primary border-transparent">
                <option>All Brands</option>
                <option>Maruti Suzuki</option>
                <option>Hyundai</option>
                <option>Honda</option>
                <option>Tata</option>
              </select>
            </div>
            <div className="text-left">
              <label htmlFor="model" className="block text-sm font-medium text-gray-100 mb-1">Model</label>
              <select id="model" className="w-full p-3 rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-primary border-transparent">
                <option>All Models</option>
                <option>Swift</option>
                <option>Creta</option>
                <option>City</option>
                <option>Nexon</option>
              </select>
            </div>
             <div className="text-left">
              <label htmlFor="transmission" className="block text-sm font-medium text-gray-100 mb-1">Transmission</label>
              <select id="transmission" className="w-full p-3 rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-primary border-transparent">
                <option>All Types</option>
                <option>Manual</option>
                <option>Automatic</option>
              </select>
            </div>
            <div className="text-left">
              <label htmlFor="year" className="block text-sm font-medium text-gray-100 mb-1">Year</label>
              <select id="year" className="w-full p-3 rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-primary border-transparent">
                <option>Any Year</option>
                <option>2023</option>
                <option>2022</option>
                <option>2021</option>
                <option>2020</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-accent text-white p-3 rounded-md font-semibold hover:bg-orange-600 transition-all duration-300 col-span-1 md:col-span-2 lg:col-span-1">Search</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
