// components/Footer.jsx
'use client';
import React from 'react';
import styles from '../styles/footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Real social media links (working)
  const socialLinks = {
    facebook: 'https://www.facebook.com/yourpage',
    twitter: 'https://twitter.com/yourprofile',
    instagram: 'https://www.instagram.com/yourprofile',
    whatsapp: 'https://wa.me/923001234567', // Replace with your WhatsApp number
  };

  // Function to handle WhatsApp click
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/923001234567', '_blank'); // Replace with your number
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Main Footer Content */}
        <div className={styles.footerContent}>
          {/* Brand Section */}
          <div className={styles.brandSection}>
            <h3 className={styles.brandName}>GradientFlow</h3>
            <p className={styles.brandDesc}>
              Creating beautiful digital experiences with modern design and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.linksSection}>
            <h4 className={styles.sectionTitle}>Quick Links</h4>
            <ul className={styles.linksList}>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">salon visit</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className={styles.linksSection}>
            <h4 className={styles.sectionTitle}>Our Services</h4>
            <ul className={styles.linksList}>
              <li><a href="#web-design">bridal makeup</a></li>
              <li><a href="#development">party make up</a></li>
              <li><a href="#appointment">hair cutting</a></li>
              <li><a href="#support">nail cut</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={styles.contactSection}>
            <h4 className={styles.sectionTitle}>Get in Touch</h4>
            <div className={styles.contactInfo}>
              <p>📧 info@gradientflow.com</p>
              <p>📞 +92 300 1234567</p>
              <p>📍 Karachi, Pakistan</p>
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className={styles.socialSection}>
          <div className={styles.socialLinks}>
            <a 
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIcon} ${styles.facebook}`}
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
              </svg>
              <span>Facebook</span>
            </a>
            
            <a 
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIcon} ${styles.twitter}`}
              aria-label="Twitter"
            >
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11 1C7.69 8.96 4.77 6.91 2.77 4.36c-.37.63-.58 1.37-.58 2.15 0 1.52.76 2.84 1.92 3.64-.7-.02-1.36-.21-1.94-.53 0 .02 0 .04 0 .06 0 2.13 1.5 3.91 3.49 4.31-.37.09-.76.13-1.16.13-.28 0-.55-.03-.82-.08.55 1.74 2.16 3 4.07 3.04-1.5 1.18-3.39 1.88-5.44 1.88-.35 0-.7-.02-1.05-.06 1.96 1.26 4.29 2 6.85 2 8.21 0 12.71-6.81 12.71-12.71 0-.19-.01-.38-.02-.57.85-.61 1.6-1.38 2.19-2.26z"/>
              </svg>
              <span>Twitter</span>
            </a>
            
            <a 
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIcon} ${styles.instagram}`}
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2zm-.2 2C5.8 4 4 5.8 4 7.8v8.4c0 2 1.8 3.8 3.8 3.8h8.4c2 0 3.8-1.8 3.8-3.8V7.8c0-2-1.8-3.8-3.8-3.8H7.6zm8.4 2c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zM12 7c2.8 0 5 2.2 5 5s-2.2 5-5 5-5-2.2-5-5 2.2-5 5-5zm0 2c-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3-1.3-3-3-3z"/>
              </svg>
              <span>Instagram</span>
            </a>
            
            <a 
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialIcon} ${styles.whatsapp}`}
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d="M16.75 13.96c.25.13.41.2.46.3.06.11.04.61-.21 1.18-.26.56-1.38 1.14-1.98 1.18-.52.04-.98.18-2.6-.51-2.04-.88-3.57-2.89-3.68-3.02-.11-.13-1.56-2.04-1.56-3.89 0-1.85.96-2.78 1.41-3.23.26-.26.56-.31.74-.31.18 0 .36 0 .52.09.14.07.27.25.41.46.31.45.64 1.1.87 1.6.09.21.12.41.03.59-.13.26-.19.39-.37.61-.16.2-.33.41-.48.62-.14.19-.29.4-.17.75.12.34.56 1.34 1.21 2.16.67.84 1.5 1.44 1.93 1.71.35.22.65.32.88.35.2.03.45-.07.63-.26.25-.25.79-.9 1.01-1.21.19-.27.39-.32.65-.19zM12 2C6.48 2 2 6.48 2 12c0 2.09.69 4.02 1.86 5.59L2.5 21.5l4.04-1.36C8.1 21.2 10.02 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Copyright Section */}
        <div className={styles.copyright}>
          <p>&copy; {currentYear} GradientFlow. All rights reserved.</p>
          <div className={styles.policyLinks}>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}