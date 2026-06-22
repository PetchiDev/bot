import React, { useEffect, useRef } from 'react';
import styles from './Sidebar.module.scss';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';
import { ROUTES } from '../../../constants/routes';
import type { PanelId } from '../../../types';
import logo from '../../../assets/logo.png';
import { LayoutDashboard, MessageSquare, LogOut, Loader2, Check, X } from 'lucide-react';
import gsap from 'gsap';
import { useQuery } from '@tanstack/react-query';
import { getUserJourneySteps } from '../../../api/services/userService';
import type { UserJourneyStep } from '../../../api/services/userService';

interface SidebarProps {
  activePanel: PanelId;
  onNavigate: (panel: PanelId) => void;
}

const StepBadge: React.FC<{ step: UserJourneyStep }> = ({ step }) => {
  if (step.state === 'done') {
    return (
      <span className={`${styles.stepDot} ${styles.stepDotDone}`}>
        <Check size={12} strokeWidth={3} />
      </span>
    );
  }
  if (step.state === 'red') {
    return (
      <span className={`${styles.stepDot} ${styles.stepDotRed}`}>
        <X size={12} strokeWidth={3} />
      </span>
    );
  }
  // upcoming / current
  return (
    <span className={`${styles.stepDot} ${step.state === 'current' ? styles.stepDotCurrent : ''}`}>
      {step.stepNumber}
    </span>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activePanel, onNavigate }) => {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const sidebarRef = useRef<HTMLElement>(null);
  const navItemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const { data: steps = [], isLoading } = useQuery({
    queryKey: ['journey-steps', user.email],
    queryFn: () => getUserJourneySteps(user.email),
    enabled: !!user.email,
    refetchInterval: 5000, // Sync with SharePoint changes every 5 seconds
  });

  useEffect(() => {
    if (sidebarRef.current) {
      gsap.fromTo(
        sidebarRef.current,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, []);

  useEffect(() => {
    // Re-animate step items once they load
    const items = navItemsRef.current.filter(Boolean);
    if (items.length > 0) {
      gsap.fromTo(
        items,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }
      );
    }
  }, [steps]);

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
          <img src={logo} alt="Verto Logo" className={styles.sidebarBrandLogo} />
        </div>
      </div>

      <nav className={styles.sidebarNav}>
        <div className={styles.sectionLabel} ref={addToRefs}>Journey</div>

        {/* Dashboard */}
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

        {/* Journey Steps */}
        {isLoading ? (
          <div className={styles.navItem} style={{ color: '#aaa', gap: 8 }}>
            <Loader2 size={16} className={styles.spinner} />
            Loading...
          </div>
        ) : (
          steps.map((step) => (
            <div
              key={step.id}
              ref={addToRefs}
              className={`${styles.navItem} ${styles.navStep} ${step.state === 'done'
                  ? styles.done
                  : step.state === 'red'
                    ? styles.stepRed
                    : step.state === 'current'
                      ? styles.current
                      : ''
                }`}
            >
              <StepBadge step={step} />
              {step.label}
            </div>
          ))
        )}

        {/* AI Chat */}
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

        {/* Sign out */}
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
