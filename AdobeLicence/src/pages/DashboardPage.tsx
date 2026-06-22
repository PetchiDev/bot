import React from 'react';
import Dashboard from '../features/dashboard/Dashboard';
import type { PanelId } from '../types';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const handleNavigate = (panel: PanelId) => {
    if (panel === 'chat') navigate(ROUTES.CHAT);
  };
  return <Dashboard onNavigate={handleNavigate} />;
};

export default DashboardPage;
