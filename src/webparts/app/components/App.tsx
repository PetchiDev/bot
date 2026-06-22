import * as React from 'react';
import { useState, useMemo } from 'react';
import styles from './App.module.scss';
import Auth from './Auth';
import Landing from './Landing';
import Sidebar from '../common/Sidebar';
import Dashboard from './Dashboard';
import Chat from './Chat';
import { DEFAULT_USER, deriveUserFromEmail, type PageId, type PanelId, type User } from './types';
import type { IAppProps } from './IAppProps';
import { AppService } from './AppService';

const App: React.FC<IAppProps> = (props) => {
  const [page, setPage] = useState<PageId>('auth');
  const [activePanel, setActivePanel] = useState<PanelId>('dashboard');
  const [user, setUser] = useState<User>(DEFAULT_USER);
  const [authError, setAuthError] = useState<string | null>(null);

  const appService = useMemo(() => new AppService(props.context), [props.context]);

  const buildUserFromRow = (row: { UserName: string; UserEmail: string; CompanyName: string }): User => {
    const derived = deriveUserFromEmail(row.UserEmail);
    const initials =
      row.UserName
        .split(' ')
        .filter(Boolean)
        .map((x) => x[0])
        .join('')
        .slice(0, 2)
        .toUpperCase() || derived.initials;

    return {
      ...derived,
      name: row.UserName,
      company: row.CompanyName,
      initials,
    };
  };

  const handleLogin = async (email: string, password: string) => {
    setAuthError(null);
    try {
      const row = await appService.login(email, password);
      setUser(buildUserFromRow(row));
      setPage('app');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    }
  };

  const handleRegister = async (name: string, email: string, company: string, password: string) => {
    setAuthError(null);
    try {
      const row = await appService.register(name, email, company, password);
      setUser(buildUserFromRow(row));
      setPage('app');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Registration failed.');
    }
  };

  const handleBackToLogin = () => setPage('auth');

  const handleLaunchAdvisor = () => {
    setPage('app');
    setActivePanel('dashboard');
  };

  const handleSignOut = () => setPage('auth');

  const handleNavigate = (panel: PanelId) => setActivePanel(panel);

  return (
    <div className={styles.root}>
      {page === 'auth' && (
        <Auth onLogin={handleLogin} onRegister={handleRegister} errorMessage={authError} />
      )}

      {page === 'landing' && (
        <Landing onBackToLogin={handleBackToLogin} onLaunchAdvisor={handleLaunchAdvisor} />
      )}

      {page === 'app' && (
        <div className={styles.appShell}>
          <Sidebar activePanel={activePanel} onNavigate={handleNavigate} onSignOut={handleSignOut} />
          <div className={styles.appMain}>
            {activePanel === 'dashboard' && (
              <Dashboard user={user} onNavigate={handleNavigate} />
            )}
            {activePanel === 'chat' && <Chat user={user} />}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;