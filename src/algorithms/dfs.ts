import { GridNode, AlgorithmResult } from '../types';
import { getUnvisitedNeighbors, reconstructPath } from '../utils/gridUtils';

/**
 * Depth-First Search (DFS) Algorithm
 * 
 * An unweighted graph traversal algorithm that explores as far as possible
 * along each branch before backtracking.
 * 
 * Uses a stack (LIFO) to process nodes, diving deep into one path before
 * exploring alternatives.
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V) for the stack
 * 
 * Note: DFS does NOT guarantee the shortest path. It finds A path, not
 * necessarily the optimal one. Useful for maze exploration and connectivity.
 * 
 * @param grid - The 2D grid of nodes
 * @param startNode - The starting node
 * @param endNode - The target node
 * @returns AlgorithmResult containing visited nodes and path found
 */
export const dfs = (
  grid: GridNode[][],
  startNode: GridNode,
  endNode: GridNode
): AlgorithmResult => {
  const startTime = performance.now();
  const visitedNodesInOrder: GridNode[] = [];
  const stack: GridNode[] = [];
  
  // Initialize start node
  startNode.distance = 0;
  stack.push(startNode);
  
  while (stack.length > 0) {
    // Pop the top node (LIFO)
    const currentNode = stack.pop()!;
    
    // Skip if already visited or is a wall
    if (currentNode.isVisited || currentNode.isWall) {
      continue;
    }
    
    // Mark as visited
    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);
    
    // Check if we reached the end
    if (currentNode === endNode) {
      break;
    }
    
    // Get unvisited neighbors and push to stack
    const neighbors = getUnvisitedNeighbors(currentNode, grid);
    
    // Reverse to maintain consistent direction priority (right, down, left, up)
    for (let i = neighbors.length - 1; i >= 0; i--) {
      const neighbor = neighbors[i];
      if (!neighbor.isVisited && !neighbor.isWall) {
        neighbor.previousNode = currentNode;
        neighbor.distance = currentNode.distance + 1;
        stack.push(neighbor);
      }
    }
  }
  
  const endTime = performance.now();
  const path = reconstructPath(endNode);
  const pathFound = endNode.isVisited;
  
  return {
    visitedNodesInOrder,
    shortestPath: pathFound ? path : [],
    executionTime: endTime - startTime,
    nodesExplored: visitedNodesInOrder.length,
    pathLength: pathFound ? path.length : 0,
    pathCost: pathFound ? path.length : 0, // DFS doesn't optimize for cost
  };
};

/**
 * Recursive DFS implementation (alternative)
 * Note: Not used in visualization to avoid stack overflow on large grids
 */
export const dfsRecursive = (
  grid: GridNode[][],
  startNode: GridNode,
  endNode: GridNode,
  visitedNodesInOrder: GridNode[] = []
): boolean => {
  // Base cases
  if (startNode.isWall || startNode.isVisited) {
    return false;
  }
  
  // Mark as visited
  startNode.isVisited = true;
  visitedNodesInOrder.push(startNode);
  
  // Check if we found the end
  if (startNode === endNode) {
    return true;
  }
  
  // Explore neighbors
  const neighbors = getUnvisitedNeighbors(startNode, grid);
  
  for (const neighbor of neighbors) {
    neighbor.previousNode = startNode;
    if (dfsRecursive(grid, neighbor, endNode, visitedNodesInOrder)) {
      return true;
    }
  }
  
  return false;
};

export default dfs;
