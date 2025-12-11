import React from 'react';
import logoImage from '../static/images/logo.png';

interface LogoProps {
  className?: string;
  compact?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', compact = false }) => {
  if (compact) {
    return (
      <div className={`flex items-center ${className}`}>
        <img 
          src={logoImage} 
          alt="Chezhiyan Cars Logo" 
          className="w-10 h-10 object-contain mr-2"
        />
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative">
        <img 
          src={logoImage} 
          alt="Chezhiyan Cars Logo" 
          className="w-24 h-24 object-contain"
        />
      </div>
    </div>
  );
};

export default Logo;

