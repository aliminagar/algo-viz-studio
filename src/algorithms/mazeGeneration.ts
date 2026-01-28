import { GridNode, MazeType } from '../types';

/**
 * Generates a maze using the specified algorithm
 */
export const generateMaze = (
  grid: GridNode[][],
  type: MazeType,
  startNode: { row: number; col: number },
  endNode: { row: number; col: number }
): { row: number; col: number }[] => {
  switch (type) {
    case 'recursive-division':
      return recursiveDivisionMaze(grid, startNode, endNode);
    case 'random':
      return randomMaze(grid, startNode, endNode);
    case 'spiral':
      return spiralMaze(grid, startNode, endNode);
    case 'stair':
      return stairMaze(grid, startNode, endNode);
    default:
      return [];
  }
};

/**
 * Recursive Division Maze Generation
 * Creates a maze by recursively dividing the grid with walls
 */
const recursiveDivisionMaze = (
  grid: GridNode[][],
  startNode: { row: number; col: number },
  endNode: { row: number; col: number }
): { row: number; col: number }[] => {
  const walls: { row: number; col: number }[] = [];
  const rows = grid.length;
  const cols = grid[0].length;

  // Add border walls
  for (let row = 0; row < rows; row++) {
    if (
      !(row === startNode.row && 0 === startNode.col) &&
      !(row === endNode.row && 0 === endNode.col)
    ) {
      walls.push({ row, col: 0 });
    }
    if (
      !(row === startNode.row && cols - 1 === startNode.col) &&
      !(row === endNode.row && cols - 1 === endNode.col)
    ) {
      walls.push({ row, col: cols - 1 });
    }
  }

  for (let col = 0; col < cols; col++) {
    if (
      !(0 === startNode.row && col === startNode.col) &&
      !(0 === endNode.row && col === endNode.col)
    ) {
      walls.push({ row: 0, col });
    }
    if (
      !(rows - 1 === startNode.row && col === startNode.col) &&
      !(rows - 1 === endNode.row && col === endNode.col)
    ) {
      walls.push({ row: rows - 1, col });
    }
  }

  // Recursively divide
  divide(walls, 1, rows - 2, 1, cols - 2, chooseOrientation(cols - 2, rows - 2), startNode, endNode);

  return walls;
};

const divide = (
  walls: { row: number; col: number }[],
  rowStart: number,
  rowEnd: number,
  colStart: number,
  colEnd: number,
  orientation: 'horizontal' | 'vertical',
  startNode: { row: number; col: number },
  endNode: { row: number; col: number }
): void => {
  if (rowEnd < rowStart || colEnd < colStart) return;

  const width = colEnd - colStart;
  const height = rowEnd - rowStart;

  if (width < 2 || height < 2) return;

  const horizontal = orientation === 'horizontal';

  if (horizontal) {
    // Draw horizontal wall
    const wallRow = Math.floor(Math.random() * (height - 1)) + rowStart + 1;
    const passageCol = Math.floor(Math.random() * width) + colStart;

    for (let col = colStart; col <= colEnd; col++) {
      if (
        col !== passageCol &&
        !(wallRow === startNode.row && col === startNode.col) &&
        !(wallRow === endNode.row && col === endNode.col)
      ) {
        walls.push({ row: wallRow, col });
      }
    }

    // Recurse
    divide(walls, rowStart, wallRow - 1, colStart, colEnd, chooseOrientation(width, wallRow - 1 - rowStart), startNode, endNode);
    divide(walls, wallRow + 1, rowEnd, colStart, colEnd, chooseOrientation(width, rowEnd - wallRow - 1), startNode, endNode);
  } else {
    // Draw vertical wall
    const wallCol = Math.floor(Math.random() * (width - 1)) + colStart + 1;
    const passageRow = Math.floor(Math.random() * height) + rowStart;

    for (let row = rowStart; row <= rowEnd; row++) {
      if (
        row !== passageRow &&
        !(row === startNode.row && wallCol === startNode.col) &&
        !(row === endNode.row && wallCol === endNode.col)
      ) {
        walls.push({ row, col: wallCol });
      }
    }

    // Recurse
    divide(walls, rowStart, rowEnd, colStart, wallCol - 1, chooseOrientation(wallCol - 1 - colStart, height), startNode, endNode);
    divide(walls, rowStart, rowEnd, wallCol + 1, colEnd, chooseOrientation(colEnd - wallCol - 1, height), startNode, endNode);
  }
};

