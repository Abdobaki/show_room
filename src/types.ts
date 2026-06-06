export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  acceleration: string; // e.g. "2.9s"
  hp: number;
  bodyStyle: 'Coupe' | 'Spyder' | 'GT' | 'SUV';
  fuelType: 'Gasoline' | 'Hybrid' | 'Electric';
  image: string;
  engine: string;
  topSpeed?: string;
  torque?: string;
  transmission?: string;
  weight?: string;
  featured?: boolean;
}

export interface TestDriveBooking {
  id: string;
  carId: string;
  carName: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  specialRequests?: string;
  status: 'pending' | 'confirmed';
  createdAt: string;
}

export interface InquiryMessage {
  id: string;
  fullName: string;
  email: string;
  interest: string;
  message: string;
  createdAt: string;
}
