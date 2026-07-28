import { motion } from 'motion/react';
import styles from './SearchBar.module.scss';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <motion.div
      className={styles.searchWrapper}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <input
        className={styles.input}
        type="text"
        placeholder="Search people..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search people"
      />
    </motion.div>
  );
}
