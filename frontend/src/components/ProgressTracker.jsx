import React from 'react';
import './ProgressTracker.css';

const ProgressTracker = ({ userProgress, problemData }) => {
  if (!userProgress) {
    return null;
  }

  const getProgressPercentage = () => {
    // Calculate progress based on hint level (inverse - lower is better)
    return Math.max(0, 100 - (userProgress.current_hint_level * 20));
  };

  const getStatusColor = () => {
    if (userProgress.is_stuck) return '#e74c3c';
    if (userProgress.failed_attempts_count > 2) return '#f39c12';
    return '#27ae60';
  };

  const getStatusText = () => {
    if (userProgress.is_stuck) return 'Stuck - Need Help';
    if (userProgress.failed_attempts_count > 2) return 'Struggling';
    return 'On Track';
  };

  return (
    <div className="progress-tracker-container">
      <h3>📊 Your Progress</h3>
      
      {problemData && (
        <div className="problem-info">
          <h4>{problemData.title}</h4>
          <span className={`difficulty-badge ${problemData.difficulty}`}>
            {problemData.difficulty}
          </span>
        </div>
      )}

      <div className="progress-stats">
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <span className="stat-label">Attempts</span>
            <span className="stat-value">{userProgress.attempts_count}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <span className="stat-label">Failed</span>
            <span className="stat-value">{userProgress.failed_attempts_count}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💡</div>
          <div className="stat-content">
            <span className="stat-label">Hint Level</span>
            <span className="stat-value">{userProgress.current_hint_level}/5</span>
          </div>
        </div>
      </div>

      <div className="status-indicator">
        <div className="status-header">
          <span>Status</span>
          <span
            className="status-badge"
            style={{ backgroundColor: getStatusColor() }}
          >
            {getStatusText()}
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${getProgressPercentage()}%`,
              backgroundColor: getStatusColor(),
            }}
          ></div>
        </div>
      </div>

      {userProgress.time_since_last_attempt !== undefined && (
        <div className="time-info">
          <span className="time-label">⏱️ Time since last attempt:</span>
          <span className="time-value">
            {Math.floor(userProgress.time_since_last_attempt / 60)} min{' '}
            {Math.floor(userProgress.time_since_last_attempt % 60)} sec
          </span>
        </div>
      )}
    </div>
  );
};

export default ProgressTracker;

