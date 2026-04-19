import React from 'react';
import './AnimationVisualization.css';

const AnimationVisualization = ({ stage, gridSize, animatingNodes }) => {
  if (!animatingNodes || animatingNodes.length === 0) {
    return null;
  }

  const renderArrows = () => {
    if (stage.includes('Row Shift')) {
      return <div className="arrows-horizontal">→ →→ →</div>;
    } else if (stage.includes('Column Shift')) {
      return <div className="arrows-vertical">↓ ↓ ↓</div>;
    }
    return null;
  };

  return (
    <div className="animation-visualization">
      <div className="animation-info">
        <span className="stage-indicator">{animatingNodes.length} nodes active</span>
        <div className="animation-arrows">{renderArrows()}</div>
      </div>
    </div>
  );
};

export default AnimationVisualization;
