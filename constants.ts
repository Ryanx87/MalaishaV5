
import { User, Service, Rating, UserRole, ServiceCategory, Transaction, PaymentStatus } from './types';

export const USERS: User[] = [
  {
    id: 1,
    name: 'Ryan Van Den Heever',
    role: UserRole.ADMIN,
    email: 'admin@malaisha.co.za',
    photo: 'https://picsum.photos/seed/ryan/200',
    location: 'Nababeep, 8265',
    contact: '27639660172',
    bio: 'Founder of Malaisha. Ensuring a smooth and secure platform for all South Africans.',
  },
  {
    id: 2,
    name: 'John Doe',
    role: UserRole.CLIENT,
    email: 'client@example.com',
    photo: 'https://picsum.photos/seed/johndoe/200',
    location: 'Cape Town, WC',
    contact: '27821234567',
    bio: 'Looking for reliable local services.',
  },
  {
    id: 3,
    name: 'Jane Smith',
    role: UserRole.PROVIDER,
    email: 'provider@example.com',
    photo: 'https://picsum.photos/seed/janesmith/200',
    location: 'Johannesburg, GP',
    contact: '27837654321',
    bio: 'Professional plumber with 10 years of experience. No job too big or too small!',
  },
  {
    id: 4,
    name: 'Thabo Mbeki',
    role: UserRole.PROVIDER,
    email: 'provider2@example.com',
    photo: 'https://picsum.photos/seed/thabo/200',
    location: 'Durban, KZN',
    contact: '27849876543',
    bio: 'Certified electrician and home renovation expert.',
  },
  {
    id: 5,
    name: 'Sarah Jones',
    role: UserRole.PROVIDER,
    email: 'provider3@example.com',
    photo: 'https://picsum.photos/seed/sarah/200',
    location: 'Cape Town, WC',
    contact: '27828765432',
    bio: 'Nail technician and beauty specialist. Bringing glamour to your doorstep.',
  },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    providerId: 3,
    name: 'Leaky Pipe Repair',
    category: ServiceCategory.TRADES,
    description: 'Fixing all types of leaky pipes and faucets.',
    price: 450,
  },
  {
    id: 2,
    providerId: 3,
    name: 'Geyser Installation',
    category: ServiceCategory.TRADES,
    description: 'Professional installation of new hot water geysers.',
    price: 1500,
  },
  {
    id: 3,
    providerId: 4,
    name: 'Electrical Wiring',
    category: ServiceCategory.TRADES,
    description: 'Complete home wiring and fault finding.',
    price: 800,
  },
  {
    id: 4,
    providerId: 5,
    name: 'Manicure & Pedicure',
    category: ServiceCategory.BEAUTY,
    description: 'Full manicure and pedicure services with gel options.',
    price: 350,
  },
  {
    id: 5,
    providerId: 5,
    name: 'Acrylic Nail Set',
    category: ServiceCategory.BEAUTY,
    description: 'Beautiful and long-lasting acrylic nail sets.',
    price: 400,
  },
];

export const RATINGS: Rating[] = [
  { id: 1, fromUserId: 2, toUserId: 3, rating: 5, comment: 'Jane was amazing! Fixed my pipe in no time.' },
  { id: 2, fromUserId: 2, toUserId: 5, rating: 4, comment: 'Great manicure, very professional.' },
  { id: 3, fromUserId: 3, toUserId: 2, rating: 5, comment: 'John was a pleasure to work for. Clear communication.' },
];


export const TRANSACTIONS: Transaction[] = [
    { id: 1, clientId: 2, providerId: 3, serviceId: 1, amount: 450, status: PaymentStatus.COMPLETED, date: '2023-10-26' },
    { id: 2, clientId: 2, providerId: 5, serviceId: 4, amount: 350, status: PaymentStatus.PENDING, date: '2023-10-27' },
];
