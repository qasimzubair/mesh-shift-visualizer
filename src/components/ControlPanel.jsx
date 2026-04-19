import React, { useState } from 'react';
import { isPerfectSquare } from '../utils/shiftLogic';
import './ControlPanel.css';

const ControlPanel = ({ onRun, onReset, currentP, currentQ }) => {
  const [p, setP] = useState(currentP || 16);
  const [q, setQ] = useState(currentQ || 5);
  const [errors, setErrors] = useState({});

  const validateInputs = () => {
    const newErrors = {};

    // Validate p
    const pNum = parseInt(p, 10);
    if (isNaN(pNum) || pNum < 4 || pNum > 64) {
      newErrors.p = 'p must be between 4 and 64';
    } else if (!isPerfectSquare(pNum)) {
      newErrors.p = 'p must be a perfect square (4, 9, 16, 25, 36, 49, 64)';
    }

    // Validate q
    const qNum = parseInt(q, 10);
    if (isNaN(qNum) || qNum < 1 || qNum >= pNum) {
      newErrors.q = `q must be between 1 and ${pNum - 1}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRun = () => {
    if (validateInputs()) {
      onRun(parseInt(p, 10), parseInt(q, 10));
    }
  };

  const handleReset = () => {
    setErrors({});
    onReset();
  };

  const perfectSquares = [4, 9, 16, 25, 36, 49, 64];

  return (
    <div className="control-panel">
      <h2>Control Panel</h2>

      <div className="input-group">
        <label htmlFor="p-input">
          Mesh Size (p): Total nodes
          <span className="info-tooltip" title="p must be a perfect square: 4, 9, 16, 25, 36, 49, or 64">
            ℹ️
          </span>
        </label>
        <select
          id="p-input"
          value={p}
          onChange={(e) => setP(e.target.value)}
          className={errors.p ? 'error' : ''}
        >
          {perfectSquares.map((size) => (
            <option key={size} value={size}>
              {size} ({Math.sqrt(size)}×{Math.sqrt(size)} mesh)
            </option>
          ))}
        </select>
        {errors.p && <span className="error-message">{errors.p}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="q-input">
          Shift Amount (q):
          <span className="info-tooltip" title="q is the circular shift distance">
            ℹ️
          </span>
        </label>
        <input
          id="q-input"
          type="number"
          min="1"
          max={parseInt(p, 10) - 1}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className={errors.q ? 'error' : ''}
        />
        {errors.q && <span className="error-message">{errors.q}</span>}
      </div>

      <div className="button-group">
        <button onClick={handleRun} className="btn btn-primary">
          Run Animation
        </button>
        <button onClick={handleReset} className="btn btn-secondary">
          Reset
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
