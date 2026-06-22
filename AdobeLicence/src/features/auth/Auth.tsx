import React, { useState, useEffect, useRef } from 'react';
import styles from './Auth.module.scss';
import { useLogin, useRegister } from '../../hooks/useAuth';
import logo from '../../assets/logo.png';
import { Mail, Lock, User, Building } from 'lucide-react';
import gsap from 'gsap';

const Auth: React.FC = () => {
  const [tab, setTab] = useState<'login' | 'register'>('login');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regPass, setRegPass] = useState('');
  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightFormRef = useRef<HTMLDivElement>(null);
  const formPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial page load animations
    const tl = gsap.timeline();
    
    if (leftPanelRef.current) {
      tl.fromTo(
        leftPanelRef.current.children,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
      );
    }
    
    if (rightFormRef.current) {
      gsap.fromTo(
        rightFormRef.current,
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
      );
    }
  }, []);

  useEffect(() => {
    // Tab switch transition animation
    if (formPanelRef.current) {
      gsap.fromTo(
        formPanelRef.current,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [tab]);

  const handleLogin = () => {
    if (!loginEmail.trim() || !loginPass.trim()) return;
    loginMutation.mutate({ userEmail: loginEmail.trim(), password: loginPass.trim() });
  };

  const handleRegister = () => {
    if (!regName.trim() || !regEmail.trim() || !regCompany.trim() || !regPass.trim()) return;
    registerMutation.mutate({
      userName: regName.trim(),
      userEmail: regEmail.trim(),
      password: regPass.trim(),
      companyName: regCompany.trim(),
    });
  };

  const errorMessage = loginMutation.error?.message ?? registerMutation.error?.message ?? null;
  const isLoading = loginMutation.isPending || registerMutation.isPending;

  return (
    <div className={styles.authWrap}>
      <div className={styles.authLeft}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />

        <div className={styles.brand}>
          <img src={logo} alt="Kryptos Logo" className={styles.brandLogo} />
        </div>

        <div className={styles.leftBody} ref={leftPanelRef}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            AI-Powered Advisory
          </div>
          <h1 className={styles.h1}>
            Smarter Adobe<br />licensing starts<br /><em>here.</em>
          </h1>
          <p className={styles.p}>
            Our AI advisor analyses your current Adobe spend, maps your team roles, and
            recommends the perfect licensing strategy — with a clear savings breakdown.
          </p>

          <div className={styles.stats}>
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
      </div>

      <div className={styles.authRight}>
        <div className={styles.formBox} ref={rightFormRef}>
          <h2>Welcome to Kryptos</h2>
          <p className={styles.sub}>Sign in to your account or create a new one</p>

          <div className={styles.tabSwitch}>
            <button
              id="tab-login"
              className={`${styles.tabBtn} ${tab === 'login' ? styles.active : ''}`}
              onClick={() => setTab('login')}
            >
              Sign in
            </button>
            <button
              id="tab-register"
              className={`${styles.tabBtn} ${tab === 'register' ? styles.active : ''}`}
              onClick={() => setTab('register')}
            >
              Register
            </button>
          </div>

          {errorMessage && (
            <div className={styles.errorBox} role="alert">{errorMessage}</div>
          )}

          <div className={styles.formPanel} ref={formPanelRef}>
            {tab === 'login' && (
              <>
                <div className={styles.field}>
                  <label htmlFor="login-email">Email address</label>
                  <div className={styles.inputWrapper}>
                    <Mail className={styles.inputIcon} size={18} />
                    <input
                      id="login-email"
                      type="email"
                      placeholder="you@company.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="login-pass">Password</label>
                  <div className={styles.inputWrapper}>
                    <Lock className={styles.inputIcon} size={18} />
                    <input
                      id="login-pass"
                      type="password"
                      placeholder="••••••••"
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                    />
                  </div>
                </div>
                <button
                  id="btn-login"
                  className={styles.btnPrimary}
                  onClick={handleLogin}
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign in →'}
                </button>
              </>
            )}

            {tab === 'register' && (
              <>
                <div className={styles.field}>
                  <label htmlFor="reg-name">Full name</label>
                  <div className={styles.inputWrapper}>
                    <User className={styles.inputIcon} size={18} />
                    <input
                      id="reg-name"
                      type="text"
                      placeholder="Jane Smith"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="reg-email">Work email</label>
                  <div className={styles.inputWrapper}>
                    <Mail className={styles.inputIcon} size={18} />
                    <input
                      id="reg-email"
                      type="email"
                      placeholder="you@company.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="reg-company">Company</label>
                  <div className={styles.inputWrapper}>
                    <Building className={styles.inputIcon} size={18} />
                    <input
                      id="reg-company"
                      type="text"
                      placeholder="Acme Corp"
                      value={regCompany}
                      onChange={(e) => setRegCompany(e.target.value)}
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="reg-pass">Password</label>
                  <div className={styles.inputWrapper}>
                    <Lock className={styles.inputIcon} size={18} />
                    <input
                      id="reg-pass"
                      type="password"
                      placeholder="Min. 8 characters"
                      value={regPass}
                      onChange={(e) => setRegPass(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  id="btn-register"
                  className={styles.btnPrimary}
                  onClick={handleRegister}
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating account...' : 'Create account →'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
