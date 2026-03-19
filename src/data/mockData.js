export const garages = [
  {
    id: 1,
    name: 'AutoPro Service',
    address: 'Str. Brăilei 45, Galați',
    rating: 4.8,
    reviews: 124,
    isOpen: true,
    image: null,
    tags: ['Tires', 'Oil Change', 'Brakes', 'Diagnosis'],
    description: 'Experienced team with 15 years in automotive service. Specializing in European cars.',
    phone: '+40 236 123 456',
    minPrice: 80,
    services: [
      { id: 1, name: 'Oil Change', price: 120, duration: 45, category: 'Oil Change' },
      { id: 2, name: 'Brake Inspection', price: 80, duration: 30, category: 'Brakes' },
      { id: 3, name: 'Full Brake Service', price: 320, duration: 90, category: 'Brakes' },
      { id: 4, name: 'Tire Rotation', price: 100, duration: 30, category: 'Tires' },
      { id: 5, name: 'Computer Diagnosis', price: 150, duration: 60, category: 'Diagnosis' },
    ]
  },
  {
    id: 2,
    name: 'Speed Garage',
    address: 'Calea Prutului 12, Galați',
    rating: 4.6,
    reviews: 87,
    isOpen: true,
    image: null,
    tags: ['Oil Change', 'A/C', 'Diagnosis'],
    description: 'Fast service, fair prices. Air conditioning specialists with certified technicians.',
    phone: '+40 236 654 321',
    minPrice: 90,
    services: [
      { id: 6, name: 'Oil + Filter Change', price: 130, duration: 40, category: 'Oil Change' },
      { id: 7, name: 'A/C Recharge', price: 180, duration: 60, category: 'A/C' },
      { id: 8, name: 'A/C Full Service', price: 350, duration: 120, category: 'A/C' },
      { id: 9, name: 'Electronic Diagnosis', price: 140, duration: 50, category: 'Diagnosis' },
    ]
  },
  {
    id: 3,
    name: 'Marin Auto Center',
    address: 'Str. Traian 78, Galați',
    rating: 4.9,
    reviews: 203,
    isOpen: false,
    image: null,
    tags: ['Tires', 'Brakes', 'Oil Change', 'A/C', 'Diagnosis'],
    description: 'Premium service center. All makes and models welcome. Certified BMW & Mercedes technicians.',
    phone: '+40 236 789 012',
    minPrice: 100,
    services: [
      { id: 10, name: 'Premium Oil Change', price: 160, duration: 45, category: 'Oil Change' },
      { id: 11, name: 'Tire Balancing', price: 120, duration: 30, category: 'Tires' },
      { id: 12, name: 'Tire Replacement (set)', price: 480, duration: 60, category: 'Tires' },
      { id: 13, name: 'Brake Pad Replacement', price: 280, duration: 90, category: 'Brakes' },
      { id: 14, name: 'A/C Diagnostics', price: 100, duration: 30, category: 'A/C' },
      { id: 15, name: 'Full Diagnostics', price: 200, duration: 90, category: 'Diagnosis' },
    ]
  },
  {
    id: 4,
    name: 'Turbo Fix',
    address: 'Str. Dunărea 5, Galați',
    rating: 4.4,
    reviews: 56,
    isOpen: true,
    image: null,
    tags: ['Oil Change', 'Diagnosis'],
    description: 'Budget-friendly option for routine maintenance. Quick service guaranteed.',
    phone: '+40 236 345 678',
    minPrice: 70,
    services: [
      { id: 16, name: 'Express Oil Change', price: 90, duration: 30, category: 'Oil Change' },
      { id: 17, name: 'Basic Diagnosis', price: 80, duration: 40, category: 'Diagnosis' },
      { id: 18, name: 'Fluid Top-Up', price: 70, duration: 20, category: 'Oil Change' },
    ]
  },
];

export const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '13:00', '13:30', '14:00',
  '14:30', '15:00', '15:30', '16:00', '16:30', '17:00',
];

export const mockBookings = [
  { id: 'B001', client: 'Alexandru Popescu', service: 'Oil Change', time: '09:00', car: 'BMW 320d', status: 'pending', phone: '+40 722 111 222' },
  { id: 'B002', client: 'Maria Constantin', service: 'Brake Inspection', time: '10:00', car: 'Dacia Logan', status: 'confirmed', phone: '+40 741 333 444' },
  { id: 'B003', client: 'Ion Gheorghe', service: 'Computer Diagnosis', time: '11:30', car: 'VW Golf', status: 'pending', phone: '+40 755 555 666' },
  { id: 'B004', client: 'Elena Dumitrescu', service: 'Tire Rotation', time: '13:00', car: 'Renault Megane', status: 'confirmed', phone: '+40 766 777 888' },
  { id: 'B005', client: 'Mihai Ionescu', service: 'Full Brake Service', time: '14:30', car: 'Audi A4', status: 'rejected', phone: '+40 788 999 000' },
  { id: 'B006', client: 'Daniela Marin', service: 'Oil Change', time: '15:00', car: 'Skoda Octavia', status: 'pending', phone: '+40 733 222 111' },
];

export const dashboardStats = {
  todayBookings: 6,
  pending: 3,
  confirmed: 2,
  rejected: 1,
  monthTotal: 47,
  revenue: 5840,
};
