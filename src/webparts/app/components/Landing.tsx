import React, { useState } from 'react';
import styles from './Landing.module.scss';
import type { LandingView } from '../components/types';

interface LandingProps {
  onBackToLogin: () => void;
  onLaunchAdvisor: () => void;
}

const BrandIcon = () => (
  <svg viewBox="0 0 24 24" width={17} height={17}>
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

const Landing: React.FC<LandingProps> = ({ onBackToLogin, onLaunchAdvisor }) => {
  const [view, setView] = useState<LandingView>('home');

  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <div className={styles.navBrand}>
          <div className={styles.navBrandIcon}>
            <BrandIcon />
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
          <button className={styles.btnNavGhost} onClick={onBackToLogin}>
            ← Back to Login
          </button>
          <button className={styles.btnNavSolid} onClick={() => setView('software')}>
            Explore Software
          </button>
        </div>
      </nav>

      {view === 'home' && (
        <div>
          <div className={styles.hero}>
            <div className={styles.heroLeft}>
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
                  Explore Software →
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

            <div className={styles.heroRight}>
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
                  <span className={styles.hcSavingIco}>💰</span>
                  <div>
                    <strong>Average saving: $4,000 AUD/year</strong>
                    <small>Based on your current team configuration</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {view === 'software' && (
        <div>
          <div className={styles.softwareWrap}>
            <h1>Software Advisors</h1>
            <p>AI-powered licence advisors for the world's leading platforms — All prices in AUD</p>

            <div className={styles.filterRow}>
              <button className={`${styles.filterBtn} ${styles.active}`}>All</button>
              <button className={styles.filterBtn}>Adobe</button>
            </div>

            <div className={styles.swCard} onClick={onLaunchAdvisor}>
              <div className={styles.swCardInner}>
                <div className={styles.swIcon}>🎨</div>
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
                        onLaunchAdvisor();
                      }}
                    >
                      Launch →
                    </button>
                  </div>
                </div>
              </div>
              <div className={styles.swSaving}>
                <span>💰 Avg. saving: $4,200 AUD/year</span>
                <small>Based on 50-user teams switching from legacy plans</small>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Landing;