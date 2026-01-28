import { create } from 'zustand';
import { GridNode, AlgorithmType, AlgorithmResult, MazeType } from '../types';
import { createGrid, createNode, resetGridForVisualization, clearGrid, cloneGrid } from '../utils/gridUtils';
import { runAlgorithm } from '../algorithms';
import { generateMaze } from '../algorithms/mazeGeneration';

const DEFAULT_ROWS = 25;
const DEFAULT_COLS = 50;
const DEFAULT_START = { row: 12, col: 5 };
const DEFAULT_END = { row: 12, col: 44 };

interface GridStore {
  // Grid state
  grid: GridNode[][];
  rows: number;
  cols: number;
  startNode: { row: number; col: number };
  endNode: { row: number; col: number };

  // Algorithm state
  currentAlgorithm: AlgorithmType;
  result: AlgorithmResult | null;

  // Animation state
  isRunning: boolean;
  isFinished: boolean;
  animationSpeed: number;
  visitedAnimationIndex: number;
  pathAnimationIndex: number;

  // Interaction state
  mouseIsPressed: boolean;
  currentTool: 'wall' | 'weight' | 'eraser' | 'start' | 'end';
  isDraggingStart: boolean;
  isDraggingEnd: boolean;

  // Actions
  initializeGrid: () => void;
  setAlgorithm: (algorithm: AlgorithmType) => void;
  setAnimationSpeed: (speed: number) => void;
  setCurrentTool: (tool: 'wall' | 'weight' | 'eraser' | 'start' | 'end') => void;

  // Mouse handlers
  handleMouseDown: (row: number, col: number) => void;
  handleMouseEnter: (row: number, col: number) => void;
  handleMouseUp: () => void;

  // Grid operations
  toggleWall: (row: number, col: number) => void;
  setWeight: (row: number, col: number, weight: number) => void;
  moveStartNode: (row: number, col: number) => void;
  moveEndNode: (row: number, col: number) => void;
  clearGridCompletely: () => void;
  clearPath: () => void;
  generateMazePattern: (type: MazeType) => void;

  // Visualization
  runVisualization: () => Promise<void>;
  stopVisualization: () => void;
  setNodeVisited: (row: number, col: number) => void;
  setNodePath: (row: number, col: number) => void;

  // Resize
  resizeGrid: (rows: number, cols: number) => void;
}

