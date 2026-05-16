// app/about/page.jsx
'use client';
import React from 'react';
import Slider from '@/components/home/Slider';
import styles from './page.module.css';

export default function AboutPage() {
  return (
    <>
    <div>
      <Slider />  
    </div>
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.badge}>About Us</span>
          <h1 className={styles.title}>
            Where Beauty Meets
            <span className={styles.gradientText}> Excellence</span>
          </h1>
          <p className={styles.description}>
            We are passionate about helping you look and feel your best through 
            premium beauty services and personalized care.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>
            <div className={styles.stat}>
              <h3>50k+</h3>
              <p>Happy Clients</p>
            </div>
            <div className={styles.stat}>
              <h3>100%</h3>
              <p>Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyContent}>
            <div className={styles.storyText}>
              <span className={styles.sectionSubtitle}>Our Journey</span>
              <h2 className={styles.sectionTitle}>
                The Story Behind
                <span className={styles.gradientText}> GradientFlow</span>
              </h2>
              <p>
                Founded in 2015, GradientFlow started with a simple mission - 
                to revolutionize the beauty industry with premium services and 
                personalized care.
              </p>
              <p>
                What began as a small salon has now grown into a trusted name 
                in beauty and wellness, serving thousands of satisfied clients.
              </p>
              <p>
                Our team of expert professionals is dedicated to providing 
                exceptional service using only the finest products and techniques.
              </p>
              <div className={styles.mission}>
                <h3>✨ Our Mission</h3>
                <p>
                  To empower individuals to look and feel their best through 
                  innovative beauty solutions and genuine care.
                </p>
              </div>
            </div>
            <div className={styles.storyImage}>
              <img 
                src="images/hair.jpg"
                alt="Our Salon"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={styles.features}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Why Choose Us</span>
            <h2 className={styles.sectionTitle}>
              What Makes Us
              <span className={styles.gradientText}> Different?</span>
            </h2>
            <p>Discover why thousands trust us for their beauty needs</p>
          </div>
          
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>💎</div>
              <h3>Premium Products</h3>
              <p>We use only high-quality, professional-grade products</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>👨‍🎨</div>
              <h3>Expert Team</h3>
              <p>Certified professionals with years of experience</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>✨</div>
              <h3>Modern Techniques</h3>
              <p>Latest trends and innovative beauty solutions</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🏆</div>
              <h3>Quality Assurance</h3>
              <p>100% satisfaction guaranteed on every service</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>🤝</div>
              <h3>Personalized Care</h3>
              <p>Tailored services to meet your unique needs</p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>⭐</div>
              <h3>5-Star Service</h3>
              <p>Exceptional customer service and support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.team}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Our Experts</span>
            <h2 className={styles.sectionTitle}>
              Meet Our Professional
              <span className={styles.gradientText}> Team</span>
            </h2>
            <p>Passionate experts dedicated to your beauty journey</p>
          </div>

          <div className={styles.teamGrid}>
            <div className={styles.teamCard}>
              <img src="images/team.jpg" alt="bridal" />
              <h3>Sarah Johnson</h3>
              <p className={styles.teamRole}>Senior Stylist</p>
              <div className={styles.teamDetails}>
                <span>⭐ 10+ years</span>
                <span>💇 Hair Styling</span>
              </div>
            </div>
            <div className={styles.teamCard}>
              <img src="images/ho.jpg" alt="Emily" />
              <h3>Emily Davis</h3>
              <p className={styles.teamRole}>Makeup Artist</p>
              <div className={styles.teamDetails}>
                <span>⭐ 8+ years</span>
                <span>💄 Bridal Makeup</span>
              </div>
            </div>
            <div className={styles.teamCard}>
              <img src="images/log.jpg" alt="Jessica" />
              <h3>Jessica Wilson</h3>
              <p className={styles.teamRole}>Skin Specialist</p>
              <div className={styles.teamDetails}>
                <span>⭐ 12+ years</span>
                <span>✨ Facial Treatments</span>
              </div>
            </div>
            <div className={styles.teamCard}>
              <img src="images/studio.jpg" alt="Michael" />
              <h3>Michael Brown</h3>
              <p className={styles.teamRole}>Nail Artist</p>
              <div className={styles.teamDetails}>
                <span>⭐ 6+ years</span>
                <span>💅 Nail Art</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2>Ready to Experience Luxury?</h2>
            <p>Book your appointment today and let us pamper you</p>
            <button className={styles.ctaButton}>Book Appointment</button>
          </div>
        </div>
      </section>
      
    </div>
  </>
  );
}