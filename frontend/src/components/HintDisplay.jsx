import React from 'react';
import './HintDisplay.css';

const HintDisplay = ({ hints, loading }) => {
  const getHintTypeIcon = (type) => {
    const icons = {
      conceptual: '💡',
      approach: '🎯',
      implementation: '⚙️',
      debug: '🐛',
    };
    return icons[type] || '💡';
  };

  const getHintTypeColor = (type) => {
    const colors = {
      conceptual: '#3498db',
      approach: '#9b59b6',
      implementation: '#e67e22',
      debug: '#e74c3c',
    };
    return colors[type] || '#3498db';
  };

  const getLevelColor = (level) => {
    const colors = {
      1: '#27ae60',
      2: '#2ecc71',
      3: '#f39c12',
      4: '#e67e22',
      5: '#e74c3c',
    };
    return colors[level] || '#3498db';
  };

  if (loading) {
    return (
      <div className="hint-display-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Generating hint...</p>
        </div>
      </div>
    );
  }

  if (hints.length === 0) {
    return (
      <div className="hint-display-container">
        <div className="no-hints">
          <p>💭 No hints yet. Request a hint when you need help!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hint-display-container">
      <h3>💡 Hints History</h3>
      <div className="hints-list">
        {hints.map((hintData, index) => (
          <div key={index} className="hint-card">
            <div className="hint-header">
              <div className="hint-meta">
                <span
                  className="hint-type-badge"
                  style={{ backgroundColor: getHintTypeColor(hintData.hint.type) }}
                >
                  {getHintTypeIcon(hintData.hint.type)} {hintData.hint.type}
                </span>
                <span
                  className="hint-level-badge"
                  style={{ backgroundColor: getLevelColor(hintData.hint.level) }}
                >
                  Level {hintData.hint.level}
                </span>
              </div>
              <span className="hint-number">#{hints.length - index}</span>
            </div>
            <div className="hint-content">
              <p>{hintData.hint.content}</p>
            </div>
            {hintData.evaluation && (
              <div className="hint-evaluation">
                <div className="evaluation-scores">
                  <div className="score-item">
                    <span className="score-label">Safety</span>
                    <div className="score-bar">
                      <div
                        className="score-fill"
                        style={{
                          width: `${hintData.evaluation.safety_score * 100}%`,
                          backgroundColor: '#27ae60',
                        }}
                      ></div>
                    </div>
                    <span className="score-value">
                      {(hintData.evaluation.safety_score * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">Helpful</span>
                    <div className="score-bar">
                      <div
                        className="score-fill"
                        style={{
                          width: `${hintData.evaluation.helpfulness_score * 100}%`,
                          backgroundColor: '#3498db',
                        }}
                      ></div>
                    </div>
                    <span className="score-value">
                      {(hintData.evaluation.helpfulness_score * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">Quality</span>
                    <div className="score-bar">
                      <div
                        className="score-fill"
                        style={{
                          width: `${hintData.evaluation.quality_score * 100}%`,
                          backgroundColor: '#9b59b6',
                        }}
                      ></div>
                    </div>
                    <span className="score-value">
                      {(hintData.evaluation.quality_score * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HintDisplay;

