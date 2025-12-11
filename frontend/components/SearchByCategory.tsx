
import React from 'react';

const budgetCategories = ['Under ₹5L', '₹5L - ₹10L', '₹10L - ₹20L', 'Above ₹20L'];
const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
const bodyTypes = [
  { 
    name: 'Sedan', 
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Car body - 4-door sedan */}
      <path d="M2 10h20M2 10v6h20v-6M2 10V7h20v3"/>
      {/* Front windshield */}
      <path d="M5 7V5a1 1 0 011-1h3a1 1 0 011 1v2"/>
      {/* Rear windshield */}
      <path d="M14 7V5a1 1 0 011-1h3a1 1 0 011 1v2"/>
      {/* Wheels */}
      <circle cx="6" cy="16" r="2" fill="currentColor"/>
      <circle cx="18" cy="16" r="2" fill="currentColor"/>
      {/* Doors */}
      <path d="M8 7v9M12 7v9M16 7v9"/>
      {/* Trunk */}
      <path d="M19 7v9"/>
    </svg> 
  },
  { 
    name: 'SUV', 
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Car body - taller SUV */}
      <path d="M2 9h20M2 9v7h20v-7M2 9V6h20v3"/>
      {/* Front windshield - taller */}
      <path d="M4 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
      {/* Rear windshield - taller */}
      <path d="M14 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
      {/* Wheels - larger */}
      <circle cx="6" cy="16" r="2.5" fill="currentColor"/>
      <circle cx="18" cy="16" r="2.5" fill="currentColor"/>
      {/* Doors */}
      <path d="M8 6v10M12 6v10M16 6v10"/>
      {/* Roof rack */}
      <path d="M4 4h16M4 3h16"/>
    </svg> 
  },
  { 
    name: 'Hatchback', 
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Car body - shorter hatchback */}
      <path d="M2 11h18M2 11v5h18v-5M2 11V8h16v3"/>
      {/* Front windshield */}
      <path d="M4 8V6a1 1 0 011-1h4a1 1 0 011 1v2"/>
      {/* Wheels */}
      <circle cx="6" cy="16" r="2" fill="currentColor"/>
      <circle cx="16" cy="16" r="2" fill="currentColor"/>
      {/* Doors */}
      <path d="M8 8v8M12 8v8"/>
      {/* Hatchback rear - sloped */}
      <path d="M18 8l2 3v5h-2v-8z"/>
    </svg> 
  },
  { 
    name: 'Coupe', 
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Car body - sporty coupe with sloped roof */}
      <path d="M2 11h20M2 11v5h20v-5M2 11V8h20v3"/>
      {/* Sloped roof line */}
      <path d="M5 8l2-2h10l2 2"/>
      {/* Front windshield - sloped */}
      <path d="M5 8V6a1 1 0 011-1h4a1 1 0 011 1v2"/>
      {/* Wheels */}
      <circle cx="6" cy="16" r="2" fill="currentColor"/>
      <circle cx="18" cy="16" r="2" fill="currentColor"/>
      {/* Single door on each side */}
      <path d="M10 8v8M14 8v8"/>
      {/* Sporty rear */}
      <path d="M19 8v8"/>
    </svg> 
  },
];

const CategorySection: React.FC<{title: string; items: React.ReactNode[]}> = ({ title, items }) => (
    <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 text-center">{title}</h3>
        <div className="flex flex-wrap justify-center gap-3">
            {items}
        </div>
    </div>
);

const SearchByCategory: React.FC = () => {
  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Search by Category</h2>
            <p className="text-lg text-gray-600 mt-2">Find the perfect car that fits your needs.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
            <CategorySection 
                title="By Budget"
                items={budgetCategories.map(cat => <button key={cat} className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full hover:bg-primary hover:text-white transition-colors">{cat}</button>)}
            />
             <CategorySection 
                title="By Body Type"
                items={bodyTypes.map(cat => (
                    <button key={cat.name} className="w-28 text-center p-4 bg-gray-100 text-gray-800 rounded-lg hover:bg-primary hover:text-white transition-colors">
                        {cat.icon}
                        <span className="font-medium text-sm">{cat.name}</span>
                    </button>
                ))}
            />
             <CategorySection 
                title="By Fuel Type"
                items={fuelTypes.map(fuel => <button key={fuel} className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full hover:bg-primary hover:text-white transition-colors">{fuel}</button>)}
            />
        </div>
      </div>
    </section>
  );
};

export default SearchByCategory;
