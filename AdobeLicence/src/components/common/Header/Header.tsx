import React, { useEffect, useRef } from 'react';
import styles from './Header.module.scss';
import { useAuthStore } from '../../../store/authStore';
import gsap from 'gsap';

interface HeaderProps {
  title: string;
  subtitle: string;
  orgLabel: string;
  showActiveBadge?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, orgLabel, showActiveBadge = true }) => {
  const user = useAuthStore((s) => s.user);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <div className={styles.topbar} ref={headerRef}>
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
