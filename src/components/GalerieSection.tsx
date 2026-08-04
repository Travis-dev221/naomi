import styles from './GalerieSection.module.css';

export default function GalerieSection() {
  const images = [
    "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1618773928120-2c1411640858?auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <section id="galerie" className={styles.section}>
      <div className={styles.grid}>
        {images.map((src, index) => (
          <div key={index} className={`${styles.imageWrapper} ${styles[`item${index + 1}`]}`}>
            <img 
              src={src}
              alt={`Galerie ${index + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
