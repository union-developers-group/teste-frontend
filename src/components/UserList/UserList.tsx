import type { User } from '../../types/user';
import { UserCard } from '../UserCard/UserCard';
import styles from './UserList.module.scss';

interface UserListProps {
  users: User[];
  isLoading: boolean;
  isError: boolean;
}

export function UserList({ users, isLoading, isError }: UserListProps) {
  if (isLoading) {
    return (
      <div className={styles.card}>
        <div className={styles.loading}>Loading users...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={styles.card}>
        <div className={styles.error}>Error loading users. Please try again.</div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className={styles.card}>
        <div className={styles.notFound}>
          <div className={styles.notFoundTitle}>Nenhum resultado encontrado</div>
          <div className={styles.notFoundSubtitle}>
            Tente novamente utilizando outro termo
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.headerRow}>
        <span>ID</span>
        <span></span>
        <span>First Name</span>
        <span className={styles.hideMobile}>Last Name</span>
        <span className={styles.hideMobile}>Title</span>
        <span className={styles.hideMobile}>Date</span>
        <span className={styles.hideMobile}>Age</span>
        <span className={styles.hideMobile}>Actions</span>
      </div>
      <div className={styles.body}>
        {users.map((user, index) => (
          <UserCard key={user.login.uuid} user={user} index={index} />
        ))}
      </div>
    </div>
  );
}
