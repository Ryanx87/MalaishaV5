
export enum UserRole {
  CLIENT = 'Client',
  PROVIDER = 'Service Provider',
  ADMIN = 'Admin',
}

export enum ServiceCategory {
  HOUSEHOLD = 'Household',
  BEAUTY = 'Beauty',
  TRADES = 'Trades',
  TUTORING = 'Tutoring',
  OTHER = 'Other Small Businesses',
}

export interface User {
  id: number;
  name: string;
  role: UserRole;
  email: string; // for login simulation
  photo: string;
  location: string;
  contact: string; // WhatsApp number
  bio: string;
  services?: Service[];
}

export interface Service {
  id: number;
  providerId: number;
  name: string;
  category: ServiceCategory;
  description: string;
  price: number;
}

export interface Rating {
  id: number;
  fromUserId: number;
  toUserId: number;
  rating: number; // 1-5
  comment: string;
}

export enum PaymentStatus {
    PENDING = 'Payment in Escrow',
    COMPLETED = 'Payment Released',
    DISPUTED = 'Disputed'
}

export interface Transaction {
    id: number;
    clientId: number;
    providerId: number;
    serviceId: number;
    amount: number;
    status: PaymentStatus;
    date: string;
}
