import { describe, it, expect } from 'vitest';
import {
  createNode,
  createGrid,
  getNeighbors,
  getUnvisitedNeighbors,
  manhattanDistance,
  euclideanDistance,
  reconstructPath,
  resetGridForVisualization,
  clearGrid,
  cloneGrid,
  calculatePathCost,
  sortNodesByDistance,
  sortNodesByTotalCost,
  getAllNodes,
  getRandomPosition,
  isValidPosition,
  formatTime,
} from '../utils/gridUtils';
import { GridNode } from '../types';

describe('Grid Utilities', () => {
  describe('createNode', () => {
    it('should create a node with correct default values', () => {
      const node = createNode(5, 10);
      
      expect(node.row).toBe(5);
      expect(node.col).toBe(10);
      expect(node.isStart).toBe(false);
      expect(node.isEnd).toBe(false);
      expect(node.isWall).toBe(false);
      expect(node.isVisited).toBe(false);
      expect(node.isPath).toBe(false);
      expect(node.distance).toBe(Infinity);
      expect(node.heuristic).toBe(0);
      expect(node.totalCost).toBe(Infinity);
      expect(node.previousNode).toBeNull();
      expect(node.weight).toBe(1);
    });

    it('should create unique node instances', () => {
      const node1 = createNode(0, 0);
      const node2 = createNode(0, 0);
      
      expect(node1).not.toBe(node2);
    });
  });

  describe('createGrid', () => {
    it('should create a grid with correct dimensions', () => {
      const grid = createGrid(10, 15);
      
      expect(grid.length).toBe(10);
      expect(grid[0].length).toBe(15);
    });

    it('should create nodes with correct positions', () => {
      const grid = createGrid(5, 5);
      
      expect(grid[2][3].row).toBe(2);
      expect(grid[2][3].col).toBe(3);
      expect(grid[0][0].row).toBe(0);
      expect(grid[0][0].col).toBe(0);
    });

    it('should handle edge case of 1x1 grid', () => {
      const grid = createGrid(1, 1);
      
      expect(grid.length).toBe(1);
      expect(grid[0].length).toBe(1);
      expect(grid[0][0].row).toBe(0);
      expect(grid[0][0].col).toBe(0);
    });
  });

  describe('getNeighbors', () => {
    it('should return 4 neighbors for center node', () => {
      const grid = createGrid(5, 5);
      const centerNode = grid[2][2];
      const neighbors = getNeighbors(centerNode, grid);
      
      expect(neighbors.length).toBe(4);
    });

    it('should return 2 neighbors for corner node', () => {
      const grid = createGrid(5, 5);
      const cornerNode = grid[0][0];
      const neighbors = getNeighbors(cornerNode, grid);
      
      expect(neighbors.length).toBe(2);
      expect(neighbors).toContainEqual(grid[0][1]);
      expect(neighbors).toContainEqual(grid[1][0]);
    });

    it('should return 3 neighbors for edge node', () => {
      const grid = createGrid(5, 5);
      const edgeNode = grid[0][2];
      const neighbors = getNeighbors(edgeNode, grid);
      
      expect(neighbors.length).toBe(3);
    });
  });

  describe('getUnvisitedNeighbors', () => {
    it('should exclude visited neighbors', () => {
      const grid = createGrid(5, 5);
      const centerNode = grid[2][2];
      grid[2][1].isVisited = true;
      grid[2][3].isVisited = true;
      
      const neighbors = getUnvisitedNeighbors(centerNode, grid);
      
      expect(neighbors.length).toBe(2);
      expect(neighbors).not.toContainEqual(grid[2][1]);
      expect(neighbors).not.toContainEqual(grid[2][3]);
    });

    it('should exclude wall neighbors', () => {
      const grid = createGrid(5, 5);
      const centerNode = grid[2][2];
      grid[1][2].isWall = true;
      
      const neighbors = getUnvisitedNeighbors(centerNode, grid);
      
      expect(neighbors.length).toBe(3);
      expect(neighbors).not.toContainEqual(grid[1][2]);
    });
  });

  describe('manhattanDistance', () => {
    it('should calculate correct distance', () => {
      const nodeA = createNode(0, 0);
      const nodeB = createNode(3, 4);
      
      expect(manhattanDistance(nodeA, nodeB)).toBe(7);
    });

    it('should return 0 for same position', () => {
      const nodeA = createNode(5, 5);
      const nodeB = createNode(5, 5);
      
      expect(manhattanDistance(nodeA, nodeB)).toBe(0);
    });

    it('should be symmetric', () => {
      const nodeA = createNode(1, 2);
      const nodeB = createNode(4, 6);
      
      expect(manhattanDistance(nodeA, nodeB)).toBe(manhattanDistance(nodeB, nodeA));
    });
  });

  describe('euclideanDistance', () => {
    it('should calculate correct distance', () => {
      const nodeA = createNode(0, 0);
      const nodeB = createNode(3, 4);
      
      expect(euclideanDistance(nodeA, nodeB)).toBe(5);
    });

    it('should return 0 for same position', () => {
      const nodeA = createNode(5, 5);
      const nodeB = createNode(5, 5);
      
      expect(euclideanDistance(nodeA, nodeB)).toBe(0);
    });
  });

  describe('reconstructPath', () => {
    it('should reconstruct path correctly', () => {
      const node1 = createNode(0, 0);
      const node2 = createNode(0, 1);
      const node3 = createNode(0, 2);
      
      node2.previousNode = node1;
      node3.previousNode = node2;
      
      const path = reconstructPath(node3);
      
      expect(path.length).toBe(3);
      expect(path[0]).toBe(node1);
      expect(path[1]).toBe(node2);
      expect(path[2]).toBe(node3);
    });

    it('should return single node if no previous', () => {
      const node = createNode(0, 0);
      const path = reconstructPath(node);
      
      expect(path.length).toBe(1);
      expect(path[0]).toBe(node);
    });
  });

  describe('resetGridForVisualization', () => {
    it('should reset visited and path flags', () => {
      const grid = createGrid(3, 3);
      grid[0][0].isVisited = true;
      grid[1][1].isPath = true;
      grid[2][2].distance = 5;
      
      const resetGrid = resetGridForVisualization(grid);
      
      expect(resetGrid[0][0].isVisited).toBe(false);
      expect(resetGrid[1][1].isPath).toBe(false);
      expect(resetGrid[2][2].distance).toBe(Infinity);
    });

    it('should preserve walls', () => {
      const grid = createGrid(3, 3);
      grid[1][1].isWall = true;
      
      const resetGrid = resetGridForVisualization(grid);
      
      expect(resetGrid[1][1].isWall).toBe(true);
    });
  });

  describe('clearGrid', () => {
    it('should clear all node properties', () => {
      const grid = createGrid(3, 3);
      grid[0][0].isWall = true;
      grid[1][1].weight = 5;
      grid[2][2].isVisited = true;
      
      const clearedGrid = clearGrid(grid);
      
      expect(clearedGrid[0][0].isWall).toBe(false);
      expect(clearedGrid[1][1].weight).toBe(1);
      expect(clearedGrid[2][2].isVisited).toBe(false);
    });
  });

  describe('cloneGrid', () => {
    it('should create a deep copy', () => {
      const grid = createGrid(3, 3);
      grid[0][0].isWall = true;
      
      const clonedGrid = cloneGrid(grid);
      clonedGrid[0][0].isWall = false;
      
      expect(grid[0][0].isWall).toBe(true);
      expect(clonedGrid[0][0].isWall).toBe(false);
    });
  });

  describe('calculatePathCost', () => {
    it('should sum weights correctly', () => {
      const path = [createNode(0, 0), createNode(0, 1), createNode(0, 2)];
      path[0].weight = 1;
      path[1].weight = 3;
      path[2].weight = 2;
      
      expect(calculatePathCost(path)).toBe(6);
    });

    it('should return 0 for empty path', () => {
      expect(calculatePathCost([])).toBe(0);
    });
  });

  describe('sortNodesByDistance', () => {
    it('should sort nodes by distance ascending', () => {
      const nodes = [createNode(0, 0), createNode(0, 1), createNode(0, 2)];
      nodes[0].distance = 5;
      nodes[1].distance = 2;
      nodes[2].distance = 8;
      
      const sorted = sortNodesByDistance(nodes);
      
      expect(sorted[0].distance).toBe(2);
      expect(sorted[1].distance).toBe(5);
      expect(sorted[2].distance).toBe(8);
    });
  });

  describe('sortNodesByTotalCost', () => {
    it('should sort nodes by total cost ascending', () => {
      const nodes = [createNode(0, 0), createNode(0, 1), createNode(0, 2)];
      nodes[0].totalCost = 10;
      nodes[1].totalCost = 3;
      nodes[2].totalCost = 7;
      
      const sorted = sortNodesByTotalCost(nodes);
      
      expect(sorted[0].totalCost).toBe(3);
      expect(sorted[1].totalCost).toBe(7);
      expect(sorted[2].totalCost).toBe(10);
    });
  });

  describe('getAllNodes', () => {
    it('should flatten grid to array', () => {
      const grid = createGrid(3, 4);
      const allNodes = getAllNodes(grid);
      
      expect(allNodes.length).toBe(12);
    });
  });

  describe('getRandomPosition', () => {
    it('should return position within bounds', () => {
      for (let i = 0; i < 100; i++) {
        const pos = getRandomPosition(10, 15);
        expect(pos.row).toBeGreaterThanOrEqual(0);
        expect(pos.row).toBeLessThan(10);
        expect(pos.col).toBeGreaterThanOrEqual(0);
        expect(pos.col).toBeLessThan(15);
      }
    });
  });

  describe('isValidPosition', () => {
    it('should return true for valid positions', () => {
      expect(isValidPosition(0, 0, 10, 10)).toBe(true);
      expect(isValidPosition(5, 5, 10, 10)).toBe(true);
      expect(isValidPosition(9, 9, 10, 10)).toBe(true);
    });

    it('should return false for invalid positions', () => {
      expect(isValidPosition(-1, 0, 10, 10)).toBe(false);
      expect(isValidPosition(0, -1, 10, 10)).toBe(false);
      expect(isValidPosition(10, 0, 10, 10)).toBe(false);
      expect(isValidPosition(0, 10, 10, 10)).toBe(false);
    });
  });

  describe('formatTime', () => {
    it('should format microseconds', () => {
      expect(formatTime(0.5)).toBe('500.00μs');
    });

    it('should format milliseconds', () => {
      expect(formatTime(50)).toBe('50.00ms');
    });

    it('should format seconds', () => {
      expect(formatTime(1500)).toBe('1.50s');
    });
  });
});
