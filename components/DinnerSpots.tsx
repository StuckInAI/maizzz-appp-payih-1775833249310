'use client';
import Link from 'next/link';
import styles from './DinnerSpots.module.css';
import { Restaurant } from '@/types';

const dinnerSpots: Restaurant[] = [
  { id: '1', name: 'Fuòco', cuisine: 'European & Italian Cuisine', rating: 4.5, reviews: 2389, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&q=80', tag: 'Sponsored' },
  { id: '2', name: 'Bistro Noir', cuisine: 'Asian & Middle Eastern', rating: 4.5, reviews: 2389, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&q=80', tag: 'Sold Out' },
  { id: '3', name: 'Eimoreto', cuisine: 'Bar & American Restaurant', rating: 4.5, reviews: 2389, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80', tag: 'Sponsored' },
  { id: '4', name: 'The Carnivore', cuisine: 'Steak Restaurant', rating: 4.5, reviews: 2389, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&q=80', tag: 'Sponsored' },
];

export default function DinnerSpots() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Dinner Spots</h2>
          <div className={styles.headerRight}>
            <a href="#" className={styles.viewAll}>View All</a>
            <button className={styles.arrowBtn}>{'<'}</button>
            <button className={styles.arrowBtn}>{'>'}</button>
          </div>
        </div>
        <div className={styles.grid}>
          {dinnerSpots.map((r) => (
            <div key={r.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                {r.tag && (
                  <span className={`${styles.tag} ${r.tag === 'Sold Out' ? styles.soldOut : ''}`}>{r.tag}</span>
                )}
                <img src={r.image} alt={r.name} className={styles.image} />
                <button className={styles.heartBtn}>♡</button>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.ratingRow}>
                  <span className={styles.stars}>★★★★☆</span>
                  <span className={styles.rating}>{r.rating}</span>
                  <span className={styles.reviews}>({r.reviews})</span>
                </div>
                <h3 className={styles.name}>{r.name}</h3>
                <p className={styles.cuisine}>{r.cuisine}</p>
                <div className={styles.btnRow}>
                  <Link href={`/restaurant/${r.id}`} className={styles.orderBtn}>Order Now</Link>
                  <Link href={`/restaurant/${r.id}/reserve`} className={styles.reserveBtn}>Reserve Table</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
