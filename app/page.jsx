
// app/page.jsx
import styles from '../styles/header.module.css';
import HeroSection from '@/components/home/HeroSection';
import ProductBox from '@/components/ProductBox';


export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <HeroSection />
      {/* Product Box */}
      <ProductBox />

      
    </div>
  );
}