import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAppStore } from '../store/useAppStore';
import styles from './Landing.module.scss';
import { LandingView } from '../types';
import { 
  Compass, 
  ArrowRight, 
  ArrowLeft, 
  Palette, 
  TrendingUp, 
  Terminal,
  Activity
} from 'lucide-react';
import gsap from 'gsap';

const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { logout, setActivePanel } = useAppStore();
  const [view, setView] = useState<LandingView>('home');

  // Animation refs
  const headerRef = useRef<HTMLDivElement>(null);
  const heroLeftRef = useRef<HTMLDivElement>(null);
  const heroRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (view === 'home') {
      // Set initial
      gsap.set(headerRef.current, { y: -50, opacity: 0 });
      gsap.set(heroLeftRef.current?.children || [], { y: 30, opacity: 0 });
      gsap.set(heroRightRef.current, { scale: 0.95, opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } });
      tl.to(headerRef.current, { y: 0, opacity: 1 })
        .to(heroLeftRef.current?.children || [], { y: 0, opacity: 1, stagger: 0.1 }, '-=0.3')
        .to(heroRightRef.current, { scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.2)' }, '-=0.5');
    }
  }, [view]);

  const handleLaunchAdvisor = () => {
    setActivePanel('dashboard');
    navigate({ to: '/dashboard' });
  };

  const handleBackToLogin = () => {
    logout();
    navigate({ to: '/' });
  };

  return (
    <div className={styles.page}>
      <nav className={styles.nav} ref={headerRef}>
        <div className={styles.navBrand}>
          <div className={styles.navBrandIcon}>
            <Compass size={17} />
          </div>
          <span className={styles.navBrandName}>Verto AI</span>
        </div>

        <div className={styles.navLinks}>
          <a className={view === 'home' ? styles.active : ''} onClick={() => setView('home')}>
            Home
          </a>
          <a className={view === 'software' ? styles.active : ''} onClick={() => setView('software')}>
            Software
          </a>
          <a>Hardware</a>
          <a>Services</a>
          <a>Contact</a>
        </div>

        <div className={styles.navActions}>
          <button className={styles.btnNavGhost} onClick={handleBackToLogin}>
            <ArrowLeft size={14} /> Back to Login
          </button>
          <button className={styles.btnNavSolid} onClick={() => setView('software')}>
            Explore Software
          </button>
        </div>
      </nav>

      {view === 'home' && (
        <div className={styles.hero}>
          <div className={styles.heroLeft} ref={heroLeftRef}>
            <div className={styles.heroBadge}>
              <span className={styles.heroBadgeDot} />
              AI-Powered Advisory
            </div>
            <h1 className={styles.heroH1}>
              The smarter way to
              <br />
              manage <span>software</span>
              <br />
              <span>licences.</span>
            </h1>
            <p className={styles.heroP}>
              Verto's AI advisors analyse your current software spend and recommend the right
              plans — saving your business thousands every year.
            </p>
            <div className={styles.heroCta}>
              <button className={styles.btnHero} onClick={() => setView('software')}>
                Explore Software <ArrowRight size={16} />
              </button>
              <button className={styles.btnHeroOutline}>Book a Demo</button>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.hstat}>
                <div className={styles.val}>$2.4M</div>
                <div className={styles.lbl}>Saved for clients annually</div>
              </div>
              <div className={styles.hstat}>
                <div className={styles.val}>1,200+</div>
                <div className={styles.lbl}>Organisations advised</div>
              </div>
              <div className={styles.hstat}>
                <div className={styles.val}>34%</div>
                <div className={styles.lbl}>Avg. licence cost reduction</div>
              </div>
            </div>
          </div>

          <div className={styles.heroRight} ref={heroRightRef}>
            <div className={styles.heroCard}>
              <div className={styles.hcHead}>
                <span className={styles.hcTag}>Adobe</span>
                <span className={styles.hcLive}>
                  <span className={styles.hcLiveDot} />
                  AI Active
                </span>
              </div>
              <div className={styles.hcTitle}>Adobe License Advisor</div>
              <div className={styles.hcSub}>Enterprise recommendation · 180 users</div>

              <div className={styles.hcRow}>
                <span className={styles.hcKey}>Current plan</span>
                <span className={styles.hcVal}>Creative Cloud All Apps</span>
              </div>
              <div className={styles.hcRow}>
                <span className={styles.hcKey}>Current spend</span>
                <span className={styles.hcVal}>$32,000 AUD/yr</span>
              </div>
              <div className={styles.hcRow}>
                <span className={styles.hcKey}>Recommended</span>
                <span className={styles.hcVal}>CC Enterprise + Acrobat Pro</span>
              </div>
              <div className={styles.hcRow}>
                <span className={styles.hcKey}>New cost</span>
                <span className={styles.hcVal}>$28,000 AUD/yr</span>
              </div>

              <div className={styles.hcSaving}>
                <TrendingUp size={16} />
                <div>
                  <strong>Average saving: $4,000 AUD/year</strong>
                  <small>Based on your current team configuration</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {view === 'software' && (
        <div className={styles.softwareWrap}>
          <h1>Software Advisors</h1>
          <p>AI-powered licence advisors for the world's leading platforms — All prices in AUD</p>

          <div className={styles.filterRow}>
            <button className={`${styles.filterBtn} ${styles.active}`}>All</button>
            <button className={styles.filterBtn}>Adobe</button>
          </div>

          <div className={styles.swCard} onClick={handleLaunchAdvisor}>
            <div className={styles.swCardInner}>
              <div className={styles.swIcon}>
                <Palette size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <div className={styles.swTag}>Adobe</div>
                <div className={styles.swTitle}>Adobe License Advisor</div>
                <div className={styles.swDesc}>
                  Tell us what you currently pay for Adobe. Our AI advisor maps your team roles
                  and recommends the perfect Creative Cloud, Acrobat, or Sign plan — with a clear
                  savings breakdown and cost comparison.
                </div>
                <div className={styles.swFooter}>
                  <span className={styles.swPrice}>From $13.50 AUD / user / month</span>
                  <button
                    className={styles.btnLaunch}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLaunchAdvisor();
                    }}
                  >
                    Launch <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
            <div className={styles.swSaving}>
              <span>
                <TrendingUp size={14} /> Avg. saving: $4,200 AUD/year
              </span>
              <small>Based on 50-user teams switching from legacy plans</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Landing;
