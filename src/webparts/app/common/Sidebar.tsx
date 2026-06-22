import React from 'react';
import styles from './Sidebar.module.scss';
import type { PanelId } from '../components/types';

interface SidebarProps {
  activePanel: PanelId;
  onNavigate: (panel: PanelId) => void;
  onSignOut: () => void;
}

const BrandMark: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size}>
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

const DashboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>
);

const SignOutIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
  </svg>
);

interface StepItem {
  id: string;
  label: string;
  state: 'done' | 'current' | 'upcoming';
  stepNumber: number;
}

const STEPS: StepItem[] = [
  { id: 'requirements', label: 'Requirements', state: 'done', stepNumber: 1 },
  { id: 'selectplan', label: 'Select Plan', state: 'done', stepNumber: 2 },
  { id: 'checkout', label: 'Checkout', state: 'current', stepNumber: 4 },
  { id: 'invoice', label: 'Invoice', state: 'upcoming', stepNumber: 5 },
  { id: 'activation', label: 'Activation', state: 'upcoming', stepNumber: 6 },
];

const Sidebar: React.FC<SidebarProps> = ({ activePanel, onNavigate, onSignOut }) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarTop}>
        <div className={styles.sidebarBrand}>
          <div className={styles.sidebarBrandIcon}>
            <BrandMark />
          </div>
          <div>
            <div className={styles.sidebarBrandName}>Adobe Advisor</div>
            <div className={styles.sidebarBrandSub}>Powered by Verto AI</div>
          </div>
        </div>
      </div>

      <nav className={styles.sidebarNav}>
        <div className={styles.sectionLabel}>Journey</div>

        {/* 1. Dashboard */}
        <div
          className={`${styles.navItem} ${activePanel === 'dashboard' ? styles.active : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          <DashboardIcon />
          Dashboard
        </div>

        {/* Purchase steps */}
        {STEPS.map((step) => (
          <div
            key={step.id}
            className={`${styles.navItem} ${styles.navStep} ${
              step.state === 'done' ? styles.done : step.state === 'current' ? styles.current : ''
            }`}
          >
            <span
              className={`${styles.stepDot} ${
                step.state === 'done' ? styles.stepDotDone : step.state === 'current' ? styles.stepDotCurrent : ''
              }`}
            >
              {step.state === 'done' ? '✓' : step.stepNumber}
            </span>
            {step.label}
          </div>
        ))}

        {/* AI Chat */}
        <div
          className={`${styles.navItem} ${activePanel === 'chat' ? styles.active : ''}`}
          style={{ marginTop: 4 }}
          onClick={() => onNavigate('chat')}
        >
          <ChatIcon />
          AI Advisor Chat
        </div>

        {/* Sign out */}
        <div className={`${styles.navItem} ${styles.navSignout}`} style={{ marginTop: 4 }} onClick={onSignOut}>
          <SignOutIcon />
          Sign out
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;