import styles from './DealsSection.module.css';

const deals = [
  {
    id: 1,
    title: 'Upto 40% off with categories! Order on Maiz from your favorite restaurants',
    bg: '#1a1a2e',
    color: '#fff',
  },
  {
    id: 2,
    title: 'Exclusive discount on every can and beverages when dined for just Rs. 899',
    bg: '#2d6a4f',
    color: '#fff',
  },
  {
    id: 3,
    title: 'Rs. 899 off when you order your first pizza online through maiz',
    bg: '#e53935',
    color: '#fff',
  },
  {
    id: 4,
    title: 'MaCornz matcha menu upto Rs. 899. Mo-Sat up to order through maiz',
    bg: '#4a90d9',
    color: '#fff',
  },
];

export default function DealsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Deals, Discounts & Partner Offers</h2>
          <a href="#" className={styles.viewAll}>View All</a>
        </div>
        <div className={styles.grid}>
          {deals.map((deal) => (
            <div key={deal.id} className={styles.card} style={{ background: deal.bg }}>
              <p className={styles.dealText} style={{ color: deal.color }}>{deal.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
