/**
 * Circular Shift Logic for 2D Mesh Topology
 * Implements the 2-stage algorithm: row shift then column shift
 */

/**
 * Validates if p is a perfect square
 * @param {number} p - Total number of nodes
 * @returns {boolean}
 */
export const isPerfectSquare = (p) => {
  const sqrt = Math.sqrt(p);
  return sqrt === Math.floor(sqrt) && sqrt >= 2;
};

/**
 * Converts 1D node index to 2D grid coordinates
 * @param {number} nodeIndex - 0 to p-1
 * @param {number} gridSize - √p (rows and columns)
 * @returns {object} {row, col}
 */
export const indexTo2D = (nodeIndex, gridSize) => {
  return {
    row: Math.floor(nodeIndex / gridSize),
    col: nodeIndex % gridSize,
  };
};

/**
 * Converts 2D grid coordinates back to 1D index
 * @param {number} row - Row coordinate
 * @param {number} col - Column coordinate
 * @param {number} gridSize - √p (rows and columns)
 * @returns {number} 1D index
 */
export const coords2DToIndex = (row, col, gridSize) => {
  return row * gridSize + col;
};

/**
 * Performs Stage 1: Row Shift
 * Each node shifts within its row by (q mod √p) positions
 * @param {array} data - Array of node data values [0..p-1]
 * @param {number} q - Shift amount
 * @param {number} gridSize - √p
 * @returns {array} Data after stage 1
 */
export const stageOneRowShift = (data, q, gridSize) => {
  const p = data.length;
  const newData = new Array(p);
  const rowShiftAmount = q % gridSize;

  for (let i = 0; i < p; i++) {
    const { row, col } = indexTo2D(i, gridSize);
    // Shift within the same row
    const newCol = (col + rowShiftAmount) % gridSize;
    const sourceIndex = coords2DToIndex(row, newCol, gridSize);
    newData[i] = data[sourceIndex];
  }

  return newData;
};

/**
 * Performs Stage 2: Column Shift
 * Each node shifts within its column by ⌊q / √p⌋ positions
 * @param {array} data - Array of node data values [0..p-1]
 * @param {number} q - Shift amount
 * @param {number} gridSize - √p
 * @returns {array} Data after stage 2
 */
export const stageTwoColumnShift = (data, q, gridSize) => {
  const p = data.length;
  const newData = new Array(p);
  const colShiftAmount = Math.floor(q / gridSize);

  for (let i = 0; i < p; i++) {
    const { row, col } = indexTo2D(i, gridSize);
    // Shift within the same column
    const newRow = (row + colShiftAmount) % gridSize;
    const sourceIndex = coords2DToIndex(newRow, col, gridSize);
    newData[i] = data[sourceIndex];
  }

  return newData;
};

/**
 * Performs complete circular q-shift in two stages
 * @param {array} data - Array of node data values [0..p-1]
 * @param {number} q - Shift amount
 * @param {number} gridSize - √p
 * @returns {object} {initial, afterStage1, afterStage2}
 */
export const performCircularShift = (data, q, gridSize) => {
  const afterStage1 = stageOneRowShift(data, q, gridSize);
  const afterStage2 = stageTwoColumnShift(afterStage1, q, gridSize);

  return {
    initial: [...data],
    afterStage1,
    afterStage2,
  };
};

/**
 * Calculates complexity metrics
 * @param {number} p - Total nodes
 * @param {number} q - Shift amount
 * @returns {object} {rowShift, colShift, meshSteps, ringSteps}
 */
export const calculateComplexity = (p, q) => {
  const gridSize = Math.sqrt(p);
  const rowShift = q % gridSize;
  const colShift = Math.floor(q / gridSize);
  const meshSteps = rowShift + colShift;
  const ringSteps = Math.min(q, p - q);

  return {
    rowShift,
    colShift,
    meshSteps,
    ringSteps,
    efficiency: ((ringSteps - meshSteps) / ringSteps * 100).toFixed(2),
  };
};

/**
 * Generates animation steps for stage 1 (row shift)
 * Returns array of intermediate states
 * @param {number} p - Total nodes
 * @param {number} q - Shift amount
 * @param {number} gridSize - √p
 * @returns {array} Array of {affectedNodes, currentRow}
 */
export const generateStage1Steps = (p, q, gridSize) => {
  const rowShiftAmount = q % gridSize;
  const steps = [];

  for (let row = 0; row < gridSize; row++) {
    const affectedNodes = [];
    for (let col = 0; col < gridSize; col++) {
      const sourceIndex = coords2DToIndex(row, col, gridSize);
      const newCol = (col + rowShiftAmount) % gridSize;
      const destIndex = coords2DToIndex(row, newCol, gridSize);
      affectedNodes.push({ from: sourceIndex, to: destIndex });
    }
    steps.push({ row, affectedNodes });
  }

  return steps;
};

/**
 * Generates animation steps for stage 2 (column shift)
 * Returns array of intermediate states
 * @param {number} p - Total nodes
 * @param {number} q - Shift amount
 * @param {number} gridSize - √p
 * @returns {array} Array of {affectedNodes, currentCol}
 */
export const generateStage2Steps = (p, q, gridSize) => {
  const colShiftAmount = Math.floor(q / gridSize);
  const steps = [];

  for (let col = 0; col < gridSize; col++) {
    const affectedNodes = [];
    for (let row = 0; row < gridSize; row++) {
      const sourceIndex = coords2DToIndex(row, col, gridSize);
      const newRow = (row + colShiftAmount) % gridSize;
      const destIndex = coords2DToIndex(newRow, col, gridSize);
      affectedNodes.push({ from: sourceIndex, to: destIndex });
    }
    steps.push({ col, affectedNodes });
  }

  return steps;
};

/**
 * Initializes mesh data (each node contains its index)
 * @param {number} p - Total nodes
 * @returns {array} Data array [0, 1, 2, ..., p-1]
 */
export const initializeMeshData = (p) => {
  return Array.from({ length: p }, (_, i) => i);
};
