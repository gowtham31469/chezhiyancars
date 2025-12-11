
import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Want to Sell Your Car?</h2>
          <p className="text-lg text-blue-200 mt-4 max-w-2xl mx-auto">Get a free, instant valuation and the best price for your car with our easy-to-use platform. We handle everything for you.</p>
          <div className="mt-8">
            <button className="bg-accent text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-orange-600 transition-all duration-300 shadow-lg">
              Get Free Valuation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
