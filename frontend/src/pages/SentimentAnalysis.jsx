// ============================================================
// pages/SentimentAnalysis.jsx  –  Text & Speech Sentiment Analysis
// ============================================================

import { useState, useRef } from 'react';
import {
  FiMic,
  FiMicOff,
  FiSend,
  FiTrash2,
  FiMessageSquare,
} from 'react-icons/fi';
import StatusMessage from '../components/StatusMessage';
import { analyzeSentiment } from '../services/api';

export default function SentimentAnalysis() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Speech-to-text state (Web Speech API)
  const [listening, setListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const recognitionRef = useRef(null);

  const SpeechRecognition =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const speechSupported = Boolean(SpeechRecognition);

  const handleMicToggle = () => {
    setSpeechError('');

    if (!speechSupported) {
      setSpeechError(
        'Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge, or type your text manually.'
      );
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setText((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };

    recognition.onerror = (event) => {
      setSpeechError(`Speech recognition error: ${event.error}. You can type text manually.`);
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setResult(null);

    const trimmed = text.trim();
    if (!trimmed) {
      setError('Please enter or speak some text before clicking Analyze.');
      return;
    }

    setLoading(true);
    try {
      const data = await analyzeSentiment(trimmed);
      setResult(data);
      setSuccessMsg('Sentiment analyzed and saved to prediction history.');
    } catch (err) {
      const serverMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Could not reach POST /api/sentiment. Ensure the Flask backend route is running.';
      setError(serverMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText('');
    setResult(null);
    setError('');
    setSuccessMsg('');
    setSpeechError('');
  };

  const getLabelTone = (label = '') => {
    const normalized = label.toLowerCase();
    if (normalized === 'positive') return 'success';
    if (normalized === 'negative') return 'danger';
    return 'neutral';
  };

  const formatScorePercent = (score) => {
    if (typeof score !== 'number') return 'N/A';
    const pct = score <= 1 ? score * 100 : score;
    return `${Math.min(100, Math.max(0, pct)).toFixed(1)}%`;
  };

  return (
    <div className="page">
      <div className="two-col-grid">
        {/* Input Card */}
        <section className="card">
          <div className="card__header">
            <div>
              <h3 className="card__title">Enter Text or Speak</h3>
              <p className="card__subtitle">
                Supports manual typing and English (India) voice input via Web Speech API
              </p>
            </div>
            <FiMessageSquare className="card__header-icon" />
          </div>

          <form onSubmit={handleAnalyze} className="form-stack">
            <div className="form-group">
              <label htmlFor="sentiment-input" className="form-label">
                Text to Analyze
              </label>
              <textarea
                id="sentiment-input"
                className="form-textarea"
                rows={6}
                placeholder="Type a review, feedback, or click the microphone to speak (en-IN)..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={2000}
              />
              <div className="form-hint">
                <span>{text.length} / 2000 characters</span>
                {listening && (
                  <span className="listening-indicator">Listening (en-IN)...</span>
                )}
              </div>
            </div>

            {!speechSupported && (
              <StatusMessage
                type="info"
                message="Browser speech recognition is unavailable here. Manual text input works as normal."
              />
            )}

            {speechError && <StatusMessage type="error" message={speechError} />}
            {error && <StatusMessage type="error" message={error} />}
            {successMsg && <StatusMessage type="success" message={successMsg} />}

            <div className="btn-row">
              <button
                type="submit"
                className="btn btn--primary"
                disabled={loading}
              >
                <FiSend />
                <span>{loading ? 'Analyzing...' : 'Analyze Sentiment'}</span>
              </button>

              <button
                type="button"
                className={`btn ${listening ? 'btn--danger' : 'btn--secondary'}`}
                onClick={handleMicToggle}
                disabled={loading}
              >
                {listening ? <FiMicOff /> : <FiMic />}
                <span>{listening ? 'Stop Mic' : 'Speak (en-IN)'}</span>
              </button>

              <button
                type="button"
                className="btn btn--outline"
                onClick={handleClear}
                disabled={loading}
              >
                <FiTrash2 />
                <span>Clear</span>
              </button>
            </div>
          </form>
        </section>

        {/* Result Card */}
        <section className="card">
          <div className="card__header">
            <div>
              <h3 className="card__title">Analysis Result</h3>
              <p className="card__subtitle">VADER sentiment label and confidence score</p>
            </div>
          </div>

          {loading ? (
            <StatusMessage
              type="loading"
              title="Analyzing sentiment..."
              message="Sending text to Flask backend."
            />
          ) : result ? (
            <div className="result-panel">
              <div className="result-panel__row">
                <span className="result-panel__label">Predicted Sentiment</span>
                <span className={`badge badge--lg badge--${getLabelTone(result.label)}`}>
                  {result.label}
                </span>
              </div>

              <div className="result-panel__row">
                <span className="result-panel__label">Confidence / Score</span>
                <strong className="result-panel__value">
                  {formatScorePercent(result.confidence ?? result.score)}
                </strong>
              </div>

              <div className="progress-track">
                <div
                  className={`progress-fill progress-fill--${getLabelTone(result.label)}`}
                  style={{
                    width: formatScorePercent(result.confidence ?? result.score),
                  }}
                />
              </div>

              <div className="result-panel__quote">
                <div className="result-panel__label">Analyzed Text</div>
                <p>{result.text || text}</p>
              </div>
            </div>
          ) : (
            <StatusMessage
              type="empty"
              title="No result yet"
              message="Enter some text and click Analyze Sentiment to see the Positive, Negative, or Neutral classification."
            />
          )}
        </section>
      </div>
    </div>
  );
}