export const useGridStore = create<GridStore>((set, get) => ({
  // Initial state
  grid: [],
  rows: DEFAULT_ROWS,
  cols: DEFAULT_COLS,
  startNode: DEFAULT_START,
  endNode: DEFAULT_END,

  currentAlgorithm: 'astar',
  result: null,

  isRunning: false,
  isFinished: false,
  animationSpeed: 10,
  visitedAnimationIndex: 0,
  pathAnimationIndex: 0,

  mouseIsPressed: false,
  currentTool: 'wall',
  isDraggingStart: false,
  isDraggingEnd: false,

  // Initialize grid
  initializeGrid: () => {
    const { rows, cols, startNode, endNode } = get();
    const grid = createGrid(rows, cols);
    grid[startNode.row][startNode.col].isStart = true;
    grid[endNode.row][endNode.col].isEnd = true;
    set({ grid, isFinished: false, result: null });
  },

  // Set algorithm
  setAlgorithm: (algorithm) => {
    set({ currentAlgorithm: algorithm });
  },

  // Set animation speed
  setAnimationSpeed: (speed) => {
    set({ animationSpeed: speed });
  },

  // Set current tool
  setCurrentTool: (tool) => {
    set({ currentTool: tool });
  },

  // Mouse handlers
  handleMouseDown: (row, col) => {
    const { grid, startNode, endNode, currentTool } = get();
    const node = grid[row][col];

    if (node.isStart) {
      set({ mouseIsPressed: true, isDraggingStart: true });
      return;
    }

    if (node.isEnd) {
      set({ mouseIsPressed: true, isDraggingEnd: true });
      return;
    }

    set({ mouseIsPressed: true });

    if (currentTool === 'wall') {
      get().toggleWall(row, col);
    } else if (currentTool === 'weight') {
      get().setWeight(row, col, 5);
    } else if (currentTool === 'eraser') {
      const newGrid = [...grid];
      newGrid[row][col] = { ...newGrid[row][col], isWall: false, weight: 1 };
      set({ grid: newGrid });
    }
  },

  handleMouseEnter: (row, col) => {
    const { mouseIsPressed, isDraggingStart, isDraggingEnd, grid, currentTool } = get();
    if (!mouseIsPressed) return;

    if (isDraggingStart) {
      get().moveStartNode(row, col);
      return;
    }

    if (isDraggingEnd) {
      get().moveEndNode(row, col);
      return;
    }

    const node = grid[row][col];
    if (node.isStart || node.isEnd) return;

    if (currentTool === 'wall') {
      get().toggleWall(row, col);
    } else if (currentTool === 'weight') {
      get().setWeight(row, col, 5);
    } else if (currentTool === 'eraser') {
      const newGrid = [...grid];
      newGrid[row][col] = { ...newGrid[row][col], isWall: false, weight: 1 };
      set({ grid: newGrid });
    }
  },

  handleMouseUp: () => {
    set({ mouseIsPressed: false, isDraggingStart: false, isDraggingEnd: false });
  },

  // Toggle wall
  toggleWall: (row, col) => {
    const { grid, startNode, endNode } = get();
    if (
      (row === startNode.row && col === startNode.col) ||
      (row === endNode.row && col === endNode.col)
    ) {
      return;
    }

    const newGrid = grid.map((r, rowIndex) =>
      r.map((node, colIndex) => {
        if (rowIndex === row && colIndex === col) {
          return { ...node, isWall: !node.isWall, weight: 1 };
        }
        return node;
      })
    );

    set({ grid: newGrid });
  },

  // Set weight
  setWeight: (row, col, weight) => {
    const { grid, startNode, endNode } = get();
    if (
      (row === startNode.row && col === startNode.col) ||
      (row === endNode.row && col === endNode.col)
    ) {
      return;
    }

    const newGrid = grid.map((r, rowIndex) =>
      r.map((node, colIndex) => {
        if (rowIndex === row && colIndex === col) {
          return { ...node, weight, isWall: false };
        }
        return node;
      })
    );

    set({ grid: newGrid });
  },

  // Move start node
  moveStartNode: (row, col) => {
    const { grid, endNode } = get();
    if (row === endNode.row && col === endNode.col) return;
    if (grid[row][col].isWall) return;

    const newGrid = grid.map((r, rowIndex) =>
      r.map((node, colIndex) => {
        if (node.isStart) {
          return { ...node, isStart: false };
        }
        if (rowIndex === row && colIndex === col) {
          return { ...node, isStart: true, isWall: false };
        }
        return node;
      })
    );

    set({ grid: newGrid, startNode: { row, col } });
  },

  // Move end node
  moveEndNode: (row, col) => {
    const { grid, startNode } = get();
    if (row === startNode.row && col === startNode.col) return;
    if (grid[row][col].isWall) return;

    const newGrid = grid.map((r, rowIndex) =>
      r.map((node, colIndex) => {
        if (node.isEnd) {
          return { ...node, isEnd: false };
        }
        if (rowIndex === row && colIndex === col) {
          return { ...node, isEnd: true, isWall: false };
        }
        return node;
      })
    );

    set({ grid: newGrid, endNode: { row, col } });
  },

  // Clear grid completely
  clearGridCompletely: () => {
    const { grid, startNode, endNode } = get();
    const newGrid = clearGrid(grid);
    newGrid[startNode.row][startNode.col].isStart = true;
    newGrid[endNode.row][endNode.col].isEnd = true;
    set({ grid: newGrid, isFinished: false, result: null });
  },

  // Clear path only
  clearPath: () => {
    const { grid, startNode, endNode } = get();
    const newGrid = resetGridForVisualization(grid);
    newGrid[startNode.row][startNode.col].isStart = true;
    newGrid[endNode.row][endNode.col].isEnd = true;
    set({ grid: newGrid, isFinished: false, result: null });
  },

  // Generate maze
  generateMazePattern: (type) => {
    const { rows, cols, startNode, endNode } = get();
    
    // Clear grid first
    get().clearGridCompletely();
    
    const walls = generateMaze(get().grid, type, startNode, endNode);
    const grid = get().grid;

    const newGrid = grid.map((row) =>
      row.map((node) => ({ ...node, isWall: false }))
    );

    // Add walls with animation timing
    walls.forEach((wall) => {
      if (
        !(wall.row === startNode.row && wall.col === startNode.col) &&
        !(wall.row === endNode.row && wall.col === endNode.col)
      ) {
        newGrid[wall.row][wall.col].isWall = true;
      }
    });

    newGrid[startNode.row][startNode.col].isStart = true;
    newGrid[endNode.row][endNode.col].isEnd = true;

    set({ grid: newGrid });
  },

  // Run visualization
  runVisualization: async () => {
    const { grid, startNode, endNode, currentAlgorithm, animationSpeed, isRunning } = get();

    if (isRunning) return;

    // Clear previous visualization
    get().clearPath();
    
    set({ isRunning: true, isFinished: false });

    // Clone grid for algorithm
    const gridCopy = cloneGrid(get().grid);
    const start = gridCopy[startNode.row][startNode.col];
    const end = gridCopy[endNode.row][endNode.col];

    // Run algorithm
    const result = runAlgorithm(currentAlgorithm, gridCopy, start, end);
    set({ result });

    // Animate visited nodes
    const { visitedNodesInOrder, shortestPath } = result;

    for (let i = 0; i < visitedNodesInOrder.length; i++) {
      if (!get().isRunning) break;

      const node = visitedNodesInOrder[i];
      get().setNodeVisited(node.row, node.col);

      await new Promise((resolve) => setTimeout(resolve, animationSpeed));
    }

    // Animate shortest path
    if (get().isRunning && shortestPath.length > 0) {
      await new Promise((resolve) => setTimeout(resolve, animationSpeed * 5));

      for (let i = 0; i < shortestPath.length; i++) {
        if (!get().isRunning) break;

        const node = shortestPath[i];
        get().setNodePath(node.row, node.col);

        await new Promise((resolve) => setTimeout(resolve, animationSpeed * 3));
      }
    }

    set({ isRunning: false, isFinished: true });
  },

  // Stop visualization
  stopVisualization: () => {
    set({ isRunning: false });
  },

  // Set node as visited
  setNodeVisited: (row, col) => {
    const { grid, startNode, endNode } = get();
    if (
      (row === startNode.row && col === startNode.col) ||
      (row === endNode.row && col === endNode.col)
    ) {
      return;
    }

    const newGrid = grid.map((r, rowIndex) =>
      r.map((node, colIndex) => {
        if (rowIndex === row && colIndex === col) {
          return { ...node, isVisited: true };
        }
        return node;
      })
    );

    set({ grid: newGrid });
  },

  // Set node as path
  setNodePath: (row, col) => {
    const { grid, startNode, endNode } = get();
    if (
      (row === startNode.row && col === startNode.col) ||
      (row === endNode.row && col === endNode.col)
    ) {
      return;
    }

    const newGrid = grid.map((r, rowIndex) =>
      r.map((node, colIndex) => {
        if (rowIndex === row && colIndex === col) {
          return { ...node, isPath: true };
        }
        return node;
      })
    );

    set({ grid: newGrid });
  },

  // Resize grid
  resizeGrid: (rows, cols) => {
    const startNode = { row: Math.floor(rows / 2), col: Math.floor(cols / 10) };
    const endNode = { row: Math.floor(rows / 2), col: Math.floor((cols * 9) / 10) };

    const grid = createGrid(rows, cols);
    grid[startNode.row][startNode.col].isStart = true;
    grid[endNode.row][endNode.col].isEnd = true;

    set({ grid, rows, cols, startNode, endNode, isFinished: false, result: null });
  },
}));
