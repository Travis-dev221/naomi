"use client";

import { useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";

import UniversSection from "@/components/UniversSection";
import SejournerSection from "@/components/SejournerSection";
import EvenementsSection from "@/components/EvenementsSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import GalerieSection from "@/components/GalerieSection";
import StorySection from "@/components/StorySection";
import ContactSection from "@/components/ContactSection";
import BookingModal from "@/components/BookingModal";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'BOOKING' | 'QUOTE'>('BOOKING');
  const [modalDetails, setModalDetails] = useState('');
  
  const { t } = useLanguage();

  const handleOpenModal = (type: 'BOOKING' | 'QUOTE', details: string) => {
    setModalType(type);
    setModalDetails(details);
    setModalOpen(true);
  };

  return (
    <div className={styles.page}>
      {/* 1. LANDING PAGE HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <img
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1920&q=80"
            alt="Naomi Beach Villa Pool at Night"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div className={styles.heroOverlay}></div>
        </div>

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>NAOMI BEACH</h1>
          <h2 className={styles.heroSubtitle}>{t('hero_subtitle')}</h2>
          <p className={styles.heroDescription}>
            {t('hero_desc')}
          </p>
          
          <Link href="#univers" className={styles.enterBtn}>
            {t('hero_enter')}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* 2. CHOISISSEZ VOTRE UNIVERS */}
      <UniversSection />

      {/* 3. SÉJOURNER */}
      <SejournerSection />

      {/* 4. ÉVÉNEMENTS */}
      <EvenementsSection onOpenModal={handleOpenModal} />

      {/* 5. EXPÉRIENCES */}
      <ExperiencesSection />

      {/* 6. GALERIE */}
      <GalerieSection />

      {/* 7. NAOMI STORY */}
      <StorySection />

      {/* 8. CONTACT */}
      <ContactSection onOpenModal={handleOpenModal} />

      <BookingModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        type={modalType} 
        defaultDetails={modalDetails} 
      />
    </div>
  );
}
