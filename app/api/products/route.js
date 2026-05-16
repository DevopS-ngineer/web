// app/api/products/route.js
import { NextResponse } from 'next/server';

// Salon products data
const products = [
  {
    id: 1,
    name: "Premium Hair Styling",
    category: "Hair Care",
    slug: "premium-hair-styling",
    price: 49,
    originalPrice: 89,
    duration: "1-2 hours",
    images: [
      "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/3993450/pexels-photo-3993450.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/3993451/pexels-photo-3993451.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "💇‍♀️",
    shortDescription: "Professional haircut & styling by expert stylists",
    fullDescription: "Experience the ultimate hair styling service with our expert stylists. We use premium products and latest techniques to give you the perfect look. Our stylists are trained in the latest trends and will work with you to achieve your desired style.",
    rating: 4.8,
    reviews: 234,
    isPopular: true,
    isFeatured: true,
    discount: "45% OFF",
    benefits: [
      "Expert consultation before service",
      "Premium branded products used",
      "Latest styling techniques",
      "100% satisfaction guarantee",
      "Free touch-up within 3 days"
    ],
    includes: [
      "Hair wash with premium shampoo",
      "Haircut & styling as per preference",
      "Professional blow-dry",
      "Styling products application",
      "After-care advice"
    ],
    availableTimeSlots: ["10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"],
    gallery: [
      "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg",
      "https://images.pexels.com/photos/3993450/pexels-photo-3993450.jpeg"
    ]
  },
  {
    id: 2,
    name: "Bridal Makeup Artistry",
    category: "Makeup",
    slug: "bridal-makeup-artistry",
    price: 299,
    originalPrice: 499,
    duration: "3-4 hours",
    images: [
      "https://images.pexels.com/photos/3419904/pexels-photo-3419904.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/3419905/pexels-photo-3419905.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "👰",
    shortDescription: "Complete bridal makeup & hair package",
    fullDescription: "Make your wedding day unforgettable with our premium bridal package. Includes trial session, complete makeup, hairstyling, and touch-up kit. Our experienced bridal artists will ensure you look absolutely stunning on your special day.",
    rating: 5.0,
    reviews: 567,
    isPopular: true,
    isFeatured: true,
    discount: "40% OFF",
    benefits: [
      "Free trial session included",
      "High-end international products",
      "Long-lasting waterproof makeup",
      "On-location service available",
      "Touch-up kit provided"
    ],
    includes: [
      "Pre-bridal skin consultation",
      "Bridal makeup application",
      "Bridal hairstyling",
      "Mehndi & Dholki makeup",
      "Emergency touch-up kit"
    ],
    availableTimeSlots: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"],
    gallery: []
  },
  {
    id: 3,
    name: "Organic Facial Treatment",
    category: "Skin Care",
    slug: "organic-facial-treatment",
    price: 59,
    originalPrice: 99,
    duration: "1 hour",
    images: [
      "https://images.pexels.com/photos/3757657/pexels-photo-3757657.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/3757658/pexels-photo-3757658.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "✨",
    shortDescription: "100% organic facial with natural products",
    fullDescription: "Rejuvenate your skin with our signature organic facial treatment. Using only natural and organic products, this treatment deeply cleanses, nourishes, and revitalizes your skin giving you a healthy, radiant glow.",
    rating: 4.7,
    reviews: 189,
    isPopular: false,
    isFeatured: true,
    discount: "40% OFF",
    benefits: [
      "100% organic natural products",
      "Deep skin cleansing",
      "Skin rejuvenation",
      "Anti-aging benefits",
      "Suitable for all skin types"
    ],
    includes: [
      "Skin analysis consultation",
      "Deep cleansing & exfoliation",
      "Face massage with organic oils",
      "Natural face mask application",
      "Skin hydration treatment"
    ],
    availableTimeSlots: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"],
    gallery: []
  },
  {
    id: 4,
    name: "Luxury Manicure & Pedicure",
    category: "Nail Care",
    slug: "luxury-manicure-pedicure",
    price: 45,
    originalPrice: 75,
    duration: "1.5 hours",
    images: [
      "https://images.pexels.com/photos/3997286/pexels-photo-3997286.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/3997287/pexels-photo-3997287.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "💅",
    shortDescription: "Complete nail care with gel polish",
    fullDescription: "Pamper your hands and feet with our luxury nail care service. Includes professional shaping, cuticle care, exfoliation, massage, and long-lasting gel polish application.",
    rating: 4.6,
    reviews: 312,
    isPopular: false,
    isFeatured: false,
    discount: "40% OFF",
    benefits: [
      "Professional nail care",
      "Long-lasting gel polish",
      "Relaxing hand/foot massage",
      "Cuticle treatment included",
      "2 weeks wear guarantee"
    ],
    includes: [
      "Nail shaping & filing",
      "Cuticle care & removal",
      "Hand/foot exfoliation",
      "Relaxing massage",
      "Gel polish application"
    ],
    availableTimeSlots: ["10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"],
    gallery: []
  },
  {
    id: 5,
    name: "Creative Hair Color",
    category: "Hair Care",
    slug: "creative-hair-color",
    price: 89,
    originalPrice: 149,
    duration: "2-3 hours",
    images: [
      "https://images.pexels.com/photos/3993450/pexels-photo-3993450.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/3993451/pexels-photo-3993451.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "🎨",
    shortDescription: "Professional hair coloring & highlights",
    fullDescription: "Transform your look with our professional hair coloring services. We use ammonia-free products that protect your hair while giving you vibrant, long-lasting color. Available in various shades and techniques.",
    rating: 4.8,
    reviews: 278,
    isPopular: true,
    isFeatured: true,
    discount: "40% OFF",
    benefits: [
      "Ammonia-free products",
      "Expert colorists",
      "Damage protection treatment",
      "Long-lasting vibrant color",
      "Root touch-up included"
    ],
    includes: [
      "Color consultation",
      "Hair coloring application",
      "Root touch-up",
      "Deep conditioning treatment",
      "Styling after color"
    ],
    availableTimeSlots: ["10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM"],
    gallery: []
  },
  {
    id: 6,
    name: "Relaxing Massage Therapy",
    category: "Wellness",
    slug: "relaxing-massage-therapy",
    price: 69,
    originalPrice: 109,
    duration: "1 hour",
    images: [
      "https://images.pexels.com/photos/4506101/pexels-photo-4506101.jpeg?auto=compress&cs=tinysrgb&w=600",
      "https://images.pexels.com/photos/4506102/pexels-photo-4506102.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "💆",
    shortDescription: "Full body relaxing massage therapy",
    fullDescription: "Escape the stress with our professional massage therapy. Our experienced therapists use techniques to relieve tension, improve circulation, and promote overall wellness.",
    rating: 4.9,
    reviews: 423,
    isPopular: true,
    isFeatured: true,
    discount: "36% OFF",
    benefits: [
      "Stress relief",
      "Improved blood circulation",
      "Muscle tension release",
      "Promotes relaxation",
      "Experienced therapists"
    ],
    includes: [
      "Consultation on problem areas",
      "Full body massage",
      "Aromatherapy oils",
      "Hot towel treatment",
      "Relaxation music"
    ],
    availableTimeSlots: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"],
    gallery: []
  }
];

// GET: Fetch all products with optional filters
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const featured = searchParams.get('featured');
  const popular = searchParams.get('popular');
  
  let filteredProducts = [...products];
  
  // Filter by category
  if (category && category !== 'all') {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  // Filter featured products
  if (featured === 'true') {
    filteredProducts = filteredProducts.filter(p => p.isFeatured);
  }
  
  // Filter popular products
  if (popular === 'true') {
    filteredProducts = filteredProducts.filter(p => p.isPopular);
  }
  
  return NextResponse.json({
    success: true,
    products: filteredProducts,
    total: filteredProducts.length
  });
}

// POST: Create new product (admin only in production)
export async function POST(request) {
  try {
    const body = await request.json();
    const newProduct = {
      id: products.length + 1,
      ...body,
      reviews: 0,
      rating: 0
    };
    products.push(newProduct);
    
    return NextResponse.json({
      success: true,
      product: newProduct
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}