import styles from './RestaurantPlatform.module.css';

export default function RestaurantPlatform() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Restaurateurs! Discover The World&apos;s Most Complete Restaurant Platform.</h2>
          <div className={styles.appBtns}>
            <button className={styles.appBtn}>🍎 App Store</button>
            <button className={styles.appBtn}>▶ Google Play</button>
          </div>
        </div>
        <div className={styles.imageWrapper}>
          <div className={styles.mockupPlaceholder}>
            <span>📱 Dashboard Preview</span>
          </div>
        </div>
      </div>
    </section>
  );
}
