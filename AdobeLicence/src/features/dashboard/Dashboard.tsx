import React, { useEffect, useRef } from 'react';
import styles from './Dashboard.module.scss';
import Header from '../../components/common/Header/Header';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import type { PanelId } from '../../types';
import {
  Activity, Layers, ShoppingCart, Bot,
  Sparkles, FileText, RefreshCcw, Users, ChevronRight
} from 'lucide-react';
import gsap from 'gsap';
import { useQuery } from '@tanstack/react-query';
import { getUserJourneySteps } from '../../api/services/userService';

interface DashboardProps {
  onNavigate: (panel: PanelId) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const bentoGridRef = useRef<HTMLDivElement>(null);

  const { data: steps = [] } = useQuery({
    queryKey: ['journey-steps', user.email],
    queryFn: () => getUserJourneySteps(user.email),
    enabled: !!user.email,
  });

  const selectPlanStep = steps.find(s => s.id === 'selectplan');
  const spValue = selectPlanStep?.rawValue || '';

  let activePlanCount = 1;
  if (spValue === 'Yes') activePlanCount = 1;
  else if (spValue === 'EYes') activePlanCount = 2;

  useEffect(() => {
    if (bentoGridRef.current) {
      const cards = bentoGridRef.current.children;
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
      );
    }
  }, []);

  return (
    <div className={styles.dashWrap}>
      <Header
        title="Dashboard"
        subtitle="Your Verto licensing overview"
        orgLabel={user.company || 'Your Organisation'}
        showActiveBadge
      />

      <div className={styles.bentoGrid} ref={bentoGridRef}>

        {/* Main Profile Card (Spans multiple columns) */}
        <div className={`${styles.bentoCard} ${styles.colSpan2} ${styles.rowSpan2}`}>
          <div className={styles.dsHead}>
            <h2>Your Licence Profile</h2>
            <span className={styles.dsAction}>Edit details</span>
          </div>
          <table>
            <thead>
              <tr><th>Field</th><th>Detail</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><span className={styles.cellStrong}>Customer Type</span></td>
                <td>{user.customerType || 'Existing Customer'}</td>
                <td><span className={`${styles.pill} ${styles.pillGreen}`}>Verified</span></td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Current Plan</span></td>
                <td>
                  <div className={styles.cellStrong}>{user.selectPlan || 'Creative Cloud All Apps'}</div>
                  <div className={styles.cellSub}>Enterprise · 180 users</div>
                </td>
                <td><span className={`${styles.pill} ${styles.pillGreen}`}>{user.status || 'Active'}</span></td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Current Spend</span></td>
                <td>$32,000 AUD / year</td>
                <td><span className={`${styles.pill} ${styles.pillOrange}`}>Review suggested</span></td>
              </tr>
              <tr>
                <td><span className={styles.cellStrong}>Organisation</span></td>
                <td>{user.company}</td>
                <td><span className={`${styles.pill} ${styles.pillBlue}`}>Enterprise</span></td>
              </tr>
              {user.requirement && (
                <tr>
                  <td><span className={styles.cellStrong}>Requirement</span></td>
                  <td>{user.requirement}</td>
                  <td>—</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Small Stat Cards */}
        <div className={`${styles.bentoCard} ${styles.statCard} ${styles.statC1}`}>
          <div className={styles.statIcon}><Activity size={20} /></div>
          <div className={styles.statNum}>{activePlanCount}</div>
          <div className={styles.statLabel}>{activePlanCount > 1 ? 'Active Plans' : 'Active Plan'}</div>
          <div className={`${styles.statMeta} ${styles.green}`}>Creative Cloud All Apps</div>
        </div>

        <div className={`${styles.bentoCard} ${styles.statCard} ${styles.statC2}`}>
          <div className={styles.statIcon}><Layers size={20} /></div>
          <div className={styles.statNum}>3</div>
          <div className={styles.statLabel}>Plans Reviewed</div>
          <div className={`${styles.statMeta} ${styles.blue}`}>CC · Acrobat · Sign</div>
        </div>

        <div className={`${styles.bentoCard} ${styles.statCard} ${styles.statC3}`}>
          <div className={styles.statIcon}><ShoppingCart size={20} /></div>
          <div className={styles.statNum}>1</div>
          <div className={styles.statLabel}>Total Orders</div>
          <div className={`${styles.statMeta} ${styles.green}`}>Purchased 15 Jun 2026</div>
        </div>

        <div className={`${styles.bentoCard} ${styles.statCard} ${styles.statC4}`}>
          <div className={styles.statIcon}><Bot size={20} /></div>
          <div className={styles.statNum}>4</div>
          <div className={styles.statLabel}>AI Sessions</div>
          <div className={`${styles.statMeta} ${styles.green}`}>Last: 18 Jun 2026</div>
        </div>

        {/* AI Recommendation Card (Spans full width or large area) */}
        <div className={`${styles.bentoCard} ${styles.colSpanFull}`}>
          <div className={styles.dsHead}>
            <div className={styles.headGroup}>
              <Sparkles className={styles.iconBrand} size={18} />
              <h2>AI Recommendation</h2>
            </div>
            <span className={`${styles.pill} ${styles.pillGreen}`}>{user.activation || 'Purchased'}</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Plan</th><th>Est. Cost</th><th>Est. Savings</th><th>Order Date</th><th>Status</th>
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

        {/* Licence Breakdown */}
        <div className={`${styles.bentoCard} ${styles.colSpan2}`}>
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
                <div className={styles.lbFill} style={{ width: '67%', background: 'linear-gradient(90deg,#E8381A,#FF6B35)' }} />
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
                <div className={styles.lbFill} style={{ width: '33%', background: 'linear-gradient(90deg,#2563EB,#60A5FA)' }} />
              </div>
              <div className={styles.lbBarCaption}>Document &amp; PDF workflow users</div>
            </div>
          </div>
          <div className={styles.lbFooter}>
            <span className={styles.lbFooterLabel}>Annual saving vs previous plan</span>
            <span className={styles.lbFooterValue}>$4,000 AUD</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className={`${styles.bentoCard} ${styles.colSpan2}`}>
          <div className={styles.dsHead}><h2>Quick Actions</h2></div>
          <div className={styles.qaGrid}>
            <div className={styles.qaItem} onClick={() => onNavigate('chat')}>
              <div className={styles.qaIco} style={{ background: '#FFF3F0', color: '#E8381A' }}>
                <Bot size={20} />
              </div>
              <div className={styles.qaText}>
                <div className={styles.qaLabel}>Start AI Chat</div>
                <div className={styles.qaSub}>Ask the advisor</div>
              </div>
              <ChevronRight className={styles.qaArrow} size={16} />
            </div>

            <div className={styles.qaItem} onClick={() => navigate(ROUTES.CHAT)}>
              <div className={styles.qaIco} style={{ background: '#F0FDF4', color: '#16A34A' }}>
                <FileText size={20} />
              </div>
              <div className={styles.qaText}>
                <div className={styles.qaLabel}>View Invoice</div>
                <div className={styles.qaSub}>{user.invoice || 'Jun 2026'}</div>
              </div>
              <ChevronRight className={styles.qaArrow} size={16} />
            </div>

            <div className={styles.qaItem}>
              <div className={styles.qaIco} style={{ background: '#EFF6FF', color: '#2563EB' }}>
                <RefreshCcw size={20} />
              </div>
              <div className={styles.qaText}>
                <div className={styles.qaLabel}>Renew Plan</div>
                <div className={styles.qaSub}>Due Jan 2027</div>
              </div>
              <ChevronRight className={styles.qaArrow} size={16} />
            </div>

            <div className={styles.qaItem}>
              <div className={styles.qaIco} style={{ background: '#F5F3FF', color: '#7C3AED' }}>
                <Users size={20} />
              </div>
              <div className={styles.qaText}>
                <div className={styles.qaLabel}>Manage Users</div>
                <div className={styles.qaSub}>180 active</div>
              </div>
              <ChevronRight className={styles.qaArrow} size={16} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
