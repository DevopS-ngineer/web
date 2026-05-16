// app/salon/page.jsx
'use client';
import React from 'react';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import styles from './page.module.css';

export default function SalonPage() {
  const services = [
    { icon: "💇", name: "Hair Studio", desc: "Expert haircuts, styling, coloring & hair spa", image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg", features: ["Precision cuts", "Hair coloring", "Keratin treatment", "Hair spa"] },
    { icon: "💄", name: "Makeup Room", desc: "Professional makeup for bridal, parties & events", image: "https://images.pexels.com/photos/3419904/pexels-photo-3419904.jpeg", features: ["Bridal makeup", "Party makeup", "Airbrush makeup", "Makeup lessons"] },
    { icon: "💅", name: "Nail Studio", desc: "Luxury manicure & pedicure with art designs", image: "https://images.pexels.com/photos/3997286/pexels-photo-3997286.jpeg", features: ["Gel polish", "Nail art", "Spa manicure", "Nail extensions"] },
    { icon: "✨", name: "Skin Care Room", desc: "Advanced facials, cleansing & skin treatments", image: "https://images.pexels.com/photos/3757657/pexels-photo-3757657.jpeg", features: ["Deep cleansing", "Anti-aging", "Acne treatment", "Hydra facial"] },
    { icon: "💆", name: "Massage Studio", desc: "Relaxing massages for stress relief & wellness", image: "https://images.pexels.com/photos/4506101/pexels-photo-4506101.jpeg", features: ["Swedish massage", "Deep tissue", "Hot stone", "Aromatherapy"] },
    { icon: "👰", name: "Bridal Suite", desc: "Complete bridal package with trial & makeup", image: "https://images.pexels.com/photos/2310713/pexels-photo-2310713.jpeg", features: ["Trial session", "Bridal makeup", "Hairstyling", "Touch-up kit"] }
  ];

  return (
    <>
    <div>
        <FeaturedProducts />
        </div>
    <div className={styles.salonPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Explore Our <span className={styles.gradient}>Salon Studios</span></h1>
          <p>Step into luxury & professional care</p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, idx) => (
            <div key={idx} className={styles.serviceCard}>
              <div className={styles.imageWrapper}>
                <img src={service.image} alt={service.name} />
                <div className={styles.iconBadge}>{service.icon}</div>
              </div>
              <div className={styles.content}>
                <h3>{service.name}</h3>
                <p className={styles.desc}>{service.desc}</p>
                <div className={styles.features}>
                  {service.features.map((feature, i) => (
                    <span key={i} className={styles.featureTag}>✓ {feature}</span>
                  ))}
                </div>
                <button className={styles.bookBtn} onClick={() => window.location.href='/online-appointment'}>
                  Book This Service →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}