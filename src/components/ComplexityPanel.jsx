import React, { useMemo } from 'react';
import { calculateComplexity } from '../utils/shiftLogic';
import './ComplexityPanel.css';

const ComplexityPanel = ({ p, q }) => {
  const complexity = useMemo(() => {
    if (!p || !q) return null;
    return calculateComplexity(p, q);
  }, [p, q]);

  if (!complexity) {
    return <div className="complexity-panel">Enter p and q to see analysis</div>;
  }

  const maxSteps = Math.max(complexity.meshSteps, complexity.ringSteps);

  return (
    <div className="complexity-panel">
      <h2>Complexity Analysis</h2>

      <div className="metrics-grid">
        <div className="metric-card">
          <label>Mesh Size (p)</label>
          <div className="metric-value">{p}</div>
          <div className="metric-sub">Grid: {Math.sqrt(p)}×{Math.sqrt(p)}</div>
        </div>

        <div className="metric-card">
          <label>Shift Amount (q)</label>
          <div className="metric-value">{q}</div>
        </div>

        <div className="metric-card">
          <label>Stage 1: Row Shift</label>
          <div className="metric-value">{complexity.rowShift}</div>
          <div className="metric-sub">q mod √p</div>
        </div>

        <div className="metric-card">
          <label>Stage 2: Column Shift</label>
          <div className="metric-value">{complexity.colShift}</div>
          <div className="metric-sub">⌊q / √p⌋</div>
        </div>
      </div>

      <div className="comparison-section">
        <h3>Algorithm Comparison</h3>

        <div className="comparison-table">
          <div className="table-row header-row">
            <div className="table-cell">Algorithm</div>
            <div className="table-cell">Steps</div>
            <div className="table-cell">Visual</div>
          </div>

          <div className="table-row">
            <div className="table-cell">Mesh (2D)</div>
            <div className="table-cell mesh-steps">{complexity.meshSteps}</div>
            <div className="table-cell">
              <div className="bar-container">
                <div
                  className="bar mesh-bar"
                  style={{ width: `${(complexity.meshSteps / maxSteps) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="table-row">
            <div className="table-cell">Ring (Naive)</div>
            <div className="table-cell ring-steps">{complexity.ringSteps}</div>
            <div className="table-cell">
              <div className="bar-container">
                <div
                  className="bar ring-bar"
                  style={{ width: `${(complexity.ringSteps / maxSteps) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="efficiency-box">
          <div className="efficiency-stat">
            <span className="label">Mesh Efficiency Gain:</span>
            <span className="value">{complexity.efficiency}%</span>
          </div>
          <div className="efficiency-stat">
            <span className="label">Steps Saved:</span>
            <span className="value">{complexity.ringSteps - complexity.meshSteps}</span>
          </div>
        </div>
      </div>

      <div className="formula-section">
        <h3>Formulas</h3>
        <div className="formula-box">
          <div className="formula-row">
            <span className="formula-label">Mesh Steps:</span>
            <code className="formula-code">(q mod √p) + ⌊q / √p⌋</code>
          </div>
          <div className="formula-row">
            <span className="formula-label">Ring Steps:</span>
            <code className="formula-code">min{'{q, p-q}'}</code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplexityPanel;
