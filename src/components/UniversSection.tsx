import Link from 'next/link';
import styles from './UniversSection.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function UniversSection() {
  const { t } = useLanguage();

  const cards = [
    {
      title: t('univers_stay_title'),
      subtitle: t('univers_stay_subtitle'),
      image: "https://images.unsplash.com/photo-1618773928120-2c1411640858?auto=format&fit=crop&w=600&q=80",
      link: "#sejourner"
    },
    {
      title: t('univers_events_title'),
      subtitle: t('univers_events_subtitle'),
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
      link: "#evenements"
    },
    {
      title: t('univers_naomi_events_title'),
      subtitle: t('univers_naomi_events_subtitle'),
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
      link: "#experiences"
    }
  ];

  return (
    <section id="univers" className={styles.section}>
      <div className="container">
        <h2 className="section-title gold-text">{t('univers_title')}</h2>
        
        <div className={styles.grid}>
          {cards.map((card, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img 
                  src={card.image} 
                  alt={card.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardSubtitle}>{card.subtitle}</p>
                <Link href={card.link} className={`btn ${styles.cardBtn}`}>
                  {t('univers_discover')}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
