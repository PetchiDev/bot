import React from 'react';
import styles from './Header.module.scss';
import type { User } from '../components/types';

interface HeaderProps {
  title: string;
  subtitle: string;
  user: User;
  orgLabel: string;
  showActiveBadge?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  user,
  orgLabel,
  showActiveBadge = true,
}) => {
  return (
    <div className={styles.topbar}>
      <div className={styles.topbarLeft}>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className={styles.topbarRight}>
        {showActiveBadge && (
          <div className={styles.activeBadge}>
            <span className={styles.activeDot} />
            Active plan
          </div>
        )}

        <div className={styles.userBadge}>
          <div className={styles.userAvatar}>{user.initials}</div>
          <div>
            <div className={styles.userName}>{user.name}</div>
            <div className={styles.userRole}>{orgLabel}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;