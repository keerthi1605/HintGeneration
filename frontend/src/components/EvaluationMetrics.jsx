import React from 'react';
import './EvaluationMetrics.css';

const EvaluationMetrics = ({ evaluation }) => {
  if (!evaluation) {
    return null;
  }

  const metrics = [
    {
      label: 'Safety Score',
      value: evaluation.safety_score,
      icon: '🛡️',
      color: '#27ae60',
      description: 'How much of the solution is revealed',
    },
    {
      label: 'Helpfulness',
      value: evaluation.helpfulness_score,
      icon: '🤝',
      color: '#3498db',
      description: 'How helpful the hint is',
    },
    {
      label: 'Quality',
      value: evaluation.quality_score,
      icon: '⭐',
      color: '#9b59b6',
      description: 'Overall quality of the hint',
    },
    {
      label: 'Progress Alignment',
      value: evaluation.progress_alignment_score,
      icon: '🎯',
      color: '#e67e22',
      description: 'How well it matches your level',
    },
    {
      label: 'Pedagogical Value',
      value: evaluation.pedagogical_value_score,
      icon: '📚',
      color: '#e74c3c',
      description: 'Educational value',
    },
  ];

  const getAverageScore = () => {
    const sum = metrics.reduce((acc, metric) => acc + metric.value, 0);
    return (sum / metrics.length) * 100;
  };

  return (
    <div className="evaluation-metrics-container">
      <h3>📈 Hint Evaluation Metrics</h3>
      
      <div className="average-score">
        <div className="average-circle">
          <svg viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#f0f0f0"
              strokeWidth="10"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#667eea"
              strokeWidth="10"
              strokeDasharray={`${getAverageScore() * 2.827} 282.7`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="average-text">
            <span className="average-value">{getAverageScore().toFixed(0)}%</span>
            <span className="average-label">Overall</span>
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-header">
              <span className="metric-icon">{metric.icon}</span>
              <span className="metric-label">{metric.label}</span>
            </div>
            <div className="metric-bar-container">
              <div className="metric-bar">
                <div
                  className="metric-bar-fill"
                  style={{
                    width: `${metric.value * 100}%`,
                    backgroundColor: metric.color,
                  }}
                ></div>
              </div>
              <span className="metric-value">{(metric.value * 100).toFixed(0)}%</span>
            </div>
            <p className="metric-description">{metric.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvaluationMetrics;

