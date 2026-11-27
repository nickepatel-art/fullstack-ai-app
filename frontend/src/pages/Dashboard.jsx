// ============================================================
// pages/Dashboard.jsx  –  Main Dashboard Overview
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import {
  FiActivity,
  FiSmile,
  FiFrown,
  FiMeh,
  FiRefreshCw,
  FiArrowRight,
} from 'react-icons/fi';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import StatusMessage from '../components/StatusMessage';
import { getStats, getPredictions } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Clearly labelled sample preview data used ONLY when backend /api/stats
// is not yet implemented or reachable.
const SAMPLE_STATS = {
  total_predictions: 0,
  positive_count: 0,
  negative_count: 0,
  neutral_count: 0,
  performance_series: {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6'],
    values: [78, 82, 80, 85, 84, 88],
  },
  distribution: {
    labels: ['Positive', 'Negative', 'Neutral', 'Image Demo'],
    values: [12, 5, 8, 4],
  },
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentPredictions, setRecentPredictions] = useState([]);
  const [usingSampleData, setUsingSampleData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, predsRes] = await Promise.all([
        getStats(),
        getPredictions({ limit: 5 }),
      ]);
      setStats(statsRes);
      setRecentPredictions(
        Array.isArray(predsRes) ? predsRes.slice(0, 5) : predsRes?.predictions?.slice(0, 5) || []
      );
      setUsingSampleData(false);
    } catch {
      setStats(SAMPLE_STATS);
      setRecentPredictions([]);
      setUsingSampleData(true);
      setError(
        'Backend /api/stats and /api/predictions are not connected yet. Charts below show clearly labelled sample preview data.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const activeStats = stats || SAMPLE_STATS;

  const lineLabels =
    activeStats.performance_series?.labels ||
    activeStats.performance_metrics?.labels ||
    SAMPLE_STATS.performance_series.labels;
  const lineValues =
    activeStats.performance_series?.values ||
    activeStats.performance_metrics?.values ||
    SAMPLE_STATS.performance_series.values;

  const barLabels =
    activeStats.distribution?.labels || ['Positive', 'Negative', 'Neutral'];
  const barValues = activeStats.distribution?.values || [
    activeStats.positive_count || 0,
    activeStats.negative_count || 0,
    activeStats.neutral_count || 0,
  ];

  const lineData = {
    labels: lineLabels,
    datasets: [
      {
        label: usingSampleData ? 'Sample Confidence Trend (%)' : 'Average Confidence (%)',
        data: lineValues,
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.12)',
        tension: 0.35,
        fill: true,
        pointRadius: 4,
      },
    ],
  };

  const barData = {
    labels: barLabels,
    datasets: [
      {
        label: usingSampleData ? 'Sample Predictions' : 'Predictions',
        data: barValues,
        backgroundColor: ['#10b981', '#ef4444', '#64748b', '#6366f1'],
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="page">
      <div className="page__actions">
        <button
          type="button"
          className="btn btn--outline"
          onClick={loadDashboard}
          disabled={loading}
        >
          <FiRefreshCw className={loading ? 'spin' : ''} />
          <span>Refresh Data</span>
        </button>
      </div>

      {loading && (
        <StatusMessage
          type="loading"
          title="Loading dashboard..."
          message="Fetching prediction statistics from the Flask backend."
        />
      )}

      {!loading && error && (
        <StatusMessage
          type="info"
          title="Preview Mode (Backend Endpoints Pending)"
          message={error}
          onRetry={loadDashboard}
        />
      )}

      {/* KPI Summary Cards */}
      <section className="stats-grid" aria-label="Prediction Summary">
        <StatCard
          title="Total Predictions"
          value={activeStats.total_predictions ?? 0}
          icon={<FiActivity />}
          tone="primary"
          subtitle={usingSampleData ? 'Live DB pending' : 'Saved in MongoDB'}
        />
        <StatCard
          title="Positive Predictions"
          value={activeStats.positive_count ?? 0}
          icon={<FiSmile />}
          tone="success"
          subtitle="Sentiment: Positive"
        />
        <StatCard
          title="Negative Predictions"
          value={activeStats.negative_count ?? 0}
          icon={<FiFrown />}
          tone="danger"
          subtitle="Sentiment: Negative"
        />
        <StatCard
          title="Neutral Predictions"
          value={activeStats.neutral_count ?? 0}
          icon={<FiMeh />}
          tone="neutral"
          subtitle="Sentiment: Neutral"
        />
      </section>

      {/* Charts Grid */}
      <section className="charts-grid" aria-label="Analytics Charts">
        <ChartCard
          title="Model Performance Trend"
          subtitle="Confidence score progression across recent runs"
          isSampleData={usingSampleData}
        >
          <Line data={lineData} options={chartOptions} />
        </ChartCard>

        <ChartCard
          title="Prediction Distribution"
          subtitle="Breakdown by prediction category"
          isSampleData={usingSampleData}
        >
          <Bar data={barData} options={chartOptions} />
        </ChartCard>
      </section>

      {/* Recent Predictions */}
      <section className="card">
        <div className="card__header">
          <div>
            <h3 className="card__title">Recent Predictions</h3>
            <p className="card__subtitle">Latest predictions stored in MongoDB</p>
          </div>
          <Link to="/history" className="btn btn--sm btn--outline">
            <span>View All</span>
            <FiArrowRight />
          </Link>
        </div>

        {recentPredictions.length === 0 ? (
          <StatusMessage
            type="empty"
            title="No predictions yet"
            message="Run a Sentiment Analysis or Image Classification once the backend endpoints are active to see recent predictions here."
          />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Input</th>
                  <th>Result</th>
                  <th>Confidence</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {recentPredictions.map((item) => (
                  <tr key={item._id || item.id}>
                    <td>
                      <span className="badge badge--info">{item.type || 'sentiment'}</span>
                    </td>
                    <td className="truncate-cell">{item.input_text || item.filename || '—'}</td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

