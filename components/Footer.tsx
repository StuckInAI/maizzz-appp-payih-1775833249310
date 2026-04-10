import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.col}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🔴</span>
            <span className={styles.logoText}>maiz</span>
          </div>
          <p className={styles.desc}>
            Maiz helps you find and order from any restaurant near you, explore their menus, and make reservations all in one place.
          </p>
        </div>
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Helpful Links</h4>
          <ul className={styles.linkList}>
            <li><a href="#">Reviews</a></li>
            <li><a href="#">Bookings</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4 className={styles.colTitle}>For Partners</h4>
          <ul className={styles.linkList}>
            <li><a href="#">For Profile</a></li>
            <li><a href="#">Restaurants</a></li>
            <li><a href="#">Add Listing</a></li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact Us</h4>
          <p className={styles.contactInfo}>Office address in Islamabad</p>
          <p className={styles.contactInfo}>+92 123 456 789</p>
          <p className={styles.contactInfo}>office@maiz.com.pk</p>
          <div className={styles.paymentIcons}>
            <span className={styles.payIcon}>💳</span>
            <span className={styles.payIcon}>🏦</span>
            <span className={styles.payIcon}>📱</span>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p className={styles.copy}>© Maiz 2024. All Rights Reserved.</p>
        <div className={styles.socialIcons}>
          <a href="#" className={styles.socialIcon}>📘</a>
          <a href="#" className={styles.socialIcon}>📸</a>
          <a href="#" className={styles.socialIcon}>🐦</a>
        </div>
      </div>
    </footer>
  );
}
