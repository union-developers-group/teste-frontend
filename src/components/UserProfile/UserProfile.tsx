import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import type { User } from '../../types/user';
import styles from './UserProfile.module.scss';

interface UserProfileProps {
  user: User | undefined;
  isLoading: boolean;
  isError: boolean;
}

type Tab = 'Info' | 'Location' | 'Login';

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function LocationMap({ address }: { address: string }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=14&output=embed`;

  return (
    <div className={styles.mapWrapper}>
      <iframe
        className={styles.mapIframe}
        src={src}
        title="User location map"
        loading="lazy"
      />
    </div>
  );
}

export function UserProfile({ user, isLoading, isError }: UserProfileProps) {
  const [activeTab, setActiveTab] = useState<Tab>('Info');

  if (isLoading) {
    return <div className={styles.loading}>Loading profile...</div>;
  }

  if (isError || !user) {
    return <div className={styles.error}>User not found.</div>;
  }

  const tabs: Tab[] = ['Info', 'Location', 'Login'];

  const renderFields = () => {
    switch (activeTab) {
      case 'Info':
        return (
          <div className={styles.fieldList}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>First Name</span>
              <span className={styles.fieldValue}>{user.name.first}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Last Name</span>
              <span className={styles.fieldValue}>{user.name.last}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Title</span>
              <span className={styles.fieldValue}>{user.name.title}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Date</span>
              <span className={styles.fieldValue}>{formatDate(user.dob.date)}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Age</span>
              <span className={styles.fieldValue}>{user.dob.age}</span>
            </div>
          </div>
        );
      case 'Location':
        return (
          <div className={styles.fieldList}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Street</span>
              <span className={styles.fieldValue}>
                {user.location.street.number} {user.location.street.name}
              </span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>City</span>
              <span className={styles.fieldValue}>{user.location.city}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>State</span>
              <span className={styles.fieldValue}>{user.location.state}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Country</span>
              <span className={styles.fieldValue}>{user.location.country}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Postcode</span>
              <span className={styles.fieldValue}>{user.location.postcode}</span>
            </div>
            <LocationMap
              address={`${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.country}`}
            />
          </div>
        );
      case 'Login':
        return (
          <div className={styles.fieldList}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Username</span>
              <span className={styles.fieldValue}>{user.login.username}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>UUID</span>
              <span className={styles.fieldValue}>{user.login.uuid}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Email</span>
              <span className={styles.fieldValue}>{user.email}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Phone</span>
              <span className={styles.fieldValue}>{user.phone}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Cell</span>
              <span className={styles.fieldValue}>{user.cell}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Gender</span>
              <span className={styles.fieldValue}>{user.gender}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Nationality</span>
              <span className={styles.fieldValue}>{user.nationality}</span>
            </div>
          </div>
        );
    }
  };

  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Link to="/" className={styles.backLink}>
        &larr; Back
      </Link>

      <div className={styles.card}>
        <div className={styles.avatarSection}>
          <img
            className={styles.avatar}
            src={user.picture.large}
            alt={`${user.name.first} ${user.name.last}`}
          />
          <div className={styles.name}>
            {user.name.first} {user.name.last}
          </div>
          <div className={styles.titleLabel}>{user.name.title}</div>
        </div>

        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {renderFields()}
      </div>
    </motion.div>
  );
}
