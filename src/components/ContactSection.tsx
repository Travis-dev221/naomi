import styles from './ContactSection.module.css';
import { useLanguage } from '@/context/LanguageContext';

type ContactSectionProps = {
  onOpenModal?: (type: 'BOOKING' | 'QUOTE', details: string) => void;
};

export default function ContactSection({ onOpenModal }: ContactSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.infoContent}>
          <h2 className={styles.title}>{t('contact_title')}</h2>
          
          <div className={styles.contactDetails}>
            <div className={styles.detailItem}>
              <span className={styles.icon}>📍</span>
              <p>Saly, Sénégal<br />{t('contact_water')}</p>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.icon}>📞</span>
              <p>+221 77 123 45 67</p>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.icon}>✉️</span>
              <p>contact@naomibeach.com</p>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.icon}>📷</span>
              <p>@naomibeach_villa</p>
            </div>
          </div>
          
          <button 
            className={`btn ${styles.btn}`}
            onClick={() => onOpenModal && onOpenModal('BOOKING', 'Demande de réservation générale.')}
          >
            {t('contact_book_now')}
          </button>
        </div>
        
        <div className={styles.mapWrapper}>
          {/* Using the image as a placeholder for the stylized map */}
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" 
            alt="Carte Naomi Beach" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3, filter: 'grayscale(100%) sepia(100%) hue-rotate(180deg) saturate(300%) brightness(0.5)' }}
          />
          <div className={styles.mapOverlay}>
            <div className={styles.mapMarker}>
              📍 NAOMI BEACH
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
