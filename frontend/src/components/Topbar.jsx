// ============================================================
// components/Topbar.jsx  –  Top navigation bar
// ============================================================

import { FiMenu, FiRefreshCw } from 'react-icons/fi';

export default function Topbar({ title, subtitle, onMenuClick, onCheckHealth, checkingHealth }) {
  return (
    <header className="topbar">
      <div className="topbar__left">
        <button
          type="button"
          className="topbar__menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <FiMenu />
        </button>
        <div>
          <h1 className="topbar__title">{title}</h1>
          {subtitle && <p className="topbar__subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="topbar__right">
        <button
          type="button"
          className="btn btn--sm btn--outline"
          onClick={onCheckHealth}
          disabled={checkingHealth}
          title="Ping Flask /api/health endpoint"
        >
          <FiRefreshCw className={checkingHealth ? 'spin' : ''} />
          <span>Check API</span>
        </button>
      </div>
    </header>
  );
}

