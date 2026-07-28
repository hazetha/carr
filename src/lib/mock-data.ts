export type Vehicle = {
  id: string;
  type: "car" | "bike";
  category: string;
  brand: string;
  model: string;
  year: number;
  image: string;
  images: string[];
  pricePerHour: number;
  pricePerDay: number;
  pricePerWeek: number;
  pricePerMonth: number;
  fuel: string;
  transmission: string;
  seats: number;
  engine: string;
  mileage: string;
  color: string;
  rating: number;
  reviews: number;
  available: boolean;
  features: string[];
  location: string;
};

const carImg = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=1200&q=80`;

export const vehicles: Vehicle[] = [
  {
    id: "v1",
    type: "car",
    category: "SUV",
    brand: "Toyota",
    model: "Fortuner",
    year: 2024,
    image: carImg("photo-1568844293986-8d0400bd4745"),
    images: [carImg("photo-1568844293986-8d0400bd4745"), carImg("photo-1553440569-bcc63803a83d"), carImg("photo-1552519507-da3b142c6e3d")],
    pricePerHour: 450, pricePerDay: 4500, pricePerWeek: 27000, pricePerMonth: 95000,
    fuel: "Diesel", transmission: "Automatic", seats: 7, engine: "2.8L", mileage: "14 kmpl",
    color: "White", rating: 4.8, reviews: 234, available: true,
    features: ["GPS", "Bluetooth", "AC", "Insurance", "Sunroof"], location: "Mumbai",
  },
  {
    id: "v2",
    type: "car",
    category: "Sedan",
    brand: "Honda",
    model: "City",
    year: 2023,
    image: carImg("photo-1552519507-da3b142c6e3d"),
    images: [carImg("photo-1552519507-da3b142c6e3d"), carImg("photo-1580273916550-e323be2ae537")],
    pricePerHour: 250, pricePerDay: 2400, pricePerWeek: 14500, pricePerMonth: 52000,
    fuel: "Petrol", transmission: "Automatic", seats: 5, engine: "1.5L", mileage: "18 kmpl",
    color: "Silver", rating: 4.6, reviews: 189, available: true,
    features: ["GPS", "Bluetooth", "AC", "Insurance"], location: "Delhi",
  },
  {
    id: "v3",
    type: "car",
    category: "Hatchback",
    brand: "Maruti",
    model: "Swift",
    year: 2024,
    image: carImg("photo-1503376780353-7e6692767b70"),
    images: [carImg("photo-1503376780353-7e6692767b70")],
    pricePerHour: 150, pricePerDay: 1500, pricePerWeek: 9000, pricePerMonth: 32000,
    fuel: "Petrol", transmission: "Manual", seats: 5, engine: "1.2L", mileage: "22 kmpl",
    color: "Red", rating: 4.5, reviews: 312, available: true,
    features: ["Bluetooth", "AC", "Insurance"], location: "Bangalore",
  },
  {
    id: "v4",
    type: "bike",
    category: "Sports Bike",
    brand: "Kawasaki",
    model: "Ninja 300",
    year: 2024,
    image: carImg("photo-1568772585407-9361f9bf3a87"),
    images: [carImg("photo-1568772585407-9361f9bf3a87"), carImg("photo-1558618666-fcd25c85cd64")],
    pricePerHour: 200, pricePerDay: 1800, pricePerWeek: 10500, pricePerMonth: 38000,
    fuel: "Petrol", transmission: "Manual", seats: 2, engine: "296cc", mileage: "28 kmpl",
    color: "Green", rating: 4.9, reviews: 156, available: true,
    features: ["Helmet Included", "Insurance", "ABS"], location: "Pune",
  },
  {
    id: "v5",
    type: "bike",
    category: "Scooter",
    brand: "Honda",
    model: "Activa 6G",
    year: 2024,
    image: carImg("photo-1558981806-ec527fa84c39"),
    images: [carImg("photo-1558981806-ec527fa84c39")],
    pricePerHour: 60, pricePerDay: 500, pricePerWeek: 3000, pricePerMonth: 10000,
    fuel: "Petrol", transmission: "Automatic", seats: 2, engine: "110cc", mileage: "45 kmpl",
    color: "Black", rating: 4.4, reviews: 428, available: true,
    features: ["Helmet Included", "Insurance"], location: "Mumbai",
  },
  {
    id: "v6",
    type: "car",
    category: "SUV",
    brand: "Hyundai",
    model: "Creta",
    year: 2024,
    image: carImg("photo-1533473359331-0135ef1b58bf"),
    images: [carImg("photo-1533473359331-0135ef1b58bf")],
    pricePerHour: 300, pricePerDay: 3000, pricePerWeek: 18000, pricePerMonth: 65000,
    fuel: "Petrol", transmission: "Automatic", seats: 5, engine: "1.5L", mileage: "17 kmpl",
    color: "Blue", rating: 4.7, reviews: 267, available: false,
    features: ["GPS", "Bluetooth", "AC", "Insurance", "Sunroof"], location: "Chennai",
  },
];

export const reviews = [
  { id: 1, name: "Rahul Sharma", rating: 5, comment: "Excellent service and clean vehicles. Booking was smooth!", avatar: "RS" },
  { id: 2, name: "Priya Patel", rating: 5, comment: "Best rental experience I've had. Highly recommended!", avatar: "PP" },
  { id: 3, name: "Amit Kumar", rating: 4, comment: "Great fleet variety and competitive pricing.", avatar: "AK" },
];

export const locations = [
  { name: "Mumbai", vehicles: 145, image: "🏙️" },
  { name: "Delhi", vehicles: 132, image: "🕌" },
  { name: "Bangalore", vehicles: 128, image: "🌆" },
  { name: "Chennai", vehicles: 98, image: "🏖️" },
  { name: "Pune", vehicles: 87, image: "🏞️" },
  { name: "Hyderabad", vehicles: 76, image: "🏛️" },
];

export const faqs = [
  { q: "What documents are required to rent a vehicle?", a: "You need a valid driving license, Aadhaar card, and a security deposit." },
  { q: "Is insurance included in the rental?", a: "Yes, all our rentals include comprehensive insurance coverage." },
  { q: "Can I cancel my booking?", a: "Yes, free cancellation up to 24 hours before pickup." },
  { q: "Do you offer 24/7 roadside assistance?", a: "Yes, we provide 24/7 roadside assistance for all rentals." },
  { q: "Are there any hidden charges?", a: "No, all charges are transparently displayed at checkout." },
];

export const revenueData = [
  { month: "Jan", revenue: 45000, bookings: 120 },
  { month: "Feb", revenue: 52000, bookings: 140 },
  { month: "Mar", revenue: 61000, bookings: 165 },
  { month: "Apr", revenue: 58000, bookings: 158 },
  { month: "May", revenue: 72000, bookings: 195 },
  { month: "Jun", revenue: 85000, bookings: 220 },
  { month: "Jul", revenue: 91000, bookings: 245 },
];

export const vehicleUsage = [
  { name: "SUV", value: 35 },
  { name: "Sedan", value: 25 },
  { name: "Hatchback", value: 20 },
  { name: "Bikes", value: 20 },
];

export const bookings = [
  { id: "B001", vehicle: "Toyota Fortuner", pickup: "2026-07-25", return: "2026-07-28", status: "Upcoming", amount: 13500 },
  { id: "B002", vehicle: "Honda City", pickup: "2026-07-20", return: "2026-07-22", status: "Running", amount: 4800 },
  { id: "B003", vehicle: "Kawasaki Ninja", pickup: "2026-07-15", return: "2026-07-16", status: "Completed", amount: 1800 },
  { id: "B004", vehicle: "Maruti Swift", pickup: "2026-07-10", return: "2026-07-11", status: "Completed", amount: 1500 },
  { id: "B005", vehicle: "Honda Activa", pickup: "2026-07-05", return: "2026-07-06", status: "Cancelled", amount: 500 },
];
