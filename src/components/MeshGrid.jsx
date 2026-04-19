import React, { useMemo } from 'react';
import { indexTo2D } from '../utils/shiftLogic';
import AnimationVisualization from './AnimationVisualization';
import './MeshGrid.css';

const MeshGrid = ({ data, gridSize, stage, animatingNodes, title }) => {
  const nodes = useMemo(() => {
    return Array.from({ length: data.length }, (_, i) => ({
      index: i,
      data: data[i],
      ...indexTo2D(i, gridSize),
    }));
  }, [data, gridSize]);

  const getNodeClass = (nodeIndex) => {
    let classes = 'mesh-node';
    if (animatingNodes && animatingNodes.includes(nodeIndex)) {
      classes += ' animating';
    }
    return classes;
  };

  return (
    <div className="mesh-grid-container">
      <h3>{title}</h3>
      <AnimationVisualization stage={stage} gridSize={gridSize} animatingNodes={animatingNodes} />
      <div className="mesh-grid" style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}>
        {nodes.map((node) => (
          <div key={node.index} className={getNodeClass(node.index)}>
            <div className="node-index">N{node.index}</div>
            <div className="node-data">{node.data}</div>
          </div>
        ))}
      </div>
      {stage && <div className="stage-label">{stage}</div>}
    </div>
  );
};

export default MeshGrid;
