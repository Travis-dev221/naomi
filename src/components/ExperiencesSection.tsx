import Link from 'next/link';
import styles from './ExperiencesSection.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function ExperiencesSection() {
  const { t } = useLanguage();

  const experiences = [
    { 
      title: t('exp_restaurant'), 
      subtitle: t('exp_restaurant_desc'), 
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      title: t('exp_wellness'), 
      subtitle: t('exp_wellness_desc'), 
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      title: t('exp_activities'), 
      subtitle: t('exp_activities_desc'), 
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      title: t('exp_concierge'), 
      subtitle: t('exp_concierge_desc'), 
      image: "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?auto=format&fit=crop&w=600&q=80" 
    },
  ];

  return (
    <section id="experiences" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>{t('exp_title')}</h2>
          <p className={styles.subtitle}>{t('exp_subtitle')}</p>
        </div>

        <div className={styles.grid}>
          {experiences.map((exp, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                />
                <div className={styles.overlay}>
                  <h3 className={styles.cardTitle}>{exp.title}</h3>
                  <p className={styles.cardSubtitle}>{exp.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href="#experiences-all" className={`btn ${styles.btn}`}>
            {t('exp_discover_all')}
          </Link>
        </div>
      </div>
    </section>
  );
}
