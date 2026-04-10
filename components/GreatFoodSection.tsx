import styles from './GreatFoodSection.module.css';

const goingOnTop = [
  { id: 1, name: 'The Garden Park', cuisine: 'Fine Dining', rating: 4.5, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=80&q=80' },
  { id: 2, name: 'La Petite Kitchen', cuisine: 'French Cuisine', rating: 4.3, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&q=80' },
  { id: 3, name: 'Urban Feast', cuisine: 'American', rating: 4.1, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=80&q=80' },
  { id: 4, name: 'Saffron Palate', cuisine: 'Indian', rating: 4.4, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=80&q=80' },
];

const hotOnMaiz = [
  { id: 1, name: 'Royal Bites', cuisine: 'Pakistani', rating: 4.6, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&q=80' },
  { id: 2, name: 'Khichlung Pizza', cuisine: 'Italian', rating: 4.2, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=80&q=80' },
  { id: 3, name: 'Smokehouse', cuisine: 'BBQ', rating: 4.5, image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=80&q=80' },
  { id: 4, name: 'The Food District', cuisine: 'Fast Food', rating: 4.0, image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=80&q=80' },
];

const mostReviewed = [
  { id: 1, name: 'Numero Grill', cuisine: 'Steakhouse', rating: 4.8, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=80&q=80' },
  { id: 2, name: 'Spicebar Hot', cuisine: 'Spicy Asian', rating: 4.5, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=80&q=80' },
  { id: 3, name: 'The Daily Grind', cuisine: 'Cafe', rating: 4.3, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=80&q=80' },
  { id: 4, name: 'Colorado Cafe', cuisine: 'American', rating: 4.2, image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=80&q=80' },
];

interface ListItem {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  image: string;
}

function FoodList({ items, icon, label }: { items: ListItem[]; icon: string; label: string }) {
  return (
    <div className={styles.listCol}>
      <div className={styles.listHeader}>
        <span className={styles.listIcon}>{icon}</span>
        <span className={styles.listLabel}>{label}</span>
      </div>
      {items.map((item) => (
        <div key={item.id} className={styles.listItem}>
          <img src={item.image} alt={item.name} className={styles.listImg} />
          <div className={styles.listInfo}>
            <span className={styles.listName}>{item.name}</span>
            <span className={styles.listCuisine}>{item.cuisine}</span>
          </div>
          <div className={styles.listRight}>
            <span className={styles.listRating}>★ {item.rating}</span>
            <button className={styles.heartSmall}>♡</button>
          </div>
        </div>
      ))}
      <button className={styles.viewAllBtn}>View All</button>
    </div>
  );
}

export default function GreatFoodSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.mainTitle}>Great food is closer than you think</h2>
        <p className={styles.mainSubtitle}>Explore delicious cafes and order from Top-rated restaurants.</p>
        <div className={styles.columns}>
          <FoodList items={goingOnTop} icon="⚡" label="Going On Top" />
          <FoodList items={hotOnMaiz} icon="🔥" label="Hot On Maiz" />
          <FoodList items={mostReviewed} icon="⭐" label="Most Reviewed" />
        </div>
      </div>
    </section>
  );
}
