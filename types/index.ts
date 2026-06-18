export interface PhoneSpecs {
  ram: string;
  storage: string;
  battery: string;
  display: string;
  camera: string;
}

export interface Phone {
  id: string;
  name: string;
  brand: string;
  price: number; // in LKR
  image: string;
  specs: PhoneSpecs;
  inStock: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  purchaseDate: string;
  phoneModel: string;
  amount: number; // LKR
  status: 'Delivered' | 'Pending' | 'Processing';
  district: string;
}

export interface CustomerStats {
  totalCustomers: number;
  activeThisMonth: number;
  totalRevenue: number;
  averageOrderValue: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  content: string;
  location: string;
  date: string;
}
