import { Outlet, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTheme } from '../../contexts/ThemeContext';
import styles from './Layout.module.scss';

export function Layout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <button
        className={styles.toggleBtn}
        onClick={toggleTheme}
        aria-label="Toggle theme"
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link to="/">
            <span className={styles.logo}>Find People</span>
          </Link>
        </div>
      </header>
      <motion.main
        className={styles.main}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Outlet />
      </motion.main>
    </>
  );
}
