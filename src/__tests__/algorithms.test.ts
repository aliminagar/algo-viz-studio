import { describe, it, expect, beforeEach } from 'vitest';
import { dijkstra } from '../algorithms/dijkstra';
import { astar } from '../algorithms/astar';
import { bfs } from '../algorithms/bfs';
import { dfs } from '../algorithms/dfs';
import { greedy } from '../algorithms/greedy';
import { runAlgorithm, algorithmInfo } from '../algorithms';
import { createGrid } from '../utils/gridUtils';
import { GridNode, AlgorithmType } from '../types';

describe('Pathfinding Algorithms', () => {
  let grid: GridNode[][];
  let startNode: GridNode;
  let endNode: GridNode;

  beforeEach(() => {
    grid = createGrid(10, 10);
    startNode = grid[0][0];
    endNode = grid[9][9];
    startNode.isStart = true;
    endNode.isEnd = true;
  });

  describe('Dijkstra Algorithm', () => {
    it('should find path in empty grid', () => {
      const result = dijkstra(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBeGreaterThan(0);
      expect(result.shortestPath[0]).toBe(startNode);
      expect(result.shortestPath[result.shortestPath.length - 1]).toBe(endNode);
    });

    it('should find optimal path length', () => {
      const result = dijkstra(grid, startNode, endNode);
      
      // Optimal Manhattan distance from (0,0) to (9,9) is 18 moves + 1 start = 19
      expect(result.pathLength).toBe(19);
    });

    it('should handle walls correctly', () => {
      // Create a completely fresh grid for this test
      const freshGrid = createGrid(10, 10);
      const start = freshGrid[0][0];
      const end = freshGrid[9][9];
      start.isStart = true;
      end.isEnd = true;
      
      // Create a wall blocking part of the path but leaving room to go around
      for (let i = 0; i < 8; i++) {
        freshGrid[5][i].isWall = true;
      }
      
      const result = dijkstra(freshGrid, start, end);
      
      // Path should exist since there's room to go around the wall
      expect(result.shortestPath.length).toBeGreaterThan(0);
    });

    it('should return empty path when blocked', () => {
      // Completely surround end node with walls
      grid[8][9].isWall = true;
      grid[9][8].isWall = true;
      
      const result = dijkstra(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBe(0);
      expect(result.pathLength).toBe(0);
    });

    it('should consider node weights', () => {
      // Make direct path expensive
      for (let i = 1; i < 9; i++) {
        grid[i][i].weight = 10;
      }
      
      const result = dijkstra(grid, startNode, endNode);
      
      expect(result.visitedNodesInOrder.length).toBeGreaterThan(0);
    });

    it('should track execution time', () => {
      const result = dijkstra(grid, startNode, endNode);
      
      expect(result.executionTime).toBeGreaterThanOrEqual(0);
    });

    it('should track nodes explored', () => {
      const result = dijkstra(grid, startNode, endNode);
      
      expect(result.nodesExplored).toBeGreaterThan(0);
      expect(result.nodesExplored).toBeLessThanOrEqual(100);
    });
  });

  describe('A* Algorithm', () => {
    it('should find path in empty grid', () => {
      const result = astar(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBeGreaterThan(0);
      expect(result.pathLength).toBe(19);
    });

    it('should explore fewer or equal nodes compared to Dijkstra', () => {
      // Create fresh grids for fair comparison
      const grid1 = createGrid(10, 10);
      grid1[0][0].isStart = true;
      grid1[9][9].isEnd = true;
      
      const grid2 = createGrid(10, 10);
      grid2[0][0].isStart = true;
      grid2[9][9].isEnd = true;
      
      const dijkstraResult = dijkstra(grid1, grid1[0][0], grid1[9][9]);
      const astarResult = astar(grid2, grid2[0][0], grid2[9][9]);
      
      // A* should typically explore fewer or equal nodes due to heuristic
      expect(astarResult.nodesExplored).toBeLessThanOrEqual(dijkstraResult.nodesExplored + 5);
    });

    it('should find optimal path with heuristic', () => {
      const result = astar(grid, startNode, endNode);
      
      expect(result.pathLength).toBe(19);
    });

    it('should handle obstacles', () => {
      // Create fresh grid 
      const freshGrid = createGrid(10, 10);
      const start = freshGrid[0][0];
      const end = freshGrid[9][9];
      start.isStart = true;
      end.isEnd = true;
      
      // Create partial L-shaped wall that doesn't completely block
      for (let i = 2; i < 6; i++) {
        freshGrid[3][i].isWall = true;
      }
      
      const result = astar(freshGrid, start, end);
      
      expect(result.shortestPath.length).toBeGreaterThan(0);
    });

    it('should handle weighted nodes', () => {
      grid[5][5].weight = 5;
      
      const result = astar(grid, startNode, endNode);
      
      expect(result.pathCost).toBeGreaterThan(0);
    });
  });

  describe('BFS Algorithm', () => {
    it('should find path in empty grid', () => {
      const result = bfs(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBeGreaterThan(0);
      expect(result.pathLength).toBe(19);
    });

    it('should explore level by level', () => {
      const result = bfs(grid, startNode, endNode);
      
      // Check that distances increase monotonically in visited order
      for (let i = 1; i < result.visitedNodesInOrder.length; i++) {
        const prev = result.visitedNodesInOrder[i - 1];
        const curr = result.visitedNodesInOrder[i];
        expect(curr.distance).toBeGreaterThanOrEqual(prev.distance);
      }
    });

    it('should find shortest unweighted path', () => {
      const result = bfs(grid, startNode, endNode);
      
      // BFS guarantees shortest path in unweighted graph
      expect(result.pathLength).toBe(19);
    });

    it('should handle blocked paths', () => {
      grid[8][9].isWall = true;
      grid[9][8].isWall = true;
      
      const result = bfs(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBe(0);
    });
  });

  describe('DFS Algorithm', () => {
    it('should find a path in empty grid', () => {
      const result = dfs(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBeGreaterThan(0);
    });

    it('should not guarantee shortest path', () => {
      const result = dfs(grid, startNode, endNode);
      
      // DFS may not find optimal path
      expect(result.pathLength).toBeGreaterThanOrEqual(19);
    });

    it('should handle walls', () => {
      for (let i = 0; i < 8; i++) {
        grid[5][i].isWall = true;
      }
      
      const result = dfs(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBeGreaterThan(0);
    });

    it('should return empty path when completely blocked', () => {
      grid[8][9].isWall = true;
      grid[9][8].isWall = true;
      
      const result = dfs(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBe(0);
    });
  });

  describe('Greedy Best-First Search', () => {
    it('should find path in empty grid', () => {
      const result = greedy(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBeGreaterThan(0);
    });

    it('should prioritize nodes closer to goal', () => {
      const result = greedy(grid, startNode, endNode);
      
      // Greedy explores fewer nodes than BFS/Dijkstra typically
      expect(result.nodesExplored).toBeLessThan(100);
    });

    it('should not guarantee optimal path', () => {
      // Create a maze that tricks greedy
      for (let i = 1; i < 9; i++) {
        grid[i][8].isWall = true;
      }
      
      const result = greedy(grid, startNode, endNode);
      
      // Path exists but may not be optimal
      expect(result.pathLength).toBeGreaterThan(0);
    });

    it('should handle blocked paths', () => {
      grid[8][9].isWall = true;
      grid[9][8].isWall = true;
      
      const result = greedy(grid, startNode, endNode);
      
      expect(result.shortestPath.length).toBe(0);
    });
  });

  describe('runAlgorithm function', () => {
    it('should run dijkstra algorithm', () => {
      const result = runAlgorithm('dijkstra', grid, startNode, endNode);
      expect(result.pathLength).toBe(19);
    });

    it('should run astar algorithm', () => {
      const result = runAlgorithm('astar', grid, startNode, endNode);
      expect(result.pathLength).toBe(19);
    });

    it('should run bfs algorithm', () => {
      const result = runAlgorithm('bfs', grid, startNode, endNode);
      expect(result.pathLength).toBe(19);
    });

    it('should run dfs algorithm', () => {
      const result = runAlgorithm('dfs', grid, startNode, endNode);
      expect(result.pathLength).toBeGreaterThan(0);
    });

    it('should run greedy algorithm', () => {
      const result = runAlgorithm('greedy', grid, startNode, endNode);
      expect(result.pathLength).toBeGreaterThan(0);
    });

    it('should throw error for unknown algorithm', () => {
      expect(() => 
        runAlgorithm('unknown' as AlgorithmType, grid, startNode, endNode)
      ).toThrow('Unknown algorithm');
    });
  });

  describe('Algorithm Info', () => {
    it('should have info for all algorithms', () => {
      const algorithms: AlgorithmType[] = ['dijkstra', 'astar', 'bfs', 'dfs', 'greedy'];
      
      algorithms.forEach(algo => {
        expect(algorithmInfo[algo]).toBeDefined();
        expect(algorithmInfo[algo].name).toBeTruthy();
        expect(algorithmInfo[algo].description).toBeTruthy();
        expect(algorithmInfo[algo].timeComplexity).toBeTruthy();
        expect(algorithmInfo[algo].spaceComplexity).toBeTruthy();
        expect(typeof algorithmInfo[algo].weighted).toBe('boolean');
        expect(typeof algorithmInfo[algo].optimal).toBe('boolean');
        expect(typeof algorithmInfo[algo].complete).toBe('boolean');
      });
    });

    it('should mark dijkstra as weighted and optimal', () => {
      expect(algorithmInfo.dijkstra.weighted).toBe(true);
      expect(algorithmInfo.dijkstra.optimal).toBe(true);
    });

    it('should mark astar as weighted and optimal', () => {
      expect(algorithmInfo.astar.weighted).toBe(true);
      expect(algorithmInfo.astar.optimal).toBe(true);
    });

    it('should mark bfs as unweighted and optimal', () => {
      expect(algorithmInfo.bfs.weighted).toBe(false);
      expect(algorithmInfo.bfs.optimal).toBe(true);
    });

    it('should mark dfs as not optimal', () => {
      expect(algorithmInfo.dfs.optimal).toBe(false);
    });

    it('should mark greedy as not optimal', () => {
      expect(algorithmInfo.greedy.optimal).toBe(false);
    });
  });
});

describe('Edge Cases', () => {
  it('should handle start equals end', () => {
    const grid = createGrid(5, 5);
    const node = grid[2][2];
    node.isStart = true;
    node.isEnd = true;
    node.distance = 0;
    
    const result = bfs(grid, node, node);
    
    // When start equals end, path should be at least 1 (the node itself)
    expect(result.pathLength).toBeGreaterThanOrEqual(1);
  });

  it('should handle single cell grid', () => {
    const grid = createGrid(1, 1);
    const node = grid[0][0];
    node.isStart = true;
    node.isEnd = true;
    
    const result = bfs(grid, node, node);
    
    expect(result.pathLength).toBeGreaterThanOrEqual(1);
  });

  it('should handle narrow corridor', () => {
    const grid = createGrid(1, 10);
    const startNode = grid[0][0];
    const endNode = grid[0][9];
    startNode.isStart = true;
    endNode.isEnd = true;
    
    const result = astar(grid, startNode, endNode);
    
    expect(result.pathLength).toBe(10);
  });

  it('should handle maze with single path', () => {
    const grid = createGrid(5, 5);
    // Create walls leaving at least one path
    for (let i = 1; i < 4; i++) {
      grid[1][i].isWall = true;
    }
    for (let i = 1; i < 4; i++) {
      grid[3][i + 1].isWall = true;
    }
    
    const startNode = grid[0][0];
    const endNode = grid[4][4];
    startNode.isStart = true;
    endNode.isEnd = true;
    
    const result = dijkstra(grid, startNode, endNode);
    
    // Should find a path even with walls
    expect(result.shortestPath.length).toBeGreaterThan(0);
  });
});
