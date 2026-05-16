// components/Header.jsx
'use client';
import React, { useState } from 'react';
// components/Header.jsx
import styles from '../styles/header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        {/* Logo / Brand */}
        <div className={styles.logo}>
          <span className={styles.logoText}>OUR SALON</span>
        </div>

        {/* Desktop Navigation Links */}
        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.active : ''}`}>
          <li><a href="/" className={styles.navLink}>Home</a></li>
          <li><a href="about" className={styles.navLink}>About</a></li>
          <li><a href="salon" className={styles.navLink}>salon visit</a></li>
          <li><a href="online-appointment" className={styles.navLink}>Online Appointment</a></li>
        </ul>

        {/* Login Button */}
        <div className={styles.actions}>
          <button className={styles.loginBtn}>Login</button>
          
          {/* Mobile Menu Toggle Button */}
          <button 
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`}></span>
          </button>
        </div>
      </nav>
    </header>
  );
}