const chooseOrientation = (width: number, height: number): 'horizontal' | 'vertical' => {
  if (width < height) return 'horizontal';
  if (height < width) return 'vertical';
  return Math.random() > 0.5 ? 'horizontal' : 'vertical';
};

/**
 * Random Maze - Randomly places walls
 */
const randomMaze = (
  grid: GridNode[][],
  startNode: { row: number; col: number },
  endNode: { row: number; col: number }
): { row: number; col: number }[] => {
  const walls: { row: number; col: number }[] = [];
  const rows = grid.length;
  const cols = grid[0].length;
  const density = 0.3; // 30% walls

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (
        (row === startNode.row && col === startNode.col) ||
        (row === endNode.row && col === endNode.col)
      ) {
        continue;
      }

      if (Math.random() < density) {
        walls.push({ row, col });
      }
    }
  }

  return walls;
};

/**
 * Spiral Maze - Creates a spiral pattern
 */
const spiralMaze = (
  grid: GridNode[][],
  startNode: { row: number; col: number },
  endNode: { row: number; col: number }
): { row: number; col: number }[] => {
  const walls: { row: number; col: number }[] = [];
  const rows = grid.length;
  const cols = grid[0].length;

  let top = 0;
  let bottom = rows - 1;
  let left = 0;
  let right = cols - 1;
  let count = 0;

  while (top <= bottom && left <= right) {
    // Add walls with gaps
    if (count % 2 === 0) {
      // Top row
      for (let col = left; col <= right; col++) {
        if (
          col !== right && // Leave gap
          !(top === startNode.row && col === startNode.col) &&
          !(top === endNode.row && col === endNode.col)
        ) {
          walls.push({ row: top, col });
        }
      }
      top += 2;

      // Right column
      for (let row = top - 2; row <= bottom; row++) {
        if (
          row !== bottom && // Leave gap
          !(row === startNode.row && right === startNode.col) &&
          !(row === endNode.row && right === endNode.col)
        ) {
          walls.push({ row, col: right });
        }
      }
      right -= 2;
    } else {
      // Bottom row
      for (let col = right + 2; col >= left; col--) {
        if (
          col !== left && // Leave gap
          !(bottom === startNode.row && col === startNode.col) &&
          !(bottom === endNode.row && col === endNode.col)
        ) {
          walls.push({ row: bottom, col });
        }
      }
      bottom -= 2;

      // Left column
      for (let row = bottom + 2; row >= top; row--) {
        if (
          row !== top && // Leave gap
          !(row === startNode.row && left === startNode.col) &&
          !(row === endNode.row && left === endNode.col)
        ) {
          walls.push({ row, col: left });
        }
      }
      left += 2;
    }
    count++;
  }

  return walls;
};

/**
 * Stair Maze - Creates a stair-step pattern
 */
const stairMaze = (
  grid: GridNode[][],
  startNode: { row: number; col: number },
  endNode: { row: number; col: number }
): { row: number; col: number }[] => {
  const walls: { row: number; col: number }[] = [];
  const rows = grid.length;
  const cols = grid[0].length;

  for (let i = 0; i < Math.min(rows, cols) - 2; i++) {
    // Horizontal line
    const row = i + 1;
    for (let col = i + 1; col < cols - i - 1; col++) {
      if (
        !(row === startNode.row && col === startNode.col) &&
        !(row === endNode.row && col === endNode.col)
      ) {
        // Leave passage
        if (i % 2 === 0 && col === cols - i - 2) continue;
        if (i % 2 === 1 && col === i + 1) continue;
        walls.push({ row, col });
      }
    }

    if (i + 2 >= rows - i - 1) break;
  }

  return walls;
};

export { recursiveDivisionMaze, randomMaze, spiralMaze, stairMaze };
