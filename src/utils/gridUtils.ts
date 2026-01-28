import { GridNode } from '../types';

/**
 * Creates a new grid node with default values
 */
export const createNode = (row: number, col: number): GridNode => ({
  row,
  col,
  isStart: false,
  isEnd: false,
  isWall: false,
  isVisited: false,
  isPath: false,
  distance: Infinity,
  heuristic: 0,
  totalCost: Infinity,
  previousNode: null,
  weight: 1,
});

/**
 * Creates an initial grid with given dimensions
 */
export const createGrid = (rows: number, cols: number): GridNode[][] => {
  const grid: GridNode[][] = [];
  for (let row = 0; row < rows; row++) {
    const currentRow: GridNode[] = [];
    for (let col = 0; col < cols; col++) {
      currentRow.push(createNode(row, col));
    }
    grid.push(currentRow);
  }
  return grid;
};

/**
 * Gets the neighbors of a node (4-directional)
 */
export const getNeighbors = (node: GridNode, grid: GridNode[][]): GridNode[] => {
  const neighbors: GridNode[] = [];
  const { row, col } = node;
  const rows = grid.length;
  const cols = grid[0].length;

  // Up
  if (row > 0) neighbors.push(grid[row - 1][col]);
  // Down
  if (row < rows - 1) neighbors.push(grid[row + 1][col]);
  // Left
  if (col > 0) neighbors.push(grid[row][col - 1]);
  // Right
  if (col < cols - 1) neighbors.push(grid[row][col + 1]);

  return neighbors;
};

/**
 * Gets all unvisited neighbors of a node
 */
export const getUnvisitedNeighbors = (node: GridNode, grid: GridNode[][]): GridNode[] => {
  return getNeighbors(node, grid).filter(neighbor => !neighbor.isVisited && !neighbor.isWall);
};

/**
 * Calculates Manhattan distance heuristic
 */
export const manhattanDistance = (nodeA: GridNode, nodeB: GridNode): number => {
  return Math.abs(nodeA.row - nodeB.row) + Math.abs(nodeA.col - nodeB.col);
};

/**
 * Calculates Euclidean distance heuristic
 */
export const euclideanDistance = (nodeA: GridNode, nodeB: GridNode): number => {
  return Math.sqrt(
    Math.pow(nodeA.row - nodeB.row, 2) + Math.pow(nodeA.col - nodeB.col, 2)
  );
};

/**
 * Reconstructs the path from end to start
 */
export const reconstructPath = (endNode: GridNode): GridNode[] => {
  const path: GridNode[] = [];
  let currentNode: GridNode | null = endNode;
  
  while (currentNode !== null) {
    path.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  
  return path;
};

/**
 * Resets the grid for a new visualization (keeps walls)
 */
export const resetGridForVisualization = (grid: GridNode[][]): GridNode[][] => {
  return grid.map(row =>
    row.map(node => ({
      ...node,
      isVisited: false,
      isPath: false,
      distance: Infinity,
      heuristic: 0,
      totalCost: Infinity,
      previousNode: null,
    }))
  );
};

/**
 * Completely clears the grid
 */
export const clearGrid = (grid: GridNode[][]): GridNode[][] => {
  return grid.map(row =>
    row.map(node => ({
      ...node,
      isWall: false,
      isVisited: false,
      isPath: false,
      distance: Infinity,
      heuristic: 0,
      totalCost: Infinity,
      previousNode: null,
      weight: 1,
    }))
  );
};

/**
 * Deep clones the grid
 */
export const cloneGrid = (grid: GridNode[][]): GridNode[][] => {
  return grid.map(row =>
    row.map(node => ({
      ...node,
      previousNode: null, // Don't clone references
    }))
  );
};

/**
 * Calculates the total cost of a path
 */
export const calculatePathCost = (path: GridNode[]): number => {
  return path.reduce((sum, node) => sum + node.weight, 0);
};

/**
 * Sorts nodes by distance (for Dijkstra)
 */
export const sortNodesByDistance = (nodes: GridNode[]): GridNode[] => {
  return [...nodes].sort((a, b) => a.distance - b.distance);
};

/**
 * Sorts nodes by total cost (for A*)
 */
export const sortNodesByTotalCost = (nodes: GridNode[]): GridNode[] => {
  return [...nodes].sort((a, b) => a.totalCost - b.totalCost);
};

/**
 * Gets all nodes from the grid as a flat array
 */
export const getAllNodes = (grid: GridNode[][]): GridNode[] => {
  return grid.flat();
};

/**
 * Generates a random position on the grid
 */
export const getRandomPosition = (rows: number, cols: number): { row: number; col: number } => {
  return {
    row: Math.floor(Math.random() * rows),
    col: Math.floor(Math.random() * cols),
  };
};

/**
 * Checks if a position is valid on the grid
 */
export const isValidPosition = (row: number, col: number, rows: number, cols: number): boolean => {
  return row >= 0 && row < rows && col >= 0 && col < cols;
};

/**
 * Formats time in milliseconds to a readable string
 */
export const formatTime = (ms: number): string => {
  if (ms < 1) return `${(ms * 1000).toFixed(2)}μs`;
  if (ms < 1000) return `${ms.toFixed(2)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
};

/**
 * Delay utility for animations
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};
