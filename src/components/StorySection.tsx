import styles from './StorySection.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function StorySection() {
  const { t } = useLanguage();

  return (
    <section id="story" className={styles.section}>
      <div className={styles.background}>
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80" 
          alt="Naomi Story" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div className={styles.overlay}></div>
      </div>
      <div className={`container ${styles.content}`}>
        <div className={styles.textContent}>
          <h2 className={styles.title}>{t('history_title')}</h2>
          <p className={styles.paragraph}>
            {t('history_p1')}
          </p>
          <p className={styles.paragraph}>
            {t('history_p2')}
          </p>
          <div className={styles.signature}>Le Concept</div>
        </div>
      </div>
    </section>
  );
}
