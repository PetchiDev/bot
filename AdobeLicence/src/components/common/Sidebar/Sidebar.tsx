import React, { useEffect, useRef } from 'react';
import styles from './Sidebar.module.scss';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';
import { ROUTES } from '../../../constants/routes';
import type { PanelId } from '../../../types';
import logo from '../../../assets/logo.png';
import { LayoutDashboard, MessageSquare, LogOut } from 'lucide-react';
import gsap from 'gsap';

interface SidebarProps {
  activePanel: PanelId;
  onNavigate: (panel: PanelId) => void;
}

interface StepItem {
  id: string;
  label: string;
  state: 'done' | 'current' | 'upcoming';
  stepNumber: number;
}

const STEPS: StepItem[] = [
  { id: 'requirements', label: 'Requirements', state: 'done',     stepNumber: 1 },
  { id: 'selectplan',   label: 'Select Plan',  state: 'done',     stepNumber: 2 },
  { id: 'checkout',     label: 'Checkout',     state: 'current',  stepNumber: 4 },
  { id: 'invoice',      label: 'Invoice',      state: 'upcoming', stepNumber: 5 },
  { id: 'activation',   label: 'Activation',   state: 'upcoming', stepNumber: 6 },
];

const Sidebar: React.FC<SidebarProps> = ({ activePanel, onNavigate }) => {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const sidebarRef = useRef<HTMLElement>(null);
  const navItemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // GSAP ease-in/ease-out entrance animation for sidebar items
    if (sidebarRef.current) {
      gsap.fromTo(
        sidebarRef.current,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
    }
    
    if (navItemsRef.current.length > 0) {
      gsap.fromTo(
        navItemsRef.current,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out', delay: 0.2 }
      );
    }
  }, []);

  const handleSignOut = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !navItemsRef.current.includes(el)) {
      navItemsRef.current.push(el);
    }
  };

  return (
    <aside className={styles.sidebar} ref={sidebarRef}>
      <div className={styles.sidebarTop}>
        <div className={styles.sidebarBrand}>
          <img src={logo} alt="Kryptos Logo" className={styles.sidebarBrandLogo} />
        </div>
      </div>

      <nav className={styles.sidebarNav}>
        <div className={styles.sectionLabel} ref={addToRefs}>Journey</div>

        <div
          id="nav-dashboard"
          ref={addToRefs}
          className={`${styles.navItem} ${activePanel === 'dashboard' ? styles.active : ''}`}
          onClick={() => onNavigate('dashboard')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('dashboard')}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </div>

        {STEPS.map((step) => (
          <div
            key={step.id}
            ref={addToRefs}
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

        <div
          id="nav-chat"
          ref={addToRefs}
          className={`${styles.navItem} ${activePanel === 'chat' ? styles.active : ''}`}
          style={{ marginTop: 12 }}
          onClick={() => onNavigate('chat')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate('chat')}
        >
          <MessageSquare size={18} />
          AI Advisor Chat
        </div>

        <div
          id="nav-signout"
          ref={addToRefs}
          className={`${styles.navItem} ${styles.navSignout}`}
          style={{ marginTop: 4 }}
          onClick={handleSignOut}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && handleSignOut()}
        >
          <LogOut size={18} />
          Sign out
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
