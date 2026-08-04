import styles from './EvenementsSection.module.css';
import { useLanguage } from '@/context/LanguageContext';

type EvenementsSectionProps = {
  onOpenModal?: (type: 'BOOKING' | 'QUOTE', details: string) => void;
};

export default function EvenementsSection({ onOpenModal }: EvenementsSectionProps) {
  const { t } = useLanguage();

  const events = [
    { name: t('events_weddings'), icon: "💍" },
    { name: t('events_birthdays'), icon: "🎂" },
    { name: t('events_seminars'), icon: "💼" },
    { name: t('events_dinners'), icon: "🍽️" },
    { name: "SHOOTINGS", icon: "📸" },
  ];

  return (
    <section id="evenements" className={styles.section}>
      <div className={styles.background}>
        <img
          src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1920&q=80"
          alt="Événements Naomi Beach"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.textContent}>
          <h2 className={styles.title}>{t('events_title')}</h2>
          <p className={styles.description}>
            {t('events_description')}
          </p>
          <button 
            className={`btn ${styles.btn}`}
            onClick={() => onOpenModal && onOpenModal('QUOTE', 'Demande de devis pour un événement.')}
          >
            {t('events_request_quote')}
          </button>
        </div>

        <div className={styles.iconsRow}>
          {events.map((event, index) => (
            <div key={index} className={styles.iconItem}>
              <div className={styles.icon}>{event.icon}</div>
              <span className={styles.iconName}>{event.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
