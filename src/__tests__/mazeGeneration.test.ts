import { describe, it, expect } from 'vitest';
import { generateMaze, recursiveDivisionMaze, randomMaze, spiralMaze, stairMaze } from '../algorithms/mazeGeneration';
import { createGrid } from '../utils/gridUtils';
import { MazeType } from '../types';

describe('Maze Generation', () => {
  const rows = 15;
  const cols = 20;
  const startNode = { row: 7, col: 2 };
  const endNode = { row: 7, col: 17 };

  describe('generateMaze', () => {
    it('should generate recursive division maze', () => {
      const grid = createGrid(rows, cols);
      const walls = generateMaze(grid, 'recursive-division', startNode, endNode);
      
      expect(walls.length).toBeGreaterThan(0);
      expect(walls.every(w => w.row >= 0 && w.row < rows)).toBe(true);
      expect(walls.every(w => w.col >= 0 && w.col < cols)).toBe(true);
    });

    it('should generate random maze', () => {
      const grid = createGrid(rows, cols);
      const walls = generateMaze(grid, 'random', startNode, endNode);
      
      expect(walls.length).toBeGreaterThan(0);
    });

    it('should generate spiral maze', () => {
      const grid = createGrid(rows, cols);
      const walls = generateMaze(grid, 'spiral', startNode, endNode);
      
      expect(walls.length).toBeGreaterThan(0);
    });

    it('should generate stair maze', () => {
      const grid = createGrid(rows, cols);
      const walls = generateMaze(grid, 'stair', startNode, endNode);
      
      expect(walls.length).toBeGreaterThan(0);
    });

    it('should not place walls on start node', () => {
      const grid = createGrid(rows, cols);
      const mazeTypes: MazeType[] = ['recursive-division', 'random', 'spiral', 'stair'];
      
      mazeTypes.forEach(type => {
        const walls = generateMaze(grid, type, startNode, endNode);
        const hasStartWall = walls.some(
          w => w.row === startNode.row && w.col === startNode.col
        );
        expect(hasStartWall).toBe(false);
      });
    });

    it('should not place walls on end node', () => {
      const grid = createGrid(rows, cols);
      const mazeTypes: MazeType[] = ['recursive-division', 'random', 'spiral', 'stair'];
      
      mazeTypes.forEach(type => {
        const walls = generateMaze(grid, type, startNode, endNode);
        const hasEndWall = walls.some(
          w => w.row === endNode.row && w.col === endNode.col
        );
        expect(hasEndWall).toBe(false);
      });
    });

    it('should return empty array for unknown maze type', () => {
      const grid = createGrid(rows, cols);
      const walls = generateMaze(grid, 'unknown' as MazeType, startNode, endNode);
      
      expect(walls).toEqual([]);
    });
  });

  describe('recursiveDivisionMaze', () => {
    it('should create border walls', () => {
      const grid = createGrid(10, 10);
      const walls = recursiveDivisionMaze(grid, { row: 5, col: 1 }, { row: 5, col: 8 });
      
      // Should have some border walls
      const hasBorderWalls = walls.some(w => 
        w.row === 0 || w.row === 9 || w.col === 0 || w.col === 9
      );
      expect(hasBorderWalls).toBe(true);
    });

    it('should work with small grids', () => {
      const grid = createGrid(5, 5);
      const walls = recursiveDivisionMaze(grid, { row: 0, col: 0 }, { row: 4, col: 4 });
      
      expect(Array.isArray(walls)).toBe(true);
    });
  });

  describe('randomMaze', () => {
    it('should generate approximately 30% walls', () => {
      const grid = createGrid(20, 20);
      const walls = randomMaze(grid, { row: 0, col: 0 }, { row: 19, col: 19 });
      
      const totalCells = 20 * 20 - 2; // Exclude start and end
      const wallPercentage = walls.length / totalCells;
      
      // Should be roughly 30% (allow some variance due to randomness)
      expect(wallPercentage).toBeGreaterThan(0.15);
      expect(wallPercentage).toBeLessThan(0.45);
    });

    it('should be random (different each time)', () => {
      const grid1 = createGrid(10, 10);
      const grid2 = createGrid(10, 10);
      
      const walls1 = randomMaze(grid1, { row: 0, col: 0 }, { row: 9, col: 9 });
      const walls2 = randomMaze(grid2, { row: 0, col: 0 }, { row: 9, col: 9 });
      
      // Very unlikely to be exactly the same
      const same = walls1.length === walls2.length && 
        walls1.every((w, i) => walls2[i]?.row === w.row && walls2[i]?.col === w.col);
      
      // This could theoretically fail, but probability is extremely low
      expect(same).toBe(false);
    });
  });

  describe('spiralMaze', () => {
    it('should create a spiral pattern', () => {
      const grid = createGrid(15, 15);
      const walls = spiralMaze(grid, { row: 7, col: 1 }, { row: 7, col: 13 });
      
      expect(walls.length).toBeGreaterThan(0);
    });

    it('should handle rectangular grids', () => {
      const grid = createGrid(10, 20);
      const walls = spiralMaze(grid, { row: 5, col: 1 }, { row: 5, col: 18 });
      
      expect(walls.length).toBeGreaterThan(0);
    });
  });

  describe('stairMaze', () => {
    it('should create horizontal lines', () => {
      const grid = createGrid(10, 10);
      const walls = stairMaze(grid, { row: 0, col: 0 }, { row: 9, col: 9 });
      
      expect(walls.length).toBeGreaterThan(0);
    });

    it('should leave passages', () => {
      const grid = createGrid(10, 10);
      const walls = stairMaze(grid, { row: 0, col: 0 }, { row: 9, col: 9 });
      
      // Should not fill entire rows
      const wallSet = new Set(walls.map(w => `${w.row},${w.col}`));
      
      // Check that no row is completely filled
      for (let row = 1; row < 9; row++) {
        let wallsInRow = 0;
        for (let col = 0; col < 10; col++) {
          if (wallSet.has(`${row},${col}`)) wallsInRow++;
        }
        expect(wallsInRow).toBeLessThan(10);
      }
    });
  });
});
