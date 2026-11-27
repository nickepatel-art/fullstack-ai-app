// ============================================================
// pages/History.jsx  –  Prediction History (MongoDB CRUD)
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { FiSearch, FiTrash2, FiRefreshCw } from 'react-icons/fi';
import StatusMessage from '../components/StatusMessage';
import { getPredictions, deletePrediction } from '../services/api';

export default function History() {
  const [predictions, setPredictions] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getPredictions();
      const items = Array.isArray(data) ? data : data?.predictions || [];
      setPredictions(items);
    } catch {
      setError(
        'Could not fetch predictions from GET /api/predictions. Ensure Flask and MongoDB are running.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleDelete = async (id) => {
    setError('');
    setSuccessMsg('');
    setDeletingId(id);
    try {
      await deletePrediction(id);
      setPredictions((prev) => prev.filter((item) => (item._id || item.id) !== id));
      setSuccessMsg('Prediction deleted from MongoDB.');
    } catch {
      setError('Failed to delete prediction. Check DELETE /api/predictions/<id>.');
    } finally {
      setDeletingId('');
    }
  };

  const filtered = predictions.filter((item) => {
    const matchesType =
      filterType === 'all' || (item.type || 'sentiment').toLowerCase() === filterType;
    const textValue = (
      item.input_text ||
      item.filename ||
      item.label ||
      ''
    ).toLowerCase();
    const matchesSearch = textValue.includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="page">
      <section className="card">
        <div className="card__header">
          <div>
            <h3 className="card__title">Saved Predictions</h3>
            <p className="card__subtitle">
              All sentiment and image predictions stored in MongoDB (`ai_fullstack.predictions`)
            </p>
          </div>
          <button
            type="button"
            className="btn btn--sm btn--outline"
            onClick={fetchHistory}
            disabled={loading}
          >
            <FiRefreshCw className={loading ? 'spin' : ''} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="toolbar">
          <div className="search-box">
            <FiSearch className="search-box__icon" />
            <input
              type="text"
              className="form-input"
              placeholder="Search text, filename, or label..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-group">
            {['all', 'sentiment', 'image'].map((type) => (
              <button
                key={type}
                type="button"
                className={`btn btn--sm ${
                  filterType === type ? 'btn--primary' : 'btn--outline'
                }`}
                onClick={() => setFilterType(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <StatusMessage
            type="loading"
            title="Loading prediction history..."
            message="Querying GET /api/predictions"
          />
        )}

        {!loading && error && (
          <StatusMessage type="error" message={error} onRetry={fetchHistory} />
        )}

        {successMsg && <StatusMessage type="success" message={successMsg} />}

        {!loading && !error && filtered.length === 0 && (
          <StatusMessage
            type="empty"
            title="No matching predictions"
            message="No records match your current filter, or the database collection is empty."
          />
        )}

        {!loading && filtered.length > 0 && (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Input / File</th>
                  <th>Label</th>
                  <th>Confidence</th>
                  <th>Timestamp</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const id = item._id || item.id;
                  return (
                    <tr key={id}>
                      <td>
                        <span className="badge badge--info">{item.type || 'sentiment'}</span>
                      </td>
                      <td className="truncate-cell">
                        {item.input_text || item.filename || '—'}
                      </td>
                      <td>
                        <span className={`badge badge--${(item.label || '').toLowerCase()}`}>
                          {item.label}
                        </span>
                      </td>
                      <td>
                        {typeof item.confidence === 'number'
                          ? `${(item.confidence * 100).toFixed(1)}%`
                          : item.score ?? '—'}
                      </td>
                      <td>
                        {item.created_at
                          ? new Date(item.created_at).toLocaleString()
                          : '—'}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn--sm btn--danger-outline"
                          onClick={() => handleDelete(id)}
                          disabled={deletingId === id}
                          title="Delete prediction"
                        >
                          <FiTrash2 />
                          <span>{deletingId === id ? 'Deleting...' : 'Delete'}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

