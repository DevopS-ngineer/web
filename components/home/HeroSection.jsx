// components/home/HeroSection.jsx
'use client';
import React from 'react';
import Image from 'next/image';
import styles from './herosection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heartWrapper}>
          <div className={styles.contentWrapper}>
            {/* Left Side - Text Content */}
            <div className={styles.textContent}>
              <div className={styles.badge}>
                <span className={styles.badgeText}>✨ Welcome to our salon</span>
              </div>
              
              <h1 className={styles.title}>
                Beauty &
                <span className={styles.gradientText}> Elegance</span>
                <br />
                Redefined
              </h1>
              
              <p className={styles.description}>
                Experience the perfect blend of modern aesthetics and professional care. 
                Our premium services are designed to make you feel confident and beautiful.
              </p>
              
              <div className={styles.buttonGroup}>
                <button className={styles.primaryBtn}>
                 Book Appointment
                  <svg className={styles.btnIcon} viewBox="0 0 24 24" width="20" height="20">
                    <path fill="currentColor" d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
                
                <button className={styles.secondaryBtn}>
                  Learn More
                </button>
              </div>
              
              <div className={styles.stats}>
                <div className={styles.statItem}>
                  <h3>500+</h3>
                  <p>Happy Clients</p>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.statItem}>
                  <h3>10+</h3>
                  <p>Years Experience</p>
                </div>
                <div className={styles.statDivider}></div>
                <div className={styles.statItem}>
                  <h3>100%</h3>
                  <p>Satisfaction</p>
                </div>
              </div>
            </div>

            {/* Right Side - Large Hero Image */}
            <div className={styles.imageContent}>
              <div className={styles.imageFrame}>
                <div className={styles.prominentImageWrapper}>
                  <Image
                    src="/images/bridal.jpg"
                    alt="Luxury beauty and elegance"
                    className={styles.heroImage}
                    width={600}
                    height={600}
                    priority
                  />
                  <div className={styles.imageOverlay}>
                    <div className={styles.overlayContent}>
                      <span className={styles.overlayBadge}>Premium Quality</span>
                    </div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className={styles.floatingElement1}>
                  <span>⭐</span>
                </div>
                <div className={styles.floatingElement2}>
                  <span>💎</span>
                </div>
                <div className={styles.floatingElement3}>
                  <span>✨</span>
                </div>
                <div className={styles.floatingElement4}>
                  <span>💄</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}