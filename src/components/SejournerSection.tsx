import Link from 'next/link';
import styles from './SejournerSection.module.css';
import { useLanguage } from '@/context/LanguageContext';

export default function SejournerSection() {
  const { t } = useLanguage();

  const suites = [
    { 
      name: "SUITE OCEAN", 
      price: `${t('stay_from')} 250€${t('stay_night')}`, 
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      name: "SUITE NAOMI", 
      price: `${t('stay_from')} 450€${t('stay_night')}`, 
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      name: "BUNGALOW PRESTIGE", 
      price: `${t('stay_from')} 550€${t('stay_night')}`, 
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      name: "VILLA PRIVATIVE", 
      price: t('stay_request'), 
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80" 
    },
  ];

  return (
    <section id="sejourner" className={styles.section}>
      <div className="container">
        <div className={styles.topContent}>
          <div className={styles.textContent}>
            <h2 className={styles.title}>{t('stay_title_bold')}<br />{t('stay_title_light')}</h2>
            <p className={styles.description}>
              {t('stay_description')}
            </p>
            <Link href="#chambres" className={`btn ${styles.btn}`}>
              {t('stay_view_rooms')}
            </Link>
          </div>
          
          <div className={styles.featuredImageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80" 
              alt="Luxury Suite" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        <div className={styles.suiteGrid}>
          {suites.map((suite, index) => (
            <div key={index} className={styles.suiteCard}>
              <div className={styles.suiteImageWrapper}>
                <img 
                  src={suite.image} 
                  alt={suite.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                />
              </div>
              <div className={styles.suiteInfo}>
                <h3 className={styles.suiteName}>{suite.name}</h3>
                <p className={styles.suitePrice}>{suite.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
