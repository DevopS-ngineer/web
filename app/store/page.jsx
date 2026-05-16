// app/store/product-details/page.jsx
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function ProductsListingPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Categories for filtering
  const categories = [
    'all',
    'Hair Care',
    'Makeup',
    'Skin Care',
    'Nail Care',
    'Wellness'
  ];

  // Fetch products from API
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/products');
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data = await response.json();
      setProducts(data.products);
      setFilteredProducts(data.products);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  // Filter products when category or search changes
  useEffect(() => {
    let filtered = [...products];
    
    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
  }, [activeCategory, searchTerm, products]);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading amazing services...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <span className={styles.errorIcon}>⚠️</span>
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={fetchProducts} className={styles.retryBtn}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.productsPage}>
      <div className={styles.container}>
        {/* Hero Section */}
        <div className={styles.hero}>
          <h1 className={styles.title}>
            Our Premium
            <span className={styles.gradientText}> Services</span>
          </h1>
          <p className={styles.subtitle}>
            Discover our wide range of professional beauty services
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className={styles.filterSection}>
          <div className={styles.searchWrapper}>
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
            <span className={styles.searchIcon}>🔍</span>
          </div>

          <div className={styles.categoryWrapper}>
            {categories.map((category) => (
              <button
                key={category}
                className={`${styles.categoryBtn} ${activeCategory === category ? styles.active : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category === 'all' ? 'All Services' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className={styles.resultsCount}>
          <p>Showing {filteredProducts.length} of {products.length} services</p>
        </div>

        {/* Products Grid */}
        <div className={styles.productsGrid}>
          {filteredProducts.map((product, index) => (
            <Link 
              href={`/store/product-details/${product.id}`} 
              key={product.id}
              className={styles.productCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {product.discount && (
                <div className={styles.discountBadge}>
                  {product.discount}
                </div>
              )}
              
              {product.isPopular && (
                <div className={styles.popularBadge}>
                  🔥 Popular
                </div>
              )}
              
              <div className={styles.imageWrapper}>
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className={styles.productImage}
                />
                <div className={styles.iconOverlay}>
                  <span>{product.icon}</span>
                </div>
              </div>

              <div className={styles.productInfo}>
                <div className={styles.productHeader}>
                  <span className={styles.category}>{product.category}</span>
                  <div className={styles.rating}>
                    <span className={styles.stars}>★</span>
                    <span>{product.rating}</span>
                    <span className={styles.reviews}>({product.reviews})</span>
                  </div>
                </div>

                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.shortDesc}>{product.shortDescription}</p>

                <div className={styles.productFooter}>
                  <div className={styles.price}>
                    <span className={styles.currentPrice}>${product.price}</span>
                    <span className={styles.originalPrice}>${product.originalPrice}</span>
                  </div>
                  <div className={styles.duration}>
                    <span>⏱️ {product.duration}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className={styles.noResults}>
            <span>😕</span>
            <h3>No services found</h3>
            <p>Try adjusting your search or filter criteria</p>
            <button onClick={() => {
              setSearchTerm('');
              setActiveCategory('all');
            }} className={styles.clearBtn}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}