'use client';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <h1 className={styles.title}>Discover Restaurants, Order Food.<br />Reserve Tables.</h1>
        <p className={styles.subtitle}>Find Restaurants, Cuisines or Reserve Table Near You</p>
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Find Restaurants, Cuisines or Reserve Table Near You"
            className={styles.searchInput}
          />
          <button className={styles.searchBtn}>Search</button>
        </div>
      </div>
    </section>
  );
}
