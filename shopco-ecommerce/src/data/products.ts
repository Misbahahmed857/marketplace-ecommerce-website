export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  category: string;
  isNew?: boolean;
  isTopSelling?: boolean;
  description?: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  review: string;
  rating: number;
  avatar: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Casual Summer Dress",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop",
    category: "Casual",
    isNew: true,
    isTopSelling: true,
    description: "A breezy, comfortable summer dress perfect for everyday wear."
  },
  {
    id: 2,
    name: "Formal Business Suit",
    price: 299.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
    category: "Formal",
    isTopSelling: true,
    description: "A sharp, professional suit ideal for business meetings and formal events."
  },
  {
    id: 3,
    name: "Party Evening Gown",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    category: "Party",
    isNew: true,
    description: "An elegant evening gown designed to make you stand out at any party."
  },
  {
    id: 4,
    name: "Athletic Gym Wear",
    price: 69.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop",
    category: "Gym",
    isTopSelling: true,
    description: "High-performance gym wear for all your workout needs."
  },
  {
    id: 5,
    name: "Elegant Cocktail Dress",
    price: 159.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    category: "Party",
    isNew: true,
    description: "A stylish cocktail dress perfect for special occasions."
  },
  {
    id: 6,
    name: "Professional Blazer",
    price: 189.99,
    originalPrice: 229.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
    category: "Formal",
    isTopSelling: true,
    description: "A classic blazer that adds a touch of sophistication to any outfit."
  },
  {
    id: 7,
    name: "Comfortable Lounge Dress",
    price: 79.99,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop",
    category: "Casual",
    isNew: true,
    description: "A soft, relaxed dress for lounging at home or casual outings."
  },
  {
    id: 8,
    name: "High-Performance Sportswear",
    price: 89.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop",
    category: "Gym",
    description: "Durable sportswear designed for maximum comfort and flexibility."
  }
];

export const categories: Category[] = [
  {
    id: 1,
    name: "Casual",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop",
    description: "Comfortable everyday wear"
  },
  {
    id: 2,
    name: "Formal",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
    description: "Professional business attire"
  },
  {
    id: 3,
    name: "Party",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    description: "Elegant evening wear"
  },
  {
    id: 4,
    name: "Gym",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop",
    description: "Active sportswear"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    review: "Amazing quality and perfect fit! The delivery was super fast and the customer service was excellent.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Michael Chen",
    review: "Found exactly what I was looking for. The prices are reasonable and the clothes are stylish.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    review: "Love the variety of styles available. The return process was hassle-free when I needed to exchange sizes.",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 4,
    name: "David Thompson",
    review: "Great selection of formal wear. The suit I ordered fits perfectly and looks professional.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 5,
    name: "Lisa Wang",
    review: "The party dresses are stunning! I received so many compliments at the event. Highly recommend!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
  }
];

export const brands = [
  "Versace",
  "Zara", 
  "Gucci",
  "Prada",
  "Calvin Klein"
]; 