// components/home/FeaturedProducts.jsx
'use client';
import React, { useState, useEffect } from 'react';
import styles from './featureproducts.module.css';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  // API se data fetch karne ka function
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // Option 1: Agar aapki apni API hai
      const response = await fetch('/api/featured-products');
      
      // Option 2: Demo API (JSONPlaceholder - temporary)
      // const response = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=6');
      
      // Option 3: Local data (agar API nahi hai)
      // const mockData = getMockData();
      // setTimeout(() => {
      //   setProducts(mockData);
      //   setLoading(false);
      // }, 1000);
      // return;
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message);
      setLoading(false);
      
      // Fallback to mock data if API fails
      setProducts(getMockData());
    }
  };

  // Mock Data (agar API nahi hai toh ye use hoga)
  const getMockData = () => {
    return [
      {
        id: 1,
        title: "Premium Hair Spa",
        category: "hair",
        price: "$89",
        originalPrice: "$149",
        image: "https://images.pexels.com/photos/3757657/pexels-photo-3757657.jpeg?auto=compress&cs=tinysrgb&w=400",
        icon: "💆‍♀️",
        rating: 4.9,
        reviews: 234,
        description: "Luxurious hair spa treatment with organic products",
        isFeatured: true,
        discount: "40%"
      },
      {
        id: 2,
        title: "Bridal Makeup",
        category: "makeup",
        price: "$299",
        originalPrice: "$499",
        image: "images/bridal.jpg",
        icon: "👰",
        rating: 5.0,
        reviews: 567,
        description: "Complete bridal makeup package",
        isFeatured: true,
        discount: "40%"
      },
      {
        id: 3,
        title: "Organic Facial",
        category: "skin",
        price: "$59",
        originalPrice: "$99",
        image: "https://images.pexels.com/photos/3757657/pexels-photo-3757657.jpeg?auto=compress&cs=tinysrgb&w=400",
        icon: "✨",
        rating: 4.7,
        reviews: 189,
        description: "100% organic facial treatment",
        isFeatured: false,
        discount: "40%"
      },
      {
        id: 4,
        title: "Nail Art Studio",
        category: "nails",
        price: "$45",
        originalPrice: "$75",
        image: "https://images.pexels.com/photos/3997286/pexels-photo-3997286.jpeg?auto=compress&cs=tinysrgb&w=400",
        icon: "💅",
        rating: 4.8,
        reviews: 312,
        description: "Professional nail art and extensions",
        isFeatured: true,
        discount: "40%"
      },
      {
        id: 5,
        title: "Hair Color & Highlights",
        category: "hair",
        price: "$99",
        originalPrice: "$179",
        image: "https://images.pexels.com/photos/3993450/pexels-photo-3993450.jpeg?auto=compress&cs=tinysrgb&w=400",
        icon: "🎨",
        rating: 4.8,
        reviews: 278,
        description: "Professional hair coloring services",
        isFeatured: true,
        discount: "44%"
      },
      {
        id: 6,
        title: "Massage Therapy",
        category: "wellness",
        price: "$69",
        originalPrice: "$109",
        image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400",
        icon: "💆",
        rating: 4.9,
        reviews: 423,
        description: "Relaxing full body massage",
        isFeatured: false,
        discount: "36%"
      }
    ];
  };

  // Filter products based on active tab
  const filteredProducts = activeTab === 'all' 
    ? products 
    : products.filter(product => product.category === activeTab);

  // Loading State
  if (loading) {
    return (
      <section className={styles.featuredSection}>
        <div className={styles.container}>
          <div className={styles.loadingWrapper}>
            <div className={styles.spinner}></div>
            <p>Loading featured products...</p>
          </div>
        </div>
      </section>
    );
  }

  // Error State
  if (error && products.length === 0) {
    return (
      <section className={styles.featuredSection}>
        <div className={styles.container}>
          <div className={styles.errorWrapper}>
            <span className={styles.errorIcon}>⚠️</span>
            <h3>Unable to load products</h3>
            <p>{error}</p>
            <button onClick={fetchProducts} className={styles.retryBtn}>
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.featuredSection}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <span className={styles.subtitle}>Featured Collection</span>
          <h2 className={styles.title}>
            Most Popular{' '}
            <span className={styles.gradientText}>Services</span>
          </h2>
          <p className={styles.description}>
            Discover our most requested services loved by thousands of customers
          </p>
        </div>

        {/* Category Tabs */}
        <div className={styles.tabsWrapper}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'all' ? styles.active : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Services
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'hair' ? styles.active : ''}`}
            onClick={() => setActiveTab('hair')}
          >
            💇 Hair Care
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'makeup' ? styles.active : ''}`}
            onClick={() => setActiveTab('makeup')}
          >
            💄 Makeup
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'skin' ? styles.active : ''}`}
            onClick={() => setActiveTab('skin')}
          >
            ✨ Skin Care
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'nails' ? styles.active : ''}`}
            onClick={() => setActiveTab('nails')}
          >
            💅 Nail Care
          </button>
        </div>

        {/* Products Grid */}
        <div className={styles.productsGrid}>
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id} 
              className={styles.productCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {product.discount && (
                <div className={styles.discountBadge}>
                  -{product.discount}
                </div>
              )}
              
              <div className={styles.imageWrapper}>
                <img 
                  src={product.image} 
                  alt={product.title}
                  className={styles.productImage}
                  loading="lazy"
                />
                <div className={styles.overlay}>
                  <button className={styles.quickViewBtn}>
                    Quick View
                  </button>
                </div>
                <div className={styles.iconBadge}>
                  <span>{product.icon}</span>
                </div>
              </div>

              <div className={styles.productInfo}>
                <div className={styles.rating}>
                  <div className={styles.stars}>
                    {'★'.repeat(Math.floor(product.rating))}
                    {'☆'.repeat(5 - Math.floor(product.rating))}
                  </div>
                  <span className={styles.reviews}>({product.reviews})</span>
                </div>

                <h3 className={styles.productTitle}>{product.title}</h3>
                <p className={styles.productDesc}>{product.description}</p>

                <div className={styles.priceSection}>
                  <div className={styles.priceWrapper}>
                    <span className={styles.currentPrice}>{product.price}</span>
                    <span className={styles.originalPrice}>{product.originalPrice}</span>
                  </div>
                  <button className={styles.bookBtn}>
                    Book Now
                    <svg viewBox="0 0 24 24" width="16" height="16">
                      <path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className={styles.viewAllWrapper}>
          <button className={styles.viewAllBtn}>
            View All Products
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}