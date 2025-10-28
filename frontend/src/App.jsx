import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

import ProblemForm from './components/ProblemForm';
import CodeEditor from './components/CodeEditor';
import HintDisplay from './components/HintDisplay';
import ProgressTracker from './components/ProgressTracker';
import EvaluationMetrics from './components/EvaluationMetrics';
import { hintAPI } from './services/api';

function App() {
  const [userId, setUserId] = useState('');
  const [problemData, setProblemData] = useState(null);
  const [code, setCode] = useState('# Write your code here\n');
  const [hints, setHints] = useState([]);
  const [userProgress, setUserProgress] = useState(null);
  const [latestEvaluation, setLatestEvaluation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [autoCheckEnabled, setAutoCheckEnabled] = useState(false);

  // Auto-check for hints every 30 seconds when enabled
  useEffect(() => {
    if (!autoCheckEnabled || !problemData || !userId) return;

    const interval = setInterval(async () => {
      try {
        const response = await hintAPI.checkAutoTrigger({
          user_id: parseInt(userId),
          problem_id: problemData.problem_id,
          user_code: code,
        });

        if (response.should_trigger) {
          toast.info('🤖 Auto-hint triggered!', {
            position: 'top-right',
            autoClose: 3000,
          });
          
          setHints((prev) => [response, ...prev]);
          setUserProgress(response.user_progress);
          setLatestEvaluation(response.evaluation);
        }
      } catch (error) {
        console.error('Auto-check error:', error);
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [autoCheckEnabled, problemData, userId, code]);

  const handleProblemSubmit = (data) => {
    setProblemData({
      ...data.problem_data,
      problem_id: data.problem_id,
    });
    toast.success('✅ Problem setup complete! Start coding.', {
      position: 'top-right',
      autoClose: 3000,
    });
  };

  const handleRequestHint = async () => {
    if (!userId || !problemData) {
      toast.error('❌ Please set up the problem first!', {
        position: 'top-right',
        autoClose: 3000,
      });
      return;
    }

    if (!code.trim() || code.trim() === '# Write your code here') {
      toast.error('❌ Please write some code first!', {
        position: 'top-right',
        autoClose: 3000,
      });
      return;
    }

    setLoading(true);
    try {
      const response = await hintAPI.requestHint({
        user_id: parseInt(userId),
        problem_id: problemData.problem_id,
        user_code: code,
        problem_data: {
          title: problemData.title,
          description: problemData.description,
          difficulty: problemData.difficulty,
        },
      });

      setHints((prev) => [response, ...prev]);
      setUserProgress(response.user_progress);
      setLatestEvaluation(response.evaluation);

      toast.success('💡 Hint generated successfully!', {
        position: 'top-right',
        autoClose: 3000,
      });
    } catch (error) {
      console.error('Error requesting hint:', error);
      toast.error('❌ Failed to generate hint. Please try again.', {
        position: 'top-right',
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset everything?')) {
      setProblemData(null);
      setCode('# Write your code here\n');
      setHints([]);
      setUserProgress(null);
      setLatestEvaluation(null);
      setAutoCheckEnabled(false);
      toast.info('🔄 Reset complete!', {
        position: 'top-right',
        autoClose: 2000,
      });
    }
  };

  return (
    <div className="App">
      <ToastContainer />
      
      <header className="app-header">
        <div className="header-content">
          <h1>AI-Powered Hint Generation System</h1>
          <p>Get intelligent hints to solve coding problems</p>
        </div>
      </header>

      <main className="app-main">
        {!problemData ? (
          <ProblemForm
            onProblemSubmit={handleProblemSubmit}
            userId={userId}
            setUserId={setUserId}
          />
        ) : (
          <div className="workspace">
            <div className="workspace-header">
              <div className="workspace-title">
                <h2>{problemData.title}</h2>
                <span className={`difficulty-badge ${problemData.difficulty}`}>
                  {problemData.difficulty}
                </span>
              </div>
              <button onClick={handleReset} className="reset-btn">
                🔄 Reset
              </button>
            </div>

            <div className="workspace-grid">
              <div className="left-panel">
                <div className="problem-description">
                  <h3>📋 Problem Description</h3>
                  <p>{problemData.description}</p>
                </div>

                <CodeEditor code={code} onChange={setCode} language="python" />

                <div className="action-buttons">
                  <button
                    onClick={handleRequestHint}
                    disabled={loading}
                    className="hint-btn"
                  >
                    {loading ? '⏳ Generating...' : '💡 Request Hint'}
                  </button>
                  
                  <label className="auto-check-toggle">
                    <input
                      type="checkbox"
                      checked={autoCheckEnabled}
                      onChange={(e) => setAutoCheckEnabled(e.target.checked)}
                    />
                    <span>🤖 Auto-check for hints</span>
                  </label>
                </div>

                {userProgress && (
                  <ProgressTracker
                    userProgress={userProgress}
                    problemData={problemData}
                  />
                )}
              </div>

              <div className="right-panel">
                <HintDisplay hints={hints} loading={loading} />
                
                {latestEvaluation && (
                  <EvaluationMetrics evaluation={latestEvaluation} />
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>All rights reserved @Kee</p>
      </footer>
    </div>
  );
}

export default App;

