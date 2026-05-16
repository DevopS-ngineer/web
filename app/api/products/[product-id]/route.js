// app/api/products/[product-id]/route.js
import { NextResponse } from 'next/server';

// Same product data (in production, move to shared file)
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
      "https://images.pexels.com/photos/3993450/pexels-photo-3993450.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "💇‍♀️",
    shortDescription: "Professional haircut & styling by expert stylists",
    fullDescription: "Experience the ultimate hair styling service with our expert stylists. We use premium products and latest techniques to give you the perfect look.",
    rating: 4.8,
    reviews: 234,
    isPopular: true,
    isFeatured: true,
    discount: "45% OFF",
    benefits: ["Expert consultation", "Premium products", "Latest techniques"],
    includes: ["Hair wash", "Haircut", "Blow-dry", "Styling"],
    availableTimeSlots: ["10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]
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
      "https://images.pexels.com/photos/3419904/pexels-photo-3419904.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "👰",
    shortDescription: "Complete bridal makeup & hair package",
    fullDescription: "Make your wedding day special with our complete bridal package.",
    rating: 5.0,
    reviews: 567,
    isPopular: true,
    isFeatured: true,
    discount: "40% OFF",
    benefits: ["Free trial session", "Premium products", "On-location service"],
    includes: ["Bridal makeup", "Hairstyling", "Touch-up kit"],
    availableTimeSlots: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"]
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
      "https://images.pexels.com/photos/3757657/pexels-photo-3757657.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "✨",
    shortDescription: "100% organic facial with natural products",
    fullDescription: "Rejuvenate your skin with our organic facial treatment.",
    rating: 4.7,
    reviews: 189,
    isPopular: false,
    isFeatured: true,
    discount: "40% OFF",
    benefits: ["Organic products", "Deep cleansing", "Skin rejuvenation"],
    includes: ["Skin analysis", "Deep cleansing", "Face massage", "Face mask"],
    availableTimeSlots: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"]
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
      "https://images.pexels.com/photos/3997286/pexels-photo-3997286.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "💅",
    shortDescription: "Complete nail care with gel polish",
    fullDescription: "Pamper your hands and feet with our luxury nail care service.",
    rating: 4.6,
    reviews: 312,
    isPopular: false,
    isFeatured: false,
    discount: "40% OFF",
    benefits: ["Professional care", "Long-lasting polish", "Massage included"],
    includes: ["Nail shaping", "Cuticle care", "Gel polish", "Massage"],
    availableTimeSlots: ["10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"]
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
      "https://images.pexels.com/photos/3993450/pexels-photo-3993450.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "🎨",
    shortDescription: "Professional hair coloring & highlights",
    fullDescription: "Transform your look with professional hair coloring services.",
    rating: 4.8,
    reviews: 278,
    isPopular: true,
    isFeatured: true,
    discount: "40% OFF",
    benefits: ["Ammonia-free", "Expert colorists", "Long-lasting color"],
    includes: ["Consultation", "Coloring", "Conditioning", "Styling"],
    availableTimeSlots: ["10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM"]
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
      "https://images.pexels.com/photos/4506101/pexels-photo-4506101.jpeg?auto=compress&cs=tinysrgb&w=600"
    ],
    icon: "💆",
    shortDescription: "Full body relaxing massage therapy",
    fullDescription: "Escape stress with professional massage therapy.",
    rating: 4.9,
    reviews: 423,
    isPopular: true,
    isFeatured: true,
    discount: "36% OFF",
    benefits: ["Stress relief", "Better circulation", "Muscle relaxation"],
    includes: ["Consultation", "Full body massage", "Aromatherapy", "Hot towels"],
    availableTimeSlots: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"]
  }
];

// GET: Fetch single product by ID
export async function GET(request, { params }) {
  const productId = parseInt(params['product-id']);
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return NextResponse.json({
      success: false,
      message: "Product not found"
    }, { status: 404 });
  }
  
  return NextResponse.json({
    success: true,
    product: product
  });
}

// PUT: Update product
export async function PUT(request, { params }) {
  try {
    const productId = parseInt(params['product-id']);
    const body = await request.json();
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
      return NextResponse.json({
        success: false,
        message: "Product not found"
      }, { status: 404 });
    }
    
    products[productIndex] = { ...products[productIndex], ...body };
    
    return NextResponse.json({
      success: true,
      product: products[productIndex]
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}

// DELETE: Delete product
export async function DELETE(request, { params }) {
  const productId = parseInt(params['product-id']);
  const productIndex = products.findIndex(p => p.id === productId);
  
  if (productIndex === -1) {
    return NextResponse.json({
      success: false,
      message: "Product not found"
    }, { status: 404 });
  }
  
  const deletedProduct = products[productIndex];
  products.splice(productIndex, 1);
  
  return NextResponse.json({
    success: true,
    message: "Product deleted successfully",
    product: deletedProduct
  });
}