import styles from './MaizSpotlight.module.css';

const spotlightItems = [
  { id: 1, title: 'Discover restaurants to love in Islamabad, All in One Place.', desc: 'Our favourite guide to places you will want to dine tonight — weekday night', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80' },
  { id: 2, title: 'Discover restaurants to love in Islamabad, All in One Place.', desc: 'Our favourite guide to places you will want to dine tonight', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&q=80' },
  { id: 3, title: 'Discover restaurants to love in Islamabad, All in One Place.', desc: 'Our favourite guide to places you will want to dine tonight', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80' },
  { id: 4, title: 'Discover restaurants to love in Islamabad, All in One Place.', desc: 'Our favourite guide to places you will want to dine tonight', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=80' },
];

export default function MaizSpotlight() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Maiz Spotlight</h2>
          <a href="#" className={styles.viewAll}>View All</a>
        </div>
        <div className={styles.layout}>
          <div className={styles.featured}>
            <img src={spotlightItems[0].image} alt={spotlightItems[0].title} className={styles.featuredImg} />
            <div className={styles.featuredOverlay}>
              <span className={styles.badge}>Maiz Spotlight</span>
              <h3 className={styles.featuredTitle}>{spotlightItems[0].title}</h3>
            </div>
          </div>
          <div className={styles.sideGrid}>
            {spotlightItems.slice(1).map((item) => (
              <div key={item.id} className={styles.sideCard}>
                <img src={item.image} alt={item.title} className={styles.sideImg} />
                <div className={styles.sideInfo}>
                  <span className={styles.sideBadge}>Maiz Spotlight</span>
                  <p className={styles.sideTitle}>{item.title}</p>
                  <p className={styles.sideDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
