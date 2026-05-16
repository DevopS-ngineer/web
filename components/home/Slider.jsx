// components/home/Slider.jsx
'use client';
import React from 'react';
import styles from './slider.module.css';

// ProductBox se services data import karte hain
import { services } from '../ProductBox.jsx';

export default function Slider() {
  // Sirf makeup related services filter karte hain
  const makeupServices = services.filter(
    service => service.category === "Makeup" || service.category === "Hair Care"
  ).slice(0, 6); // 6 items for better sliding effect

  // Duplicate items for seamless loop
  const sliderItems = [...makeupServices, ...makeupServices, ...makeupServices];

  return (
    <section className={styles.sliderSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.subtitle}>Trending Now</span>
          <h2 className={styles.title}>
            Popular <span className={styles.gradientText}>Makeup</span> Products
          </h2>
        </div>

        {/* First Slider - Fast (Left to Right) */}
        <div className={styles.sliderWrapper}>
          <div className={`${styles.sliderTrack} ${styles.fastSlider}`}>
            {sliderItems.map((item, index) => (
              <div key={`fast-${item.id}-${index}`} className={styles.sliderCard}>
                <div className={styles.cardImage}>
                  <img src={item.image} alt={item.title} />
                  <span className={styles.cardIcon}>{item.icon}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Second Slider - Slow (Right to Left) */}
        <div className={styles.sliderWrapper}>
          <div className={`${styles.sliderTrack} ${styles.slowSlider}`}>
            {sliderItems.map((item, index) => (
              <div key={`slow-${item.id}-${index}`} className={styles.sliderCard}>
                <div className={styles.cardImage}>
                  <img src={item.image} alt={item.title} />
                  <span className={styles.cardIcon}>{item.icon}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Third Slider - Opposite Direction (Left to Right) */}
        <div className={styles.sliderWrapper}>
          <div className={`${styles.sliderTrack} ${styles.oppositeSlider}`}>
            {sliderItems.map((item, index) => (
              <div key={`opp-${item.id}-${index}`} className={styles.sliderCard}>
                <div className={styles.cardImage}>
                  <img src={item.image} alt={item.title} />
                  <span className={styles.cardIcon}>{item.icon}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}