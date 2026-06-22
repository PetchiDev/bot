import React, { useState } from 'react';
import styles from './Auth.module.scss';

interface AuthProps {
  onLogin: (email: string, password: string) => void;
  onRegister: (name: string, email: string, company: string, password: string) => void;
  errorMessage?: string | null;
}


const BrandIcon = () => (
  <svg viewBox="0 0 24 24" width={22} height={22}>
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

const Auth: React.FC<AuthProps> = ({ onLogin, onRegister, errorMessage }) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regPass, setRegPass] = useState('');

  const handleLogin = () => {
    const email = loginEmail.trim();
    const password = loginPass.trim();
    onLogin(email, password);
  };

  const handleRegister = () => {
    const name = regName.trim();
    const email = regEmail.trim();
    const company = regCompany.trim();
    const password = regPass.trim();
    onRegister(name, email, company, password);
  };

  return (
    <div className={styles.authWrap}>
      <div className={styles.authLeft}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />

        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            <BrandIcon />
          </div>
          <span className={styles.brandName}>Verto AI</span>
        </div>

        <div className={styles.leftBody}>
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

      <div className={styles.authRight}>
        <div className={styles.formBox}>
          <h2>Welcome to Verto</h2>
          <p className={styles.sub}>Sign in to your account or create a new one</p>

          <div className={styles.tabSwitch}>
            <button
              className={`${styles.tabBtn} ${tab === 'login' ? styles.active : ''}`}
              onClick={() => setTab('login')}
            >
              Sign in
            </button>
            <button
              className={`${styles.tabBtn} ${tab === 'register' ? styles.active : ''}`}
              onClick={() => setTab('register')}
            >
              Register
            </button>
          </div>

          {tab === 'login' && (
            <div className={styles.formPanel}>
              <div className={styles.field}>
                <label>Email address</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                />
              </div>
              <button className={styles.btnPrimary} onClick={handleLogin}>
                Sign in →
              </button>
            </div>
          )}

          {tab === 'register' && (
            <div className={styles.formPanel}>
              <div className={styles.field}>
                <label>Full name</label>
                <input
                  type="text"
                  placeholder="Jane Smith"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label>Work email</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label>Company</label>
                <input
                  type="text"
                  placeholder="Acme Corp"
                  value={regCompany}
                  onChange={(e) => setRegCompany(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Min. 8 characters"
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                />
              </div>
              <button className={styles.btnPrimary} onClick={handleRegister}>
                Create account →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;