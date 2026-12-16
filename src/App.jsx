import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LogoutModal from './components/LogoutModal';
import Dashboard from './pages/Dashboard';
import FeedbackHistory from './pages/FeedbackHistory';
import ComingSoon from './pages/ComingSoon';
import { PAGE_TITLES } from './navigation';
import { api } from './services/api';
import './App.css';

function AppLayout() {
  const { userId, showLogoutModal, activeNav, setActiveNav } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarData, setSidebarData] = useState({ subscription: null, usage: null });
  const [profile, setProfile] = useState(null);

  const title = PAGE_TITLES[activeNav] ?? 'Dashboard';

  let page = <ComingSoon title={title} onBack={() => setActiveNav('dashboard')} />;
  // key resets search, open panels and toasts when the account changes
  if (activeNav === 'dashboard') page = <Dashboard key={userId} />;
  if (activeNav === 'feedback-history') page = <FeedbackHistory />;

  useEffect(() => {
    let cancelled = false;
    async function loadSidebarData() {
      try {
        const [prof, dash] = await Promise.all([
          api.getProfile(userId),
          api.getDashboard(userId),
        ]);
        if (cancelled) return;
        setProfile(prof);
        setSidebarData({ subscription: dash.subscription, usage: dash.usage });
      } catch (e) {
        console.error('Failed to load sidebar data', e);
      }
    }
    loadSidebarData();
    return () => { cancelled = true; };
  }, [userId]);

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <Sidebar
        subscription={sidebarData.subscription}
        usage={sidebarData.usage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="app-main">
        <Header
          title={title}
          profile={profile}
          onMenuToggle={() => setSidebarOpen((v) => !v)}
        />
        <div className="app-content">
          {page}
        </div>
      </div>

      {showLogoutModal && <LogoutModal />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}
