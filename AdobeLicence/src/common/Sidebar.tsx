import React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import styles from './Sidebar.module.scss';
import { PanelId } from '../types';
import { 
  LayoutDashboard, 
  MessageSquare, 
  LogOut, 
  Compass, 
  Check 
} from 'lucide-react';

interface SidebarProps {
  activePanel: PanelId;
  onNavigate: (panel: PanelId) => void;
  onSignOut: () => void;
}

interface StepItem {
  id: string;
  label: string;
  state: 'done' | 'current' | 'upcoming';
  stepNumber: number;
}

const STEPS: StepItem[] = [
  { id: 'requirements', label: 'Requirements', state: 'done', stepNumber: 1 },
  { id: 'selectplan', label: 'Select Plan', state: 'done', stepNumber: 2 },
  { id: 'checkout', label: 'Checkout', state: 'current', stepNumber: 3 },
  { id: 'invoice', label: 'Invoice', state: 'upcoming', stepNumber: 4 },
  { id: 'activation', label: 'Activation', state: 'upcoming', stepNumber: 5 },
];

const Sidebar: React.FC<SidebarProps> = ({ activePanel, onNavigate, onSignOut }) => {
  const navigate = useNavigate();

  const handleSignOutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSignOut();
    navigate({ to: '/' });
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarTop}>
        <div className={styles.sidebarBrand}>
          <div className={styles.sidebarBrandIcon}>
            <Compass size={20} />
          </div>
          <div>
            <div className={styles.sidebarBrandName}>Adobe Advisor</div>
            <div className={styles.sidebarBrandSub}>Powered by Verto AI</div>
          </div>
        </div>
      </div>

      <nav className={styles.sidebarNav}>
        <div className={styles.sectionLabel}>Journey</div>

        {/* 1. Dashboard Link */}
        <Link
          to="/dashboard"
          className={`${styles.navItem} ${activePanel === 'dashboard' ? styles.active : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        {/* Purchase steps */}
        {STEPS.map((step) => (
          <div
            key={step.id}
            className={`${styles.navItem} ${styles.navStep} ${
              step.state === 'done' ? styles.done : step.state === 'current' ? styles.current : ''
            }`}
          >
            <span className={styles.stepDot}>
              {step.state === 'done' ? (
                <Check size={10} strokeWidth={3} />
              ) : (
                step.stepNumber
              )}
            </span>
            {step.label}
          </div>
        ))}

        {/* AI Chat Link */}
        <Link
          to="/chat"
          className={`${styles.navItem} ${activePanel === 'chat' ? styles.active : ''}`}
          style={{ marginTop: 4 }}
          onClick={() => onNavigate('chat')}
        >
          <MessageSquare size={18} />
          AI Advisor Chat
        </Link>

        {/* Sign out */}
        <button 
          className={`${styles.navItem} ${styles.navSignout}`} 
          style={{ marginTop: 'auto' }} 
          onClick={handleSignOutClick}
        >
          <LogOut size={18} />
          Sign out
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
