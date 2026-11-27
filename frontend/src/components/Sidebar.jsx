// ============================================================
// components/Sidebar.jsx  –  Responsive navigation sidebar
// ============================================================

import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiMessageSquare,
  FiImage,
  FiClock,
  FiBarChart2,
  FiCpu,
  FiX,
} from 'react-icons/fi';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: <FiHome /> },
  { to: '/sentiment', label: 'Sentiment Analysis', icon: <FiMessageSquare /> },
  { to: '/classify', label: 'Image Classification', icon: <FiImage /> },
  { to: '/history', label: 'Prediction History', icon: <FiClock /> },
  { to: '/reports', label: 'Reports & Metrics', icon: <FiBarChart2 /> },
];

export default function Sidebar({ isOpen, onClose, backendOnline }) {
  return (
    <>
      {/* Dark backdrop on mobile when drawer is open */}
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <div className="sidebar__logo">
            <FiCpu />
          </div>
          <div>
            <div className="sidebar__name">IntelliDash</div>
            <div className="sidebar__tag">AI Web Dashboard</div>
          </div>
          <button
            type="button"
            className="sidebar__close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <FiX />
          </button>
        </div>

        <nav className="sidebar__nav" aria-label="Main Navigation">
          <div className="sidebar__section-label">Navigation</div>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
              }
            >
              <span className="sidebar__link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <div className="api-pill">
            <span
              className={`api-pill__dot ${
                backendOnline === true
                  ? 'api-pill__dot--online'
                  : backendOnline === false
                  ? 'api-pill__dot--offline'
                  : 'api-pill__dot--checking'
              }`}
            />
            <span className="api-pill__text">
              {backendOnline === true
                ? 'Flask API Connected'
                : backendOnline === false
                ? 'Flask API Offline'
                : 'Checking API...'}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

