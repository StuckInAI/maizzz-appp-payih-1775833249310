'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [cartCount] = useState(1);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🔴</span>
          <span className={styles.logoText}>maiz</span>
        </Link>
        <div className={styles.navRight}>
          <button className={styles.iconBtn} aria-label="Cart">
            <span className={styles.cartIcon}>🛒</span>
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </button>
          <button className={styles.iconBtn} aria-label="Profile">
            <span>👤</span>
          </button>
          <button className={styles.loginBtn}>Login</button>
        </div>
      </div>
    </nav>
  );
}
