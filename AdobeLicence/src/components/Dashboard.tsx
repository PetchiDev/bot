import React, { useEffect, useRef } from 'react';
import { useNavigate } from '@tanstack/react-router';
import styles from './Dashboard.module.scss';
import Header from '../common/Header';
import type { User, PanelId } from '../types';
import { 
  ClipboardCheck, 
  Layers, 
  ShoppingCart, 
  Bot, 
  TrendingUp, 
  ArrowUpRight, 
  FileDown, 
  RotateCw, 
  Users 
} from 'lucide-react';
import gsap from 'gsap';

interface DashboardProps {
  user: User;
  onNavigate: (panel: PanelId) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const navigate = useNavigate();

  // GSAP animation refs
  const statsContainerRef = useRef<HTMLDivElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial states
    const statCards = statsContainerRef.current?.children || [];
    gsap.set(statCards, { y: 20, opacity: 0 });
    gsap.set([section1Ref.current, section2Ref.current, section3Ref.current, section4Ref.current], { y: 30, opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.6 } });
    tl.to(statCards, { y: 0, opacity: 1, stagger: 0.1 })
      .to(section1Ref.current, { y: 0, opacity: 1 }, '-=0.2')
      .to(section2Ref.current, { y: 0, opacity: 1 }, '-=0.3')
      .to([section3Ref.current, section4Ref.current], { y: 0, opacity: 1, stagger: 0.15 }, '-=0.3');
  }, []);

  const handleStartChat = () => {
    onNavigate('chat');
    navigate({ to: '/chat' });
  };

  return (
    <div className={styles.dashWrap}>
      <Header
        title="Dashboard"
        subtitle="Your Adobe licensing overview"
        user={user}
        orgLabel="Kryptos Technologies"
        showActiveBadge
      />

      {/* Stat cards */}
      <div className={styles.statsRow} ref={statsContainerRef}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <ClipboardCheck size={20} />
          </div>
          <div className={styles.statNum}>1</div>
          <div className={styles.statLabel}>Active Plan</div>
          <div className={`${styles.statMeta} ${styles.green}`}>
            <ArrowUpRight size={14} /> Creative Cloud All Apps
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Layers size={20} />
          </div>
          <div className={styles.statNum}>3</div>
          <div className={styles.statLabel}>Total Plans Reviewed</div>
          <div className={`${styles.statMeta} ${styles.blue}`}>
            CC · Acrobat · Sign
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <ShoppingCart size={20} />
          </div>
          <div className={styles.statNum}>1</div>
          <div className={styles.statLabel}>Total Orders</div>
          <div className={`${styles.statMeta} ${styles.green}`}>
            <ArrowUpRight size={14} /> Purchased 15 Jun 2026
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Bot size={20} />
          </div>
          <div className={styles.statNum}>4</div>
          <div className={styles.statLabel}>AI Sessions</div>
          <div className={`${styles.statMeta} ${styles.green}`}>
            <ArrowUpRight size={14} /> Last: 18 Jun 2026
          </div>
        </div>
      </div>

      {/* Licence Profile */}
      <div className={styles.dashSection} ref={section1Ref}>
        <div className={styles.dsHead}>
          <h2>Your Licence Profile</h2>
          <span className={styles.dsAction}>Edit details</span>
        </div>
        <div className={styles.tableContainer}>
          <table>
            <thead>
              <tr>
                <th>Field</th>
                <th>Detail</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className={styles.cellStrong}>Customer Type</span></td>
                <td>Existing Customer</td>
                <td><span className={`${styles.pill} ${styles.pillGreen}`}>Verified</span></td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Current Plan</span></td>
                <td>
                  <div className={styles.cellStrong}>Creative Cloud All Apps</div>
                  <div className={styles.cellSub}>Enterprise · 180 users</div>
                </td>
                <td><span className={`${styles.pill} ${styles.pillGreen}`}>Active</span></td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Current Spend</span></td>
                <td>$32,000 AUD / year</td>
                <td><span className={`${styles.pill} ${styles.pillOrange}`}>Review suggested</span></td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Organisation</span></td>
                <td>Kryptos Technologies</td>
                <td><span className={`${styles.pill} ${styles.pillBlue}`}>Enterprise</span></td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>User Environment</span></td>
                <td>Multiple teams using different Adobe products</td>
                <td>None</td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>User Profile</span></td>
                <td>Mixed users (PDF + Creative + Video)</td>
                <td>None</td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Review Reason</span></td>
                <td>Reduce software costs</td>
                <td>None</td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Licence Confidence</span></td>
                <td>Not confident</td>
                <td><span className={`${styles.pill} ${styles.pillOrange}`}>Needs review</span></td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Desired Outcome</span></td>
                <td>Cost savings analysis</td>
                <td>None</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Recommendation */}
      <div className={styles.dashSection} ref={section2Ref}>
        <div className={styles.dsHead}>
          <h2>AI Recommendation</h2>
          <span className={`${styles.pill} ${styles.pillGreen}`}>Purchased</span>
        </div>
        <div className={styles.tableContainer}>
          <table>
            <thead>
              <tr>
                <th>Plan</th>
                <th>Est. Cost</th>
                <th>Est. Savings</th>
                <th>Order Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className={styles.cellStrong}>CC All Apps Enterprise + Adobe Acrobat Pro</div>
                  <div className={styles.cellSub}>Optimised for 180-user mixed team</div>
                </td>
                <td><span className={styles.cellStrong}>$28,000/yr</span></td>
                <td><span className={styles.savingsText}>$4,000/yr</span></td>
                <td>15 Jun 2026</td>
                <td><span className={`${styles.pill} ${styles.pillGreen}`}>Purchased</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom row: Quick Actions + Licence Breakdown */}
      <div className={styles.bottomGrid}>
        {/* Quick Actions */}
        <div className={`${styles.dashSection} ${styles.noMargin}`} ref={section3Ref}>
          <div className={styles.dsHead}>
            <h2>Quick Actions</h2>
          </div>
          <div className={styles.qaGrid}>
            <div className={styles.qaItem} onClick={handleStartChat}>
              <div className={styles.qaIco} style={{ background: '#2e2528', color: 'var(--brand-hover)' }}>
                <Bot size={18} />
              </div>
              <div className={styles.qaLabel}>Start AI Chat</div>
              <div className={styles.qaSub}>Ask the advisor</div>
            </div>
            <div className={styles.qaItem}>
              <div className={styles.qaIco} style={{ background: 'var(--success-bg)', color: 'var(--success)' }}>
                <FileDown size={18} />
              </div>
              <div className={styles.qaLabel}>View Invoice</div>
              <div className={styles.qaSub}>Jun 2026</div>
            </div>
            <div className={styles.qaItem}>
              <div className={styles.qaIco} style={{ background: 'var(--info-bg)', color: 'var(--info)' }}>
                <RotateCw size={18} />
              </div>
              <div className={styles.qaLabel}>Renew Plan</div>
              <div className={styles.qaSub}>Due Jan 2027</div>
            </div>
            <div className={styles.qaItem}>
              <div className={styles.qaIco} style={{ background: 'var(--warning-bg)', color: 'var(--warning)' }}>
                <Users size={18} />
              </div>
              <div className={styles.qaLabel}>Manage Users</div>
              <div className={styles.qaSub}>180 active</div>
            </div>
          </div>
        </div>

        {/* Licence Breakdown */}
        <div className={`${styles.dashSection} ${styles.noMargin}`} ref={section4Ref}>
          <div className={styles.dsHead}>
            <h2>Licence Breakdown</h2>
            <span className={`${styles.pill} ${styles.pillGreen}`}>Optimised</span>
          </div>

          <div className={styles.lbRow}>
            <div className={styles.lbBarWrap}>
              <div className={styles.lbBarHead}>
                <span className={styles.lbBarTitle}>Creative Cloud All Apps</span>
                <span className={styles.lbBarValue}>120 users</span>
              </div>
              <div className={styles.lbTrack}>
                <div
                  className={styles.lbFill}
                  style={{ width: '67%', background: 'linear-gradient(90deg, #E8381A, #FF6B35)' }}
                />
              </div>
              <div className={styles.lbBarCaption}>Designers, developers, video editors</div>
            </div>
          </div>

          <div className={`${styles.lbRow} ${styles.lbRowSpaced}`}>
            <div className={styles.lbBarWrap}>
              <div className={styles.lbBarHead}>
                <span className={styles.lbBarTitle}>Acrobat Pro Only</span>
                <span className={styles.lbBarValue}>60 users</span>
              </div>
              <div className={styles.lbTrack}>
                <div
                  className={styles.lbFill}
                  style={{ width: '33%', background: 'linear-gradient(90deg, #2563EB, #60A5FA)' }}
                />
              </div>
              <div className={styles.lbBarCaption}>Document &amp; PDF workflow users</div>
            </div>
          </div>

          <div className={styles.lbFooter}>
            <span className={styles.lbFooterLabel}>Annual saving vs previous plan</span>
            <span className={styles.lbFooterValue}>
              <TrendingUp size={14} style={{ display: 'inline', marginRight: 4, verticalAlign: 'text-bottom' }} />
              $4,000 AUD
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
