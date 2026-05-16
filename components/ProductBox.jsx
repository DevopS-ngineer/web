// components/productBox.jsx
'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import styles from './productbox.module.css';

 export const services = [
  {
    id: 1,
    title: "Hair Styling",
    category: "Hair Care",
    price: "$49",
    originalPrice: "$89",
    duration: "1-2 hours",
    image: "images/twist.jpg",
    icon: "💇‍♀️",
    description: "Professional haircut & styling by expert stylists",
    rating: 4.8,
    reviews: 234,
    popular: true
  },
  {
    id: 2,
    title: "Makeup Artistry",
    category: "Makeup",
    price: "$79",
    originalPrice: "$129",
    duration: "2-3 hours",
    image: "images/bridal.jpg",
    icon: "💄",
    description: "Professional makeup for all occasions",
    rating: 4.9,
    reviews: 456,
    popular: true
  },
  {
    id: 3,
    title: "Facial Treatment",
    category: "Skin Care",
    price: "$59",
    originalPrice: "$99",
    duration: "1 hour",
    image: "images/girls.jpg",
    icon: "✨",
    description: "Organic facial with premium products",
    rating: 4.7,
    reviews: 189,
    popular: false
  },
  {
    id: 4,
    title: "Manicure & Pedicure",
    category: "Nail Care",
    price: "$45",
    originalPrice: "$75",
    duration: "1.5 hours",
    image: "images/pro.jpg",
    icon: "💅",
    description: "Complete nail care with gel polish",
    rating: 4.6,
    reviews: 312,
    popular: false
  },
  {
    id: 5,
    title: "Hair Color",
    category: "Hair Care",
    price: "$89",
    originalPrice: "$149",
    duration: "2-3 hours",
    image: "images/hair.jpg",
    icon: "🎨",
    description: "Professional hair coloring & highlights",
    rating: 4.8,
    reviews: 278,
    popular: true
  },
  {
    id: 6,
    title: "Bridal Package",
    category: "Packages",
    price: "$299",
    originalPrice: "$499",
    duration: "4-5 hours",
    image: "images/beautiful.jpg",
    icon: "👰",
    description: "Complete bridal makeup & hair package",
    rating: 5.0,
    reviews: 567,
    popular: true
  },
  {
    id: 7,
    title: "Waxing",
    category: "Body Care",
    price: "$35",
    originalPrice: "$55",
    duration: "45 mins",
    image: "images/waxing.jpg",
    icon: "🌸",
    description: "Painless waxing services",
    rating: 4.5,
    reviews: 145,
    popular: false
  },
  {
    id: 8,
    title: "Massage Therapy",
    category: "Wellness",
    price: "$69",
    originalPrice: "$109",
    duration: "1 hour",
    image: "images/pro.jpg",
    icon: "💆‍♀️",
    description: "Relaxing massage therapy session",
    rating: 4.9,
    reviews: 423,
    popular: true
  }
];

const categories = ["All", "Hair Care", "Makeup", "Skin Care", "Nail Care", "Packages", "Body Care", "Wellness"];

export default function ProductBox() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  const filteredServices = activeCategory === "All" 
    ? services 
    : services.filter(service => service.category === activeCategory);

  const handleBookNow = (serviceTitle) => {
    alert(`Booking request sent for ${serviceTitle}! We'll contact you soon.`);
    // You can replace this with actual booking logic
  };

  return (
    <section className={styles.productSection}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.sectionHeader}>
          <span className={styles.subtitle}>Our Premium Services</span>
          <h2 className={styles.title}>
            Experience Luxury &
            <span className={styles.gradientText}> Elegance</span>
          </h2>
          <p className={styles.description}>
            Discover our wide range of professional beauty services tailored just for you
          </p>
        </div>

        {/* Category Filter */}
        <div className={styles.categoryWrapper}>
          <div className={styles.categorySlider}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.categoryBtn} ${activeCategory === category ? styles.active : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
                {activeCategory === category && <span className={styles.activeIndicator}></span>}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className={styles.productsGrid}>
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className={`${styles.productCard} ${service.popular ? styles.popular : ''}`}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {service.popular && (
                <div className={styles.popularBadge}>
                  <span>🔥 Most Popular</span>
                </div>
              )}
              
              <div className={styles.imageWrapper}>
                <img 
                  src={service.image} 
                  alt={service.title}
                  className={styles.productImage}
                  loading="lazy"
                />
                <div className={`${styles.overlay} ${hoveredId === service.id ? styles.showOverlay : ''}`}>
                  <button 
                    className={styles.quickViewBtn}
                    onClick={() => handleBookNow(service.title)}
                  >
                    Quick Book
                  </button>
                </div>
                <div className={styles.iconWrapper}>
                  <span className={styles.serviceIcon}>{service.icon}</span>
                </div>
              </div>

              <div className={styles.productInfo}>
                <div className={styles.category}>
                  <span>{service.category}</span>
                  <span className={styles.duration}>⏱️ {service.duration}</span>
                </div>
                
                <h3 className={styles.productTitle}>{service.title}</h3>
                <p className={styles.productDescription}>{service.description}</p>
                
                <div className={styles.rating}>
                  <div className={styles.stars}>
                    {'★'.repeat(Math.floor(service.rating))}
                    {'☆'.repeat(5 - Math.floor(service.rating))}
                  </div>
                  <span className={styles.reviewCount}>({service.reviews} reviews)</span>
                </div>

                <div className={styles.priceSection}>
                  <div className={styles.priceWrapper}>
                    <span className={styles.price}>{service.price}</span>
                    <span className={styles.originalPrice}>{service.originalPrice}</span>
                  </div>
                  <button 
                    className={styles.bookBtn}
                    onClick={() => handleBookNow(service.title)}
                  >
                    Book Now
                    <svg className={styles.bookIcon} viewBox="0 0 24 24" width="16" height="16">
                      <path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className={styles.viewMoreWrapper}>
          <button className={styles.viewMoreBtn}>
            View All Services
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}