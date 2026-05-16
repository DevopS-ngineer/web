// app/online-appointment/page.jsx
'use client';
import React, { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function AppointmentPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    address: '',
    date: '',
    time: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [user, setUser] = useState(null);

  // Services list
  const services = [
    'Hair Styling',
    'Bridal Makeup',
    'Facial Treatment',
    'Manicure & Pedicure',
    'Hair Color',
    'Massage Therapy',
    'Waxing',
    'Nail Art'
  ];

  // Time slots
  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', 
    '1:00 PM', '2:00 PM', '3:00 PM', 
    '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  // Simulate logged in user (in real app, get from auth context)
  useEffect(() => {
    // Get user from localStorage or auth context
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData);
      setFormData(prev => ({ ...prev, name: userData.name, email: userData.email }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.service || 
        !formData.date || !formData.time) {
      alert('Please fill all required fields!');
      return;
    }

    // Save appointment to localStorage (in real app, send to API)
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const newAppointment = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString()
    };
    appointments.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    // Show success message
    setIsSubmitted(true);
    
    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        service: '',
        address: '',
        date: '',
        time: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 2000);
  };

  return (
    <div className={styles.appointmentPage}>
      <div className={styles.container}>
        {/* Header Section */}
        <div className={styles.header}>
          <h1 className={styles.title}>
            Book Your
            <span className={styles.gradientText}> Appointment</span>
          </h1>
          <p className={styles.subtitle}>
            Experience luxury beauty care at your convenience
          </p>
        </div>

        {/* Main Form Card */}
        <div className={styles.formCard}>
          <div className={styles.formWrapper}>
            {/* Left Side - Form */}
            <div className={styles.formSide}>
              <div className={styles.formHeader}>
                <h2>Schedule Now</h2>
                <p>Fill in your details below</p>
              </div>

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <span className={styles.inputIcon}>👤</span>
                </div>

                <div className={styles.inputGroup}>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <span className={styles.inputIcon}>📧</span>
                </div>

                <div className={styles.inputGroup}>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  <span className={styles.inputIcon}>📱</span>
                </div>

                <div className={styles.inputGroup}>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Service *</option>
                    {services.map(service => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                  <span className={styles.inputIcon}>💇</span>
                </div>

                <div className={styles.inputGroup}>
                  <input
                    type="text"
                    name="address"
                    placeholder="Your Address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                  <span className={styles.inputIcon}>📍</span>
                </div>

                <div className={styles.row}>
                  <div className={styles.inputGroup}>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                    <span className={styles.inputIcon}>📅</span>
                  </div>

                  <div className={styles.inputGroup}>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Time *</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                    <span className={styles.inputIcon}>⏰</span>
                  </div>
                </div>

                <div className={styles.inputGroup}>
                  <textarea
                    name="message"
                    placeholder="Special Requests (Optional)"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                  />
                  <span className={styles.inputIcon}>💬</span>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  {isSubmitted ? '✓ Appointment Booked!' : 'Confirm Appointment'}
                </button>

                {isSubmitted && (
                  <div className={styles.successMessage}>
                    ✨ Appointment confirmed! We'll contact you soon.
                  </div>
                )}
              </form>
            </div>

            {/* Right Side - Info */}
            <div className={styles.infoSide}>
              <div className={styles.infoContent}>
                <div className={styles.infoIcon}>💎</div>
                <h3>Why Book With Us?</h3>
                <ul className={styles.benefitsList}>
                  <li>✓ Expert Professionals</li>
                  <li>✓ Premium Products</li>
                  <li>✓ Flexible Timing</li>
                  <li>✓ Best Price Guarantee</li>
                  <li>✓ 100% Satisfaction</li>
                </ul>

                <div className={styles.contactInfo}>
                  <h4>Need Help?</h4>
                  <p>📞 +92 300 1234567</p>
                  <p>✉️ info@gradientflow.com</p>
                </div>

                <div className={styles.workingHours}>
                  <h4>Working Hours</h4>
                  <p>Mon - Sat: 10:00 AM - 8:00 PM</p>
                  <p>Sunday: 12:00 PM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}