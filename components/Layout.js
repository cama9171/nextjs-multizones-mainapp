import React from 'react';
import { useRouter } from 'next/router';
import styles from './Layout.module.css';

export default function Layout({ children }) {
  const router = useRouter();
  const { pathname } = router;

  return (
    <div className={styles.dashboard}>
      <nav className={styles.navPanel}>
        <h2>My Dashboard</h2>
        <ul>
          <li>
            <a href="/" className={pathname === '/' ? styles.active : ''}>
              Home
            </a>
          </li>
          <li>
            <a href="/analytics" className={pathname.startsWith('/analytics') ? styles.active : ''}>
              Analytics
            </a>
          </li>
        </ul>
      </nav>
      <main className={styles.contentPanel}>
        {children}
      </main>
    </div>
  );
}