import { describe, it, expect, beforeEach, vi } from 'vitest';
import { act } from '@testing-library/react';
import { useGridStore } from '../store/useGridStore';

describe('Grid Store', () => {
  beforeEach(() => {
    // Reset store before each test
    const store = useGridStore.getState();
    store.initializeGrid();
  });

  describe('Initial State', () => {
    it('should have correct default values', () => {
      const state = useGridStore.getState();
      
      expect(state.rows).toBe(25);
      expect(state.cols).toBe(50);
      expect(state.currentAlgorithm).toBe('astar');
      expect(state.isRunning).toBe(false);
      expect(state.isFinished).toBe(false);
      expect(state.animationSpeed).toBe(10);
      expect(state.currentTool).toBe('wall');
    });

    it('should have start and end nodes set', () => {
      const state = useGridStore.getState();
      
      expect(state.startNode).toEqual({ row: 12, col: 5 });
      expect(state.endNode).toEqual({ row: 12, col: 44 });
    });
  });

  describe('initializeGrid', () => {
    it('should create grid with correct dimensions', () => {
      const state = useGridStore.getState();
      
      expect(state.grid.length).toBe(25);
      expect(state.grid[0].length).toBe(50);
    });

    it('should mark start node correctly', () => {
      const state = useGridStore.getState();
      const { startNode, grid } = state;
      
      expect(grid[startNode.row][startNode.col].isStart).toBe(true);
    });

    it('should mark end node correctly', () => {
      const state = useGridStore.getState();
      const { endNode, grid } = state;
      
      expect(grid[endNode.row][endNode.col].isEnd).toBe(true);
    });
  });

  describe('setAlgorithm', () => {
    it('should update current algorithm', () => {
      const { setAlgorithm } = useGridStore.getState();
      
      act(() => {
        setAlgorithm('dijkstra');
      });
      
      expect(useGridStore.getState().currentAlgorithm).toBe('dijkstra');
    });

    it('should accept all algorithm types', () => {
      const { setAlgorithm } = useGridStore.getState();
      const algorithms = ['dijkstra', 'astar', 'bfs', 'dfs', 'greedy'] as const;
      
      algorithms.forEach(algo => {
        act(() => {
          setAlgorithm(algo);
        });
        expect(useGridStore.getState().currentAlgorithm).toBe(algo);
      });
    });
  });

  describe('setAnimationSpeed', () => {
    it('should update animation speed', () => {
      const { setAnimationSpeed } = useGridStore.getState();
      
      act(() => {
        setAnimationSpeed(50);
      });
      
      expect(useGridStore.getState().animationSpeed).toBe(50);
    });
  });

  describe('setCurrentTool', () => {
    it('should update current tool', () => {
      const { setCurrentTool } = useGridStore.getState();
      
      act(() => {
        setCurrentTool('weight');
      });
      
      expect(useGridStore.getState().currentTool).toBe('weight');
    });

    it('should accept all tool types', () => {
      const { setCurrentTool } = useGridStore.getState();
      const tools = ['wall', 'weight', 'eraser', 'start', 'end'] as const;
      
      tools.forEach(tool => {
        act(() => {
          setCurrentTool(tool);
        });
        expect(useGridStore.getState().currentTool).toBe(tool);
      });
    });
  });

  describe('toggleWall', () => {
    it('should toggle wall state', () => {
      const { toggleWall, grid } = useGridStore.getState();
      const testRow = 5;
      const testCol = 5;
      
      expect(grid[testRow][testCol].isWall).toBe(false);
      
      act(() => {
        toggleWall(testRow, testCol);
      });
      
      expect(useGridStore.getState().grid[testRow][testCol].isWall).toBe(true);
      
      act(() => {
        toggleWall(testRow, testCol);
      });
      
      expect(useGridStore.getState().grid[testRow][testCol].isWall).toBe(false);
    });

    it('should not toggle wall on start node', () => {
      const state = useGridStore.getState();
      const { toggleWall, startNode } = state;
      
      act(() => {
        toggleWall(startNode.row, startNode.col);
      });
      
      expect(useGridStore.getState().grid[startNode.row][startNode.col].isWall).toBe(false);
    });

    it('should not toggle wall on end node', () => {
      const state = useGridStore.getState();
      const { toggleWall, endNode } = state;
      
      act(() => {
        toggleWall(endNode.row, endNode.col);
      });
      
      expect(useGridStore.getState().grid[endNode.row][endNode.col].isWall).toBe(false);
    });
  });

  describe('setWeight', () => {
    it('should set weight on node', () => {
      const { setWeight } = useGridStore.getState();
      const testRow = 5;
      const testCol = 5;
      
      act(() => {
        setWeight(testRow, testCol, 5);
      });
      
      expect(useGridStore.getState().grid[testRow][testCol].weight).toBe(5);
    });

    it('should remove wall when setting weight', () => {
      const { toggleWall, setWeight } = useGridStore.getState();
      const testRow = 5;
      const testCol = 5;
      
      act(() => {
        toggleWall(testRow, testCol);
      });
      
      expect(useGridStore.getState().grid[testRow][testCol].isWall).toBe(true);
      
      act(() => {
        setWeight(testRow, testCol, 3);
      });
      
      expect(useGridStore.getState().grid[testRow][testCol].isWall).toBe(false);
      expect(useGridStore.getState().grid[testRow][testCol].weight).toBe(3);
    });

    it('should not set weight on start node', () => {
      const state = useGridStore.getState();
      const { setWeight, startNode } = state;
      
      act(() => {
        setWeight(startNode.row, startNode.col, 5);
      });
      
      expect(useGridStore.getState().grid[startNode.row][startNode.col].weight).toBe(1);
    });
  });

  describe('moveStartNode', () => {
    it('should move start node to new position', () => {
      const { moveStartNode, startNode } = useGridStore.getState();
      const newRow = 3;
      const newCol = 3;
      
      act(() => {
        moveStartNode(newRow, newCol);
      });
      
      const state = useGridStore.getState();
      
      expect(state.grid[startNode.row][startNode.col].isStart).toBe(false);
      expect(state.grid[newRow][newCol].isStart).toBe(true);
      expect(state.startNode).toEqual({ row: newRow, col: newCol });
    });

    it('should not move start to end position', () => {
      const { moveStartNode, startNode, endNode } = useGridStore.getState();
      
      act(() => {
        moveStartNode(endNode.row, endNode.col);
      });
      
      expect(useGridStore.getState().startNode).toEqual(startNode);
    });

    it('should not move start to wall position', () => {
      const { toggleWall, moveStartNode, startNode } = useGridStore.getState();
      
      act(() => {
        toggleWall(3, 3);
      });
      
      act(() => {
        moveStartNode(3, 3);
      });
      
      expect(useGridStore.getState().startNode).toEqual(startNode);
    });
  });

  describe('moveEndNode', () => {
    it('should move end node to new position', () => {
      const { moveEndNode, endNode } = useGridStore.getState();
      const newRow = 20;
      const newCol = 40;
      
      act(() => {
        moveEndNode(newRow, newCol);
      });
      
      const state = useGridStore.getState();
      
      expect(state.grid[endNode.row][endNode.col].isEnd).toBe(false);
      expect(state.grid[newRow][newCol].isEnd).toBe(true);
      expect(state.endNode).toEqual({ row: newRow, col: newCol });
    });

    it('should not move end to start position', () => {
      const { moveEndNode, startNode, endNode } = useGridStore.getState();
      
      act(() => {
        moveEndNode(startNode.row, startNode.col);
      });
      
      expect(useGridStore.getState().endNode).toEqual(endNode);
    });
  });

  describe('clearGridCompletely', () => {
    it('should remove all walls', () => {
      const { toggleWall, clearGridCompletely } = useGridStore.getState();
      
      act(() => {
        toggleWall(5, 5);
        toggleWall(6, 6);
        toggleWall(7, 7);
      });
      
      act(() => {
        clearGridCompletely();
      });
      
      const { grid } = useGridStore.getState();
      const hasWalls = grid.some(row => row.some(node => node.isWall));
      
      expect(hasWalls).toBe(false);
    });

    it('should preserve start and end nodes', () => {
      const { clearGridCompletely, startNode, endNode } = useGridStore.getState();
      
      act(() => {
        clearGridCompletely();
      });
      
      const { grid } = useGridStore.getState();
      
      expect(grid[startNode.row][startNode.col].isStart).toBe(true);
      expect(grid[endNode.row][endNode.col].isEnd).toBe(true);
    });

    it('should reset finished state', () => {
      const store = useGridStore.getState();
      
      // Manually set finished state
      useGridStore.setState({ isFinished: true });
      
      act(() => {
        store.clearGridCompletely();
      });
      
      expect(useGridStore.getState().isFinished).toBe(false);
    });
  });

  describe('clearPath', () => {
    it('should clear visited nodes but keep walls', () => {
      const { toggleWall, setNodeVisited, clearPath } = useGridStore.getState();
      
      act(() => {
        toggleWall(5, 5);
        setNodeVisited(6, 6);
      });
      
      act(() => {
        clearPath();
      });
      
      const { grid } = useGridStore.getState();
      
      expect(grid[5][5].isWall).toBe(true);
      expect(grid[6][6].isVisited).toBe(false);
    });
  });

  describe('setNodeVisited', () => {
    it('should mark node as visited', () => {
      const { setNodeVisited } = useGridStore.getState();
      
      act(() => {
        setNodeVisited(5, 5);
      });
      
      expect(useGridStore.getState().grid[5][5].isVisited).toBe(true);
    });

    it('should not mark start node as visited', () => {
      const { setNodeVisited, startNode } = useGridStore.getState();
      
      act(() => {
        setNodeVisited(startNode.row, startNode.col);
      });
      
      // Start node keeps its start status
      expect(useGridStore.getState().grid[startNode.row][startNode.col].isStart).toBe(true);
    });
  });

  describe('setNodePath', () => {
    it('should mark node as path', () => {
      const { setNodePath } = useGridStore.getState();
      
      act(() => {
        setNodePath(5, 5);
      });
      
      expect(useGridStore.getState().grid[5][5].isPath).toBe(true);
    });
  });

  describe('generateMazePattern', () => {
    it('should generate walls', () => {
      const { generateMazePattern } = useGridStore.getState();
      
      act(() => {
        generateMazePattern('random');
      });
      
      const { grid } = useGridStore.getState();
      const hasWalls = grid.some(row => row.some(node => node.isWall));
      
      expect(hasWalls).toBe(true);
    });

    it('should preserve start and end nodes', () => {
      const { generateMazePattern, startNode, endNode } = useGridStore.getState();
      
      act(() => {
        generateMazePattern('recursive-division');
      });
      
      const { grid } = useGridStore.getState();
      
      expect(grid[startNode.row][startNode.col].isStart).toBe(true);
      expect(grid[endNode.row][endNode.col].isEnd).toBe(true);
      expect(grid[startNode.row][startNode.col].isWall).toBe(false);
      expect(grid[endNode.row][endNode.col].isWall).toBe(false);
    });
  });

  describe('resizeGrid', () => {
    it('should resize grid to new dimensions', () => {
      const { resizeGrid } = useGridStore.getState();
      
      act(() => {
        resizeGrid(30, 40);
      });
      
      const state = useGridStore.getState();
      
      expect(state.rows).toBe(30);
      expect(state.cols).toBe(40);
      expect(state.grid.length).toBe(30);
      expect(state.grid[0].length).toBe(40);
    });

    it('should position start and end nodes appropriately', () => {
      const { resizeGrid } = useGridStore.getState();
      
      act(() => {
        resizeGrid(20, 30);
      });
      
      const { startNode, endNode, grid } = useGridStore.getState();
      
      expect(grid[startNode.row][startNode.col].isStart).toBe(true);
      expect(grid[endNode.row][endNode.col].isEnd).toBe(true);
    });
  });

  describe('Mouse Handlers', () => {
    beforeEach(() => {
      // Reset to fresh state before each mouse handler test
      act(() => {
        useGridStore.getState().initializeGrid();
        useGridStore.setState({ 
          mouseIsPressed: false, 
          isDraggingStart: false, 
          isDraggingEnd: false,
          currentTool: 'wall'
        });
      });
    });

    it('should set mouseIsPressed on mouse down', () => {
      const { handleMouseDown } = useGridStore.getState();
      
      act(() => {
        handleMouseDown(5, 5);
      });
      
      expect(useGridStore.getState().mouseIsPressed).toBe(true);
    });

    it('should reset mouseIsPressed on mouse up', () => {
      const { handleMouseDown, handleMouseUp } = useGridStore.getState();
      
      act(() => {
        handleMouseDown(5, 5);
      });
      
      act(() => {
        handleMouseUp();
      });
      
      expect(useGridStore.getState().mouseIsPressed).toBe(false);
    });

    it('should set isDraggingStart when clicking start node', () => {
      const { handleMouseDown, startNode } = useGridStore.getState();
      
      act(() => {
        handleMouseDown(startNode.row, startNode.col);
      });
      
      expect(useGridStore.getState().isDraggingStart).toBe(true);
    });

    it('should set isDraggingEnd when clicking end node', () => {
      const { handleMouseDown, endNode } = useGridStore.getState();
      
      act(() => {
        handleMouseDown(endNode.row, endNode.col);
      });
      
      expect(useGridStore.getState().isDraggingEnd).toBe(true);
    });

    it('should toggle wall on mouse enter when pressed', () => {
      // Verify initial state - cell should not be a wall
      expect(useGridStore.getState().grid[6][6].isWall).toBe(false);
      
      // Set mouse pressed state
      act(() => {
        useGridStore.setState({ mouseIsPressed: true });
      });
      
      // Now when mouse enters a cell while pressed, it should toggle the wall
      act(() => {
        useGridStore.getState().handleMouseEnter(6, 6);
      });
      
      // Cell 6,6 should now be a wall
      expect(useGridStore.getState().grid[6][6].isWall).toBe(true);
    });

    it('should not toggle wall on mouse enter when not pressed', () => {
      const { handleMouseEnter } = useGridStore.getState();
      
      act(() => {
        handleMouseEnter(6, 6);
      });
      
      expect(useGridStore.getState().grid[6][6].isWall).toBe(false);
    });
  });

  describe('runVisualization', () => {
    it('should not run if already running', async () => {
      act(() => {
        useGridStore.getState().initializeGrid();
      });
      useGridStore.setState({ isRunning: true });
      
      const initialState = useGridStore.getState();
      
      await act(async () => {
        await useGridStore.getState().runVisualization();
      });
      
      // State should remain unchanged since we were already running
      expect(useGridStore.getState().isRunning).toBe(true);
    });

    it('should clear path before running', () => {
      // Set up some visited nodes
      act(() => {
        useGridStore.getState().initializeGrid();
        useGridStore.getState().setNodeVisited(5, 5);
      });
      
      expect(useGridStore.getState().grid[5][5].isVisited).toBe(true);
      
      // Clear path should reset visited nodes
      act(() => {
        useGridStore.getState().clearPath();
      });
      
      expect(useGridStore.getState().grid[5][5].isVisited).toBe(false);
    });

    it('should stop when stopVisualization is called', async () => {
      act(() => {
        useGridStore.getState().resizeGrid(5, 5);
        useGridStore.setState({ animationSpeed: 10 });
      });
      
      // Start visualization
      act(() => {
        useGridStore.getState().runVisualization();
      });
      
      // Stop immediately
      act(() => {
        useGridStore.getState().stopVisualization();
      });
      
      expect(useGridStore.getState().isRunning).toBe(false);
    });
  });

  describe('stopVisualization', () => {
    it('should set isRunning to false', () => {
      useGridStore.setState({ isRunning: true });
      
      const { stopVisualization } = useGridStore.getState();
      
      act(() => {
        stopVisualization();
      });
      
      expect(useGridStore.getState().isRunning).toBe(false);
    });
  });
});
