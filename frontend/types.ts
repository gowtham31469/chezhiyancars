export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Automatic' | 'Manual';
  location: string;
  imageUrl: string;
  featured: boolean;
  engine: string;
  owner: string;
  color: string;
  registration: string;
  description: string;
  imageGallery: string[];
  bodyType: string;
  insurance: string;
  fuelEconomy: string;
  features: string[];
}

export interface ComparisonPoint {
  feature: string;
  ourCar: string;
  competitor: string;
  advantage: string;
}

export interface ComparisonData {
  summary: string;
  comparison: ComparisonPoint[];
}
