import React, { useState, useEffect } from 'react';
import './StudentPerformanceApp.css';

const StudentPerformanceApp = () => {
  const [formData, setFormData] = useState({
    attendance: 85,
    homework_score: 90,
    participation: 80,
    previous_gpa: 3.5,
    study_hours: 10,
    class_engagement: 85,
    assignment_completion: 95
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [historyList, setHistoryList] = useState([]);

  // Load history from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('predictions');
    if (saved) {
      setHistoryList(JSON.parse(saved));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
    setError('');
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        const result = {
          id: Date.now(),
          timestamp: new Date().toLocaleString(),
          input: formData,
          output: data.output
        };

        setPrediction(result.output);

        // Save to history
        const updated = [result, ...historyList].slice(0, 10);
        setHistoryList(updated);
        localStorage.setItem('predictions', JSON.stringify(updated));
      } else {
        setError(data.error || 'Prediction failed');
      }
    } catch (err) {
      setError(`Connection error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      attendance: 85,
      homework_score: 90,
      participation: 80,
      previous_gpa: 3.5,
      study_hours: 10,
      class_engagement: 85,
      assignment_completion: 95
    });
    setPrediction(null);
    setError('');
  };

  const handleLoadHistory = (item) => {
    setFormData(item.input);
    setPrediction(item.output);
  };

  const getGradeColor = (grade) => {
    if (grade >= 90) return '#27ae60';
    if (grade >= 80) return '#3498db';
    if (grade >= 70) return '#f39c12';
    if (grade >= 60) return '#e67e22';
    return '#e74c3c';
  };

  return (
    <div className="container">
      <header className="header">
        <h1>📚 Student Performance Predictor</h1>
        <p>Predict student final grades based on academic metrics</p>
      </header>

      <div className="main-content">
        {/* Input Form */}
        <div className="form-section">
          <h2>Input Student Metrics</h2>
          <form onSubmit={handlePredict}>
            <div className="form-grid">
              <div className="form-group">
                <label>Attendance (%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  name="attendance"
                  value={formData.attendance}
                  onChange={handleInputChange}
                />
                <span className="value-display">{formData.attendance}%</span>
              </div>

              <div className="form-group">
                <label>Homework Score</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  name="homework_score"
                  value={formData.homework_score}
                  onChange={handleInputChange}
                />
                <span className="value-display">{formData.homework_score}</span>
              </div>

              <div className="form-group">
                <label>Participation</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  name="participation"
                  value={formData.participation}
                  onChange={handleInputChange}
                />
                <span className="value-display">{formData.participation}</span>
              </div>

              <div className="form-group">
                <label>Previous GPA</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="4"
                  name="previous_gpa"
                  value={formData.previous_gpa}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Study Hours/Week</label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="40"
                  name="study_hours"
                  value={formData.study_hours}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Class Engagement</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  name="class_engagement"
                  value={formData.class_engagement}
                  onChange={handleInputChange}
                />
                <span className="value-display">{formData.class_engagement}</span>
              </div>

              <div className="form-group">
                <label>Assignment Completion (%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  name="assignment_completion"
                  value={formData.assignment_completion}
                  onChange={handleInputChange}
                />
                <span className="value-display">{formData.assignment_completion}%</span>
              </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="button-group">
              <button type="submit" disabled={loading} className="btn-predict">
                {loading ? '⏳ Predicting...' : '🔮 Predict Grade'}
              </button>
              <button type="button" onClick={handleReset} className="btn-reset">
                🔄 Reset
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {prediction && (
          <div className="result-section">
            <h2>Prediction Result</h2>
            <div className="result-card">
              <div
                className="grade-display"
                style={{ borderColor: getGradeColor(prediction.predicted_grade) }}
              >
                <div className="grade-value" style={{ color: getGradeColor(prediction.predicted_grade) }}>
                  {prediction.predicted_grade.toFixed(2)}
                </div>
                <div className="grade-label">Predicted Grade</div>
              </div>

              <div className="metrics">
                <div className="metric">
                  <span>Confidence:</span>
                  <span className="metric-value">{prediction.confidence}%</span>
                </div>
                <div className="metric">
                  <span>Interpretation:</span>
                  <span className="metric-value">{prediction.interpretation}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* History */}
        {historyList.length > 0 && (
          <div className="history-section">
            <h2>Prediction History</h2>
            <div className="history-list">
              {historyList.map((item, idx) => (
                <div key={item.id} className="history-item" onClick={() => handleLoadHistory(item)}>
                  <div className="history-info">
                    <span className="history-grade">{item.output.predicted_grade.toFixed(2)}</span>
                    <span className="history-time">{item.timestamp}</span>
                  </div>
                  <span className="history-hint">Click to reload</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <footer className="footer">
        <p>🎓 ML Project - Student Performance Prediction | v1.0</p>
      </footer>
    </div>
  );
};

export default StudentPerformanceApp;
