export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  priceUnit: "Cr" | "Lakh";
  area: number;
  areaUnit: "sq.ft" | "sq.m" | "sq.yards";
  bedrooms: number;
  bathrooms: number;
  parking: number;
  type: "Apartment" | "Villa" | "Plot" | "Commercial" | "Penthouse";
  status: "Sale" | "Rent";
  images: string[];
  amenities: string[];
  description: string;
  agent: {
    name: string;
    phone: string;
    email: string;
  };
  possession: string;
  furnishing: string;
  floor?: string;
  totalFloors?: number;
}

export const properties: Property[] = [
  {
    id: "anmol",
    title: "Anmol Heights",
    location: "Sector 45, Gurugram",
    price: 1.25,
    priceUnit: "Cr",
    area: 1800,
    areaUnit: "sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    type: "Apartment",
    status: "Sale",
    images: [
      "/projects/anmol/banner.jpg",
      "/images/anmol.jpg",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    ],
    amenities: ["Gym", "Swimming Pool", "Clubhouse", "24x7 Security", "Power Backup", "Children's Play Area"],
    description: "Experience luxury living at Anmol Heights, located in the heart of Sector 45, Gurugram. This premium 3BHK apartment offers spacious interiors, modern amenities, and a prime location with easy access to schools, shopping malls, and business hubs.",
    agent: {
      name: "Rajesh Kumar",
      phone: "+91 98765 43210",
      email: "rajesh@aggarwalrealtors.com",
    },
    possession: "Ready to Move",
    furnishing: "Semi-Furnished",
    floor: "12th",
    totalFloors: 25,
  },
  {
    id: "godrej",
    title: "Godrej Summit",
    location: "Sector 104, Gurugram",
    price: 1.8,
    priceUnit: "Cr",
    area: 2400,
    areaUnit: "sq.ft",
    bedrooms: 4,
    bathrooms: 4,
    parking: 3,
    type: "Apartment",
    status: "Sale",
    images: [
      "/projects/godrej/banner.jpg",
      "/images/godrej.jpg",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    ],
    amenities: ["Gym", "Swimming Pool", "Clubhouse", "Tennis Court", "Landscaped Gardens", "Jogging Track"],
    description: "Godrej Summit offers ultra-luxury 4BHK apartments with stunning views of the Aravalli hills. Featuring world-class amenities and spacious layouts, this is the perfect home for your family.",
    agent: {
      name: "Priya Sharma",
      phone: "+91 98765 09876",
      email: "priya@aggarwalrealtors.com",
    },
    possession: "Ready to Move",
    furnishing: "Fully Furnished",
    floor: "18th",
    totalFloors: 30,
  },
  {
    id: "melia",
    title: "Melia Villas",
    location: "Sector 67, Gurugram",
    price: 4.5,
    priceUnit: "Cr",
    area: 4000,
    areaUnit: "sq.ft",
    bedrooms: 5,
    bathrooms: 5,
    parking: 4,
    type: "Villa",
    status: "Sale",
    images: [
      "/projects/melia/banner.jpg",
      "/images/melia.jpg",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    ],
    amenities: ["Private Pool", "Garden", "Home Theatre", "Gym", "24x7 Security", "Servant Quarters"],
    description: "Melia Villas offers luxurious independent villas with private pools and gardens. Experience the epitome of luxury living in a gated community with world-class amenities.",
    agent: {
      name: "Amit Singh",
      phone: "+91 98765 12345",
      email: "amit@aggarwalrealtors.com",
    },
    possession: "Dec 2026",
    furnishing: "Unfurnished",
  },
  {
    id: "mulberry",
    title: "Mulberry Greens",
    location: "Sector 82, Gurugram",
    price: 95,
    priceUnit: "Lakh",
    area: 1400,
    areaUnit: "sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    type: "Apartment",
    status: "Sale",
    images: [
      "/projects/mulberry/banner.jpg",
      "/images/mulberry.jpg",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    ],
    amenities: ["Gym", "Clubhouse", "Security", "Power Backup", "Kids Play Area"],
    description: "Perfect for small families, Mulberry Greens offers cozy 2BHK apartments with all essential amenities in a peaceful location.",
    agent: {
      name: "Neha Gupta",
      phone: "+91 98765 67890",
      email: "neha@aggarwalrealtors.com",
    },
    possession: "Ready to Move",
    furnishing: "Semi-Furnished",
    floor: "8th",
    totalFloors: 20,
  },
  {
    id: "signature",
    title: "Signature Towers",
    location: "Cyber City, Gurugram",
    price: 75,
    priceUnit: "Lakh",
    area: 1200,
    areaUnit: "sq.ft",
    bedrooms: 0,
    bathrooms: 2,
    parking: 2,
    type: "Commercial",
    status: "Rent",
    images: [
      "/projects/signature/banner.jpg",
      "/images/signature.jpg",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
    ],
    amenities: ["High-Speed Elevators", "24x7 Security", "Power Backup", "Cafeteria", "Conference Room", "Parking"],
    description: "Premium commercial space in the heart of Cyber City, Gurugram. Perfect for IT companies, startups, and corporate offices with excellent connectivity.",
    agent: {
      name: "Vikram Mehta",
      phone: "+91 98765 54321",
      email: "vikram@aggarwalrealtors.com",
    },
    possession: "Immediate",
    furnishing: "Fully Furnished",
    floor: "10th",
    totalFloors: 22,
  },
];

export const testimonials = [
  {
    name: "Rahul Verma",
    role: "Home Buyer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    content: "Aggarwal Realtors made finding our dream home an absolute breeze! Their team was professional and very helpful.",
  },
  {
    name: "Sunita Kapoor",
    role: "Property Investor",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    content: "Excellent service and great returns on investment. Highly recommended to anyone looking to buy property in Gurugram.",
  },
  {
    name: "Arjun Patel",
    role: "First-time Buyer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
    content: "They guided us through every step of the process. We couldn't be happier with our new home!",
  },
];
