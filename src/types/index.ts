// Node types for the pathfinding grid
export interface GridNode {
  row: number;
  col: number;
  isStart: boolean;
  isEnd: boolean;
  isWall: boolean;
  isVisited: boolean;
  isPath: boolean;
  distance: number;
  heuristic: number;
  totalCost: number;
  previousNode: GridNode | null;
  weight: number;
}

export type NodeType = 'empty' | 'start' | 'end' | 'wall' | 'visited' | 'path' | 'weight';

// Algorithm types
export type AlgorithmType = 'dijkstra' | 'astar' | 'bfs' | 'dfs' | 'greedy';

export interface AlgorithmInfo {
  id: AlgorithmType;
  name: string;
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  weighted: boolean;
  optimal: boolean;
  complete: boolean;
}

// Algorithm result
export interface AlgorithmResult {
  visitedNodesInOrder: GridNode[];
  shortestPath: GridNode[];
  executionTime: number;
  nodesExplored: number;
  pathLength: number;
  pathCost: number;
}

// Grid state
export interface GridState {
  grid: GridNode[][];
  rows: number;
  cols: number;
  startNode: { row: number; col: number };
  endNode: { row: number; col: number };
  isRunning: boolean;
  isFinished: boolean;
  currentAlgorithm: AlgorithmType;
  animationSpeed: number;
  mouseIsPressed: boolean;
  currentTool: 'wall' | 'weight' | 'eraser' | 'start' | 'end';
  result: AlgorithmResult | null;
}

// Animation state
export interface AnimationState {
  isAnimating: boolean;
  isPaused: boolean;
  currentStep: number;
  totalSteps: number;
}

// Stats for display
export interface AlgorithmStats {
  nodesExplored: number;
  pathLength: number;
  pathCost: number;
  executionTime: number;
}

// Maze generation types
export type MazeType = 'recursive-division' | 'random' | 'spiral' | 'stair';

// Control panel props
export interface ControlPanelProps {
  onVisualize: () => void;
  onClear: () => void;
  onClearPath: () => void;
  onGenerateMaze: (type: MazeType) => void;
  isRunning: boolean;
  isFinished: boolean;
}
