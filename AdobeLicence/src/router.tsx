import React from 'react';
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  Navigate,
} from '@tanstack/react-router';
import { useAppStore } from './store/useAppStore';

// Components
import Auth from './components/Auth';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import Sidebar from './common/Sidebar';

import styles from './App.module.scss';

// 1. Root Layout Component
const RootLayout = () => {
  return (
    <div className={styles.root}>
      <Outlet />
    </div>
  );
};

const rootRoute = createRootRoute({
  component: RootLayout,
});

// 2. Auth Route (Login/Register)
const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => {
    const { isAuthenticated } = useAppStore();
    if (isAuthenticated) {
      return <Navigate to="/landing" />;
    }
    return <Auth />;
  },
});

// 3. Landing Route
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/landing',
  component: () => {
    const { isAuthenticated } = useAppStore();
    if (!isAuthenticated) {
      return <Navigate to="/" />;
    }
    return <Landing />;
  },
});

// 4. App Shell (Dashboard/Chat Layout)
const AppShellLayout = () => {
  const { isAuthenticated, activePanel, user, logout, setActivePanel } = useAppStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className={styles.appShell}>
      <Sidebar 
        activePanel={activePanel} 
        onNavigate={(panel) => setActivePanel(panel)} 
        onSignOut={logout} 
      />
      <div className={styles.appMain}>
        <Outlet />
      </div>
    </div>
  );
};

const appRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app-shell',
  component: AppShellLayout,
});

// 5. Dashboard Route
const dashboardRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/dashboard',
  component: () => {
    const { user, setActivePanel } = useAppStore();
    return <Dashboard user={user} onNavigate={setActivePanel} />;
  },
});

// 6. Chat Route
const chatRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/chat',
  component: () => {
    const { user } = useAppStore();
    return <Chat user={user} />;
  },
});

// Create Route Tree
const routeTree = rootRoute.addChildren([
  authRoute,
  landingRoute,
  appRoute.addChildren([dashboardRoute, chatRoute]),
]);

// Create Router
export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
});

// Declare router types for TS safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
export default router;
