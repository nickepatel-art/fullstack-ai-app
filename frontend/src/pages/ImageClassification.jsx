// ============================================================
// pages/ImageClassification.jsx  –  Image Upload & Classification
// ============================================================

import { useState, useRef } from 'react';
import { FiUpload, FiTrash2, FiImage, FiCpu } from 'react-icons/fi';
import StatusMessage from '../components/StatusMessage';
import { classifyImage } from '../services/api';

const ALLOWED_TYPES = ['image/jpeg', 'image/png'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export default function ImageClassification() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (selectedFile) => {
    setError('');
    setSuccessMsg('');
    setResult(null);

    if (!selectedFile) return;

    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setError('Invalid file format. Please upload a JPEG or PNG image only.');
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
      setError('File is too large. Maximum allowed image size is 5 MB.');
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
  };

  const handleRemoveImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setFile(null);
    setPreviewUrl('');
    setResult(null);
    setError('');
    setSuccessMsg('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClassify = async () => {
    setError('');
    setSuccessMsg('');
    setResult(null);

    if (!file) {
      setError('Please select a JPEG or PNG image before classifying.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setLoading(true);
    try {
      const data = await classifyImage(formData);
      setResult(data);
      setSuccessMsg('Image processed successfully.');
    } catch (err) {
      const serverMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Could not reach POST /api/classify. Ensure the Flask backend route is running.';
      setError(serverMsg);
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="page">
      <StatusMessage
        type="info"
        title="Model Adapter / Demonstration Mode"
        message="Uploaded images are validated and processed with Pillow on the backend. When no trained ML model is loaded, results are clearly labelled as Demonstration Mode."
      />

      <div className="two-col-grid">
        {/* Upload Card */}
        <section className="card">
          <div className="card__header">
            <div>
              <h3 className="card__title">Upload Image</h3>
              <p className="card__subtitle">Accepted formats: JPEG, PNG (max 5 MB)</p>
            </div>
            <FiImage className="card__header-icon" />
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            className="sr-only"
            id="image-upload-input"
            onChange={(e) => handleFileSelect(e.target.files?.[0])}
          />

          {!previewUrl ? (
            <label htmlFor="image-upload-input" className="upload-dropzone">
              <FiUpload className="upload-dropzone__icon" />
              <span className="upload-dropzone__title">Click to choose a JPEG or PNG image</span>
              <span className="upload-dropzone__hint">Maximum file size: 5 MB</span>
            </label>
          ) : (
            <div className="preview-box">
              <img src={previewUrl} alt="Selected preview" className="preview-box__img" />
              <div className="preview-box__meta">
                <span>{file?.name}</span>
                <span>{file ? formatFileSize(file.size) : ''}</span>
              </div>
            </div>
          )}

          {error && <StatusMessage type="error" message={error} />}
          {successMsg && <StatusMessage type="success" message={successMsg} />}

          <div className="btn-row">
            <button
              type="button"
              className="btn btn--primary"
              onClick={handleClassify}
              disabled={!file || loading}
            >
              <FiCpu />
              <span>{loading ? 'Classifying...' : 'Classify Image'}</span>
            </button>

            <label htmlFor="image-upload-input" className="btn btn--secondary">
              <FiUpload />
              <span>{file ? 'Change Image' : 'Select Image'}</span>
            </label>

            {file && (
              <button
                type="button"
                className="btn btn--outline"
                onClick={handleRemoveImage}
                disabled={loading}
              >
                <FiTrash2 />
                <span>Remove</span>
              </button>
            )}
          </div>
        </section>

        {/* Classification Result Card */}
        <section className="card">
          <div className="card__header">
            <div>
              <h3 className="card__title">Classification Result</h3>
              <p className="card__subtitle">Predicted label, confidence, and image metadata</p>
            </div>
          </div>

          {loading ? (
            <StatusMessage
              type="loading"
              title="Processing image..."
              message="Validating and analyzing image via Flask & Pillow."
            />
          ) : result ? (
            <div className="result-panel">
              {result.demo_mode !== false && (
                <div className="badge badge--warning">Demonstration Mode (Model Adapter)</div>
              )}

              <div className="result-panel__row">
                <span className="result-panel__label">Predicted Label</span>
                <span className="badge badge--lg badge--info">{result.label}</span>
              </div>

              <div className="result-panel__row">
                <span className="result-panel__label">Confidence Score</span>
                <strong className="result-panel__value">
                  {typeof result.confidence === 'number'
                    ? `${(result.confidence * 100).toFixed(1)}%`
                    : 'N/A'}
                </strong>
              </div>

              {result.metadata && (
                <div className="result-panel__quote">
                  <div className="result-panel__label">Image Details (Pillow)</div>
                  <p>
                    Format: {result.metadata.format} | Size: {result.metadata.width} ×{' '}
                    {result.metadata.height}px
                  </p>
                </div>
              )}
            </div>
          ) : (
            <StatusMessage
              type="empty"
              title="No image classified yet"
              message="Upload a JPEG or PNG image and click Classify Image to view the result."
            />
          )}
        </section>
      </div>
    </div>
  );
}

