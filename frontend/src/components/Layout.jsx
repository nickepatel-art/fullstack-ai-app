// ============================================================
// components/Layout.jsx  –  Main responsive dashboard shell
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { checkHealth } from '../services/api';

const PAGE_META = {
  '/': {
    title: 'Dashboard Overview',
    subtitle: 'Monitor predictions, sentiment trends, and model metrics',
  },
  '/sentiment': {
    title: 'Sentiment Analysis',
    subtitle: 'Analyze text or speech using VADER sentiment scoring',
  },
  '/classify': {
    title: 'Image Classification',
    subtitle: 'Upload JPEG or PNG images for processing and classification',
  },
  '/history': {
    title: 'Prediction History',
    subtitle: 'Browse, filter, and manage saved predictions from MongoDB',
  },
  '/reports': {
    title: 'Reports & Metrics',
    subtitle: 'Detailed distribution charts and performance overview',
  },
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [backendOnline, setBackendOnline] = useState(null);
  const [checkingHealth, setCheckingHealth] = useState(false);
  const location = useLocation();

  const meta = PAGE_META[location.pathname] || PAGE_META['/'];

  const verifyBackend = useCallback(async () => {
    setCheckingHealth(true);
    try {
      await checkHealth();
      setBackendOnline(true);
    } catch {
      setBackendOnline(false);
    } finally {
      setCheckingHealth(false);
    }
  }, []);

  useEffect(() => {
    verifyBackend();
  }, [verifyBackend]);

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        backendOnline={backendOnline}
      />

      <div className="app-main">
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={() => setSidebarOpen(true)}
          onCheckHealth={verifyBackend}
          checkingHealth={checkingHealth}
        />

        <main className="app-content">
          <Outlet context={{ backendOnline }} />
        </main>
      </div>
    </div>
  );
}

