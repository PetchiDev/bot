import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar/Sidebar';
import styles from './AppLayout.module.scss';
import type { PanelId } from '../types';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

const AppLayout: React.FC = () => {
  const [activePanel, setActivePanel] = useState<PanelId>('dashboard');
  const navigate = useNavigate();

  const handleNavigate = (panel: PanelId) => {
    setActivePanel(panel);
    navigate(panel === 'chat' ? ROUTES.CHAT : ROUTES.DASHBOARD);
  };

  return (
    <div className={styles.appShell}>
      <Sidebar activePanel={activePanel} onNavigate={handleNavigate} />
      <main className={styles.appMain}>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
