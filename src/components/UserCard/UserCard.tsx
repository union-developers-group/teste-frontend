import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import type { User } from '../../types/user';
import styles from './UserCard.module.scss';

interface UserCardProps {
  user: User;
  index: number;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function UserCard({ user, index }: UserCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      className={styles.row}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.03 }}
      onClick={() => navigate(`/user/${user.login.uuid}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') navigate(`/user/${user.login.uuid}`);
      }}
    >
      <span>{index + 1}</span>
      <img
        className={styles.avatarThumb}
        src={user.picture.thumbnail}
        alt={`${user.name.first} ${user.name.last}`}
      />
      <span>{user.name.first}</span>
      <span className={styles.hideMobile}>{user.name.last}</span>
      <span className={styles.hideMobile}>{user.name.title}</span>
      <span className={styles.hideMobile}>{formatDate(user.dob.date)}</span>
      <span className={styles.hideMobile}>{user.dob.age}</span>
      <span className={styles.hideMobile}>
        <span className={styles.viewLink}>View profile</span>
      </span>
    </motion.div>
  );
}
