import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAppStore } from '../store/useAppStore';
import { authService } from '../api/services/authService';
import { mapAuthResponseToUser, type AuthResponse } from '../types';
import styles from './Auth.module.scss';
import {
  Compass,
  ArrowRight,
  AlertTriangle,
  Mail,
  User as UserIcon,
  Building,
  Lock,
} from 'lucide-react';
import gsap from 'gsap';

const Auth: React.FC = () => {
  const navigate = useNavigate();
  const { setUser, authError, setAuthError } = useAppStore();
  const [tab, setTab] = useState<'login' | 'register'>('login');

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regPass, setRegPass] = useState('');

  const [loading, setLoading] = useState(false);

  // GSAP Animation Refs
  const leftSideRef  = useRef<HTMLDivElement>(null);
  const rightSideRef = useRef<HTMLDivElement>(null);
  const brandRef     = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const statsRef     = useRef<HTMLDivElement>(null);
  const formBoxRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.set([brandRef.current, textGroupRef.current, statsRef.current], { opacity: 0, x: -30 });
    gsap.set(formBoxRef.current, { opacity: 0, scale: 0.9, y: 20 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } });
    tl.to(brandRef.current,     { opacity: 1, x: 0 })
      .to(textGroupRef.current, { opacity: 1, x: 0 }, '-=0.5')
      .to(statsRef.current,     { opacity: 1, x: 0 }, '-=0.5')
      .to(formBoxRef.current,   { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'back.out(1.2)' }, '-=0.6');
  }, []);

  /** Animate out and redirect to landing */
  const transitionOut = () => {
    gsap.to(rightSideRef.current, {
      opacity: 0,
      x: 50,
      duration: 0.5,
      onComplete: () => navigate({ to: '/landing' }),
    });
  };

  // ── Login ──────────────────────────────────────────────────────
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!loginEmail.trim() || !loginPass.trim()) {
      setAuthError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.login({
        userEmail: loginEmail.trim(),
        password:  loginPass.trim(),
      });

      setUser(mapAuthResponseToUser(response), response.id, response.companyId ?? 0);
      transitionOut();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Register ───────────────────────────────────────────────────
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!regName.trim() || !regEmail.trim() || !regCompany.trim() || !regPass.trim()) {
      setAuthError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.register({
        userName:    regName.trim(),
        userEmail:   regEmail.trim(),
        companyName: regCompany.trim(),
        password:    regPass.trim(),
      });

      setUser(mapAuthResponseToUser(response), response.id, response.companyId ?? 0);
      transitionOut();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Tab switch helper ──────────────────────────────────────────
  const switchTab = (t: 'login' | 'register') => {
    setTab(t);
    setAuthError(null);
  };

  return (
    <div className={styles.authWrap}>
      {/* Left branding panel */}
      <div className={styles.authLeft} ref={leftSideRef}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />

        <div className={styles.brand} ref={brandRef}>
          <div className={styles.brandIcon}>
            <Compass size={22} />
          </div>
          <span className={styles.brandName}>Verto AI</span>
        </div>

        <div className={styles.leftBody} ref={textGroupRef}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            AI-Powered Advisory
          </div>
          <h1 className={styles.h1}>
            Smarter Adobe
            <br />
            licensing starts
            <br />
            <em>here.</em>
          </h1>
          <p className={styles.p}>
            Our AI advisor analyses your current Adobe spend, maps your team roles, and
            recommends the perfect licensing strategy — with a clear savings breakdown.
          </p>
        </div>

        <div className={styles.stats} ref={statsRef}>
          <div className={styles.statItem}>
            <div className={styles.val}>$2.4M</div>
            <div className={styles.lbl}>Saved annually</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.val}>98%</div>
            <div className={styles.lbl}>Satisfaction</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.val}>1,200+</div>
            <div className={styles.lbl}>Organisations</div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className={styles.authRight} ref={rightSideRef}>
        <div className={styles.formBox} ref={formBoxRef}>
          <h2>Welcome to Verto</h2>
          <p className={styles.sub}>Sign in to your account or create a new one</p>

          <div className={styles.tabSwitch}>
            <button
              className={`${styles.tabBtn} ${tab === 'login' ? styles.active : ''}`}
              onClick={() => switchTab('login')}
            >
              Sign in
            </button>
            <button
              className={`${styles.tabBtn} ${tab === 'register' ? styles.active : ''}`}
              onClick={() => switchTab('register')}
            >
              Register
            </button>
          </div>

          {authError && (
            <div className={styles.errorBanner}>
              <AlertTriangle size={16} />
              <span>{authError}</span>
            </div>
          )}

          {/* ── Login Form ── */}
          {tab === 'login' && (
            <form className={styles.formPanel} onSubmit={handleLogin}>
              <div className={styles.field}>
                <label>
                  <Mail size={14} />
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@company.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  disabled={loading}
                  autoComplete="email"
                />
              </div>
              <div className={styles.field}>
                <label>
                  <Lock size={14} />
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  disabled={loading}
                  autoComplete="current-password"
                />
              </div>
              <button id="login-submit" type="submit" className={styles.btnPrimary} disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'} <ArrowRight size={16} />
              </button>
            </form>
          )}

          {/* ── Register Form ── */}
          {tab === 'register' && (
            <form className={styles.formPanel} onSubmit={handleRegister}>
              <div className={styles.field}>
                <label>
                  <UserIcon size={14} />
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  placeholder="Jane Smith"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  disabled={loading}
                  autoComplete="name"
                />
              </div>
              <div className={styles.field}>
                <label>
                  <Mail size={14} />
                  Work email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  placeholder="you@company.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  disabled={loading}
                  autoComplete="email"
                />
              </div>
              <div className={styles.field}>
                <label>
                  <Building size={14} />
                  Company
                </label>
                <input
                  id="reg-company"
                  type="text"
                  placeholder="Acme Corp"
                  value={regCompany}
                  onChange={(e) => setRegCompany(e.target.value)}
                  disabled={loading}
                  autoComplete="organization"
                />
              </div>
              <div className={styles.field}>
                <label>
                  <Lock size={14} />
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  placeholder="Min. 8 characters"
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  disabled={loading}
                  autoComplete="new-password"
                />
              </div>
              <button id="reg-submit" type="submit" className={styles.btnPrimary} disabled={loading}>
                {loading ? 'Creating account...' : 'Create account'} <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
