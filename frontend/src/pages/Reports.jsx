// ============================================================
// pages/Reports.jsx  –  Reports & Metrics
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { FiRefreshCw, FiDatabase, FiTrendingUp, FiCheckSquare } from 'react-icons/fi';
import ChartCard from '../components/ChartCard';
import StatCard from '../components/StatCard';
import StatusMessage from '../components/StatusMessage';
import { getStats } from '../services/api';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const SAMPLE_REPORT = {
  total_predictions: 0,
  positive_count: 0,
  negative_count: 0,
  neutral_count: 0,
  image_count: 0,
  average_confidence: 0,
  distribution: {
    labels: ['Positive', 'Negative', 'Neutral'],
    values: [10, 4, 6],
  },
};

export default function Reports() {
  const [stats, setStats] = useState(null);
  const [usingSampleData, setUsingSampleData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadReports = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getStats();
      setStats(data);
      setUsingSampleData(false);
    } catch {
      setStats(SAMPLE_REPORT);
      setUsingSampleData(true);
      setError(
        'Backend /api/stats is not available yet. Showing clearly labelled sample preview charts.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const active = stats || SAMPLE_REPORT;

  const doughnutData = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        data: usingSampleData
          ? SAMPLE_REPORT.distribution.values
          : [
              active.positive_count || 0,
              active.negative_count || 0,
              active.neutral_count || 0,
            ],
        backgroundColor: ['#10b981', '#ef4444', '#64748b'],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const categoryBarData = {
    labels: active.distribution?.labels || ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        label: usingSampleData ? 'Sample Count' : 'Recorded Count',
        data: active.distribution?.values || [
          active.positive_count || 0,
          active.negative_count || 0,
          active.neutral_count || 0,
        ],
        backgroundColor: '#4f46e5',
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="page">
      <div className="page__actions">
        <button
          type="button"
          className="btn btn--outline"
          onClick={loadReports}
          disabled={loading}
        >
          <FiRefreshCw className={loading ? 'spin' : ''} />
          <span>Refresh Metrics</span>
        </button>
      </div>

      {loading && (
        <StatusMessage
          type="loading"
          title="Loading reports..."
          message="Fetching aggregated metrics from GET /api/stats."
        />
      )}

      {!loading && error && (
        <StatusMessage
          type="info"
          title="Sample Preview Notice"
          message={error}
          onRetry={loadReports}
        />
      )}

      <section className="stats-grid">
        <StatCard
          title="Database Records"
          value={active.total_predictions ?? 0}
          icon={<FiDatabase />}
          tone="primary"
          subtitle="Total predictions logged"
        />
        <StatCard
          title="Average Confidence"
          value={
            typeof active.average_confidence === 'number'
              ? `${(active.average_confidence * 100).toFixed(1)}%`
              : '0.0%'
          }
          icon={<FiTrendingUp />}
          tone="success"
          subtitle="Across scored predictions"
        />
        <StatCard
          title="Image Classifications"
          value={active.image_count ?? 0}
          icon={<FiCheckSquare />}
          tone="neutral"
          subtitle="Processed via Pillow adapter"
        />
      </section>

      <section className="charts-grid">
        <ChartCard
          title="Sentiment Share"
          subtitle="Proportion of Positive, Negative, and Neutral predictions"
          isSampleData={usingSampleData}
        >
          <Doughnut
            data={doughnutData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: 'bottom' } },
            }}
          />
        </ChartCard>

        <ChartCard
          title="Category Volume"
          subtitle="Total predictions grouped by label"
          isSampleData={usingSampleData}
        >
          <Bar
            data={categoryBarData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: 'bottom' } },
              scales: { y: { beginAtZero: true } },
            }}
          />
        </ChartCard>
      </section>
    </div>
  );
}

