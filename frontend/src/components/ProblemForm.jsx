import React, { useState } from 'react';
import './ProblemForm.css';

const ProblemForm = ({ onProblemSubmit, userId, setUserId }) => {
  const [problemId, setProblemId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!userId || !problemId || !title || !description) {
      alert('Please fill in all required fields');
      return;
    }

    onProblemSubmit({
      user_id: parseInt(userId),
      problem_id: parseInt(problemId),
      problem_data: {
        title,
        description,
        difficulty,
      },
    });
  };

  return (
    <div className="problem-form-container">
      <h2>📝 Problem Setup</h2>
      <form onSubmit={handleSubmit} className="problem-form">
        <div className="form-group">
          <label htmlFor="userId">
            User ID <span className="required">*</span>
          </label>
          <input
            type="number"
            id="userId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter your user ID"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="problemId">
            Problem ID <span className="required">*</span>
          </label>
          <input
            type="number"
            id="problemId"
            value={problemId}
            onChange={(e) => setProblemId(e.target.value)}
            placeholder="Enter problem ID"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="title">
            Problem Title <span className="required">*</span>
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Two Sum"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="difficulty">Difficulty</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">
            Problem Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter the problem description..."
            rows="6"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Start Coding
        </button>
      </form>
    </div>
  );
};

export default ProblemForm;

