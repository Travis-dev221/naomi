"use client";

import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const { language, setLanguage } = useLanguage();

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logoContainer}>
          <Link href="/" className={styles.logo}>
            <Image 
              src="/Naomi_beach.jpg" 
              alt="Naomi Beach Logo" 
              width={60} 
              height={60} 
              className={styles.logoImage}
            />
            <span className={styles.logoText}>NAOMI BEACH</span>
          </Link>
        </div>
        
        <div className={styles.actions}>
          <div className={styles.languages}>
            {(['FR', 'AN', 'ES', 'IT'] as const).map((lang) => (
              <button 
                key={lang}
                className={`${styles.langBtn} ${language === lang ? styles.active : ''}`}
                onClick={() => setLanguage(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
          
          <button className={styles.menuBtn} aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
