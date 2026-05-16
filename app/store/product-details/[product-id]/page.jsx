
// app/store/product-details/[product-id]/page.jsx
'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export default function SingleProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params['product-id'];
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  // Fetch product data
  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/products/${productId}`);
      
      if (!response.ok) {
        throw new Error('Product not found');
      }
      
      const data = await response.json();
      setProduct(data.product);
      
      // Fetch related products
      const relatedResponse = await fetch(`/api/products?category=${data.product.category}`);
      const relatedData = await relatedResponse.json();
      setRelatedProducts(relatedData.products.filter(p => p.id !== data.product.id).slice(0, 3));
      
      setLoading(false);
    } catch (err) {
      console.error('Error fetching product:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select date and time');
      return;
    }
    
    // Here you can send booking to your backend
    const bookingData = {
      productId: product.id,
      productName: product.name,
      date: selectedDate,
      time: selectedTime,
      price: product.price
    };
    
    console.log('Booking data:', bookingData);
    alert(`✓ Booking confirmed!\nService: ${product.name}\nDate: ${selectedDate}\nTime: ${selectedTime}\nWe'll contact you soon!`);
    
    setShowBookingForm(false);
    setSelectedDate('');
    setSelectedTime('');
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading service details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className={styles.errorContainer}>
        <span className={styles.errorIcon}>😕</span>
        <h2>Service Not Found</h2>
        <p>The service you're looking for doesn't exist or has been removed.</p>
        <button onClick={() => router.push('/store/product-details')} className={styles.backBtn}>
          Browse All Services
        </button>
      </div>
    );
  }

  return (
    <div className={styles.productDetailPage}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/store/product-details">Services</Link>
          <span>/</span>
          <span className={styles.current}>{product.name}</span>
        </div>

        {/* Product Main Section */}
        <div className={styles.productMain}>
          <div className={styles.imageGallery}>
            <div className={styles.mainImage}>
              <img src={product.images[0]} alt={product.name} />
              {product.discount && (
                <div className={styles.discountBadge}>{product.discount}</div>
              )}
              {product.isPopular && (
                <div className={styles.popularBadge}>🔥 Most Popular</div>
              )}
            </div>
          </div>

          <div className={styles.productInfo}>
            <span className={styles.category}>{product.category}</span>
            <h1 className={styles.productTitle}>{product.name}</h1>
            
            <div className={styles.ratingSection}>
              <div className={styles.stars}>
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
              </div>
              <span className={styles.reviewCount}>({product.reviews} reviews)</span>
            </div>

            <div className={styles.priceSection}>
              <span className={styles.currentPrice}>${product.price}</span>
              <span className={styles.originalPrice}>${product.originalPrice}</span>
              <span className={styles.saveAmount}>
                Save ${product.originalPrice - product.price}
              </span>
            </div>

            <p className={styles.fullDescription}>{product.fullDescription}</p>

            <div className={styles.durationBox}>
              <span>⏱️ Duration: {product.duration}</span>
            </div>

            {!showBookingForm ? (
              <button 
                className={styles.bookNowBtn}
                onClick={() => setShowBookingForm(true)}
              >
                Book Appointment Now
              </button>
            ) : (
              <div className={styles.bookingForm}>
                <h3>Book Your Appointment</h3>
                <label>Select Date</label>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
                <label>Select Time</label>
                <div className={styles.timeSlots}>
                  {product.availableTimeSlots.map((slot) => (
                    <button
                      key={slot}
                      className={`${styles.timeSlot} ${selectedTime === slot ? styles.selected : ''}`}
                      onClick={() => setSelectedTime(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                <div className={styles.formActions}>
                  <button onClick={handleBooking} className={styles.confirmBtn}>
                    Confirm Booking
                  </button>
                  <button 
                    onClick={() => setShowBookingForm(false)} 
                    className={styles.cancelBtn}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className={styles.contactInfo}>
              <p>📞 Questions? Call us: +92 300 1234567</p>
              <p>✉️ Email: info@gradientflow.com</p>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className={styles.benefitsSection}>
          <h2>Why Choose This Service?</h2>
          <div className={styles.benefitsGrid}>
            {product.benefits.map((benefit, index) => (
              <div key={index} className={styles.benefitCard}>
                <span className={styles.benefitIcon}>✅</span>
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What's Included Section */}
        <div className={styles.includesSection}>
          <h2>What's Included?</h2>
          <div className={styles.includesGrid}>
            {product.includes.map((item, index) => (
              <div key={index} className={styles.includeItem}>
                <span>✨</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Services Section */}
        {relatedProducts.length > 0 && (
          <div className={styles.relatedSection}>
            <h2>You Might Also Like</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((related) => (
                <Link 
                  href={`/store/product-details/${related.id}`} 
                  key={related.id}
                  className={styles.relatedCard}
                >
                  <img src={related.images[0]} alt={related.name} />
                  <div className={styles.relatedInfo}>
                    <h4>{related.name}</h4>
                    <p>${related.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}