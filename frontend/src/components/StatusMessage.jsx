// ============================================================
// components/StatusMessage.jsx  –  Loading, error, success & empty alerts
// ============================================================

import {
  FiAlertCircle,
  FiCheckCircle,
  FiInfo,
  FiInbox,
  FiLoader,
} from 'react-icons/fi';

export default function StatusMessage({
  type = 'info',
  title,
  message,
  onRetry,
}) {
  const icons = {
    loading: <FiLoader className="spin" />,
    error: <FiAlertCircle />,
    success: <FiCheckCircle />,
    info: <FiInfo />,
    empty: <FiInbox />,
  };

  return (
    <div className={`status-banner status-banner--${type}`} role="status">
      <div className="status-banner__icon">{icons[type] || icons.info}</div>
      <div className="status-banner__body">
        {title && <div className="status-banner__title">{title}</div>}
        {message && <div className="status-banner__text">{message}</div>}
      </div>
      {onRetry && (
        <button type="button" className="btn btn--sm btn--outline" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

