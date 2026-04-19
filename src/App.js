import React, { useState } from 'react';
import './App.css';
import ControlPanel from './components/ControlPanel';
import MeshGrid from './components/MeshGrid';
import ComplexityPanel from './components/ComplexityPanel';
import {
  initializeMeshData,
  performCircularShift,
  generateStage1Steps,
  generateStage2Steps,
} from './utils/shiftLogic';

function App() {
  const [p, setP] = useState(16);
  const [q, setQ] = useState(5);
  const [currentData, setCurrentData] = useState(() => initializeMeshData(16));
  const [shiftData, setShiftData] = useState(null);
  const [animationState, setAnimationState] = useState({
    stage: 'initial', // 'initial', 'stage1', 'stage2', 'complete'
    step: 0,
    animatingNodes: [],
  });

  const gridSize = Math.sqrt(p);

  const handleRun = (newP, newQ) => {
    setP(newP);
    setQ(newQ);
    setAnimationState({ stage: 'initial', step: 0, animatingNodes: [] });

    const initialData = initializeMeshData(newP);
    const shiftResult = performCircularShift(initialData, newQ, Math.sqrt(newP));
    setCurrentData(initialData);
    setShiftData(shiftResult);

    setTimeout(() => {
      startAnimation(newP, newQ);
    }, 500);
  };

  const startAnimation = (p, q) => {
    const gridSize = Math.sqrt(p);
    const stage1Steps = generateStage1Steps(p, q, gridSize);
    let currentStepIndex = 0;

    const animateStage1 = () => {
      if (currentStepIndex < stage1Steps.length) {
        const step = stage1Steps[currentStepIndex];
        const animatingNodes = step.affectedNodes.map((n) => n.to);
        setAnimationState({
          stage: 'stage1',
          step: currentStepIndex + 1,
          animatingNodes,
        });
        currentStepIndex++;
        setTimeout(animateStage1, 400);
      } else {
        currentStepIndex = 0;
        animateStage2();
      }
    };

    const animateStage2 = () => {
      const stage2Steps = generateStage2Steps(p, q, gridSize);
      if (currentStepIndex < stage2Steps.length) {
        const step = stage2Steps[currentStepIndex];
        const animatingNodes = step.affectedNodes.map((n) => n.to);
        setAnimationState({
          stage: 'stage2',
          step: currentStepIndex + 1,
          animatingNodes,
        });
        currentStepIndex++;
        setTimeout(animateStage2, 400);
      } else {
        setAnimationState({
          stage: 'complete',
          step: 0,
          animatingNodes: [],
        });
      }
    };

    animateStage1();
  };

  const handleReset = () => {
    setAnimationState({ stage: 'initial', step: 0, animatingNodes: [] });
    setCurrentData(initializeMeshData(p));
    setShiftData(null);
  };

  const getDisplayData = () => {
    if (animationState.stage === 'initial') {
      return currentData;
    }
    if (animationState.stage === 'stage1' && shiftData) {
      return shiftData.afterStage1;
    }
    if ((animationState.stage === 'stage2' || animationState.stage === 'complete') && shiftData) {
      return shiftData.afterStage2;
    }
    return currentData;
  };

  const getStageTitle = () => {
    if (animationState.stage === 'initial') {
      return 'Initial State - Before Circular Shift';
    }
    if (animationState.stage === 'stage1') {
      return `Stage 1: Row Shift (${animationState.step}/${Math.sqrt(p)} rows)`;
    }
    if (animationState.stage === 'stage2') {
      return `Stage 2: Column Shift (${animationState.step}/${Math.sqrt(p)} columns)`;
    }
    return 'Final State - After Complete Circular Shift';
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🔄 Mesh Circular Shift Visualizer</h1>
        <p>Interactive 2D Mesh Topology Permutation Animation</p>
      </header>

      <div className="app-container">
        <aside className="sidebar">
          <ControlPanel
            onRun={handleRun}
            onReset={handleReset}
            currentP={p}
            currentQ={q}
          />
        </aside>

        <main className="main-content">
          <div className="visualization-section">
            <MeshGrid
              data={getDisplayData()}
              gridSize={gridSize}
              stage={getStageTitle()}
              animatingNodes={animationState.animatingNodes}
              title={getStageTitle()}
            />
          </div>

          <div className="analysis-section">
            <ComplexityPanel p={p} q={q} />
          </div>
        </main>
      </div>

      <footer className="app-footer">
        <p>
          Circular q-shift: Node i transfers data to node (i + q) mod p
          <br />
          Efficiently implemented in 2 stages on 2D mesh topology
        </p>
      </footer>
    </div>
  );
}

export default App;
