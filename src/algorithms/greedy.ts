import { GridNode, AlgorithmResult } from '../types';
import { getUnvisitedNeighbors, reconstructPath, manhattanDistance } from '../utils/gridUtils';

/**
 * Greedy Best-First Search Algorithm
 * 
 * A pathfinding algorithm that always expands the node that appears to be
 * closest to the goal based on a heuristic function. Unlike A*, it only
 * considers the estimated distance to the goal, not the cost so far.
 * 
 * Uses only h(n) - the heuristic estimate to the goal
 * 
 * Time Complexity: O((V + E) log V) with priority queue
 * Space Complexity: O(V)
 * 
 * Note: Greedy search is fast but does NOT guarantee the shortest path.
 * It can be easily fooled by obstacles that require going "away" from the goal.
 * 
 * @param grid - The 2D grid of nodes
 * @param startNode - The starting node
 * @param endNode - The target node
 * @returns AlgorithmResult containing visited nodes and path found
 */
export const greedy = (
  grid: GridNode[][],
  startNode: GridNode,
  endNode: GridNode
): AlgorithmResult => {
  const startTime = performance.now();
  const visitedNodesInOrder: GridNode[] = [];
  const openSet: GridNode[] = [];
  
  // Initialize start node with heuristic
  startNode.heuristic = manhattanDistance(startNode, endNode);
  startNode.distance = 0;
  openSet.push(startNode);
  
  while (openSet.length > 0) {
    // Sort by heuristic only (distance to goal estimate)
    openSet.sort((a, b) => a.heuristic - b.heuristic);
    
    const currentNode = openSet.shift()!;
    
    // Skip walls and visited nodes
    if (currentNode.isWall || currentNode.isVisited) {
      continue;
    }
    
    // Mark as visited
    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);
    
    // Check if we reached the end
    if (currentNode === endNode) {
      break;
    }
    
    // Process neighbors
    const neighbors = getUnvisitedNeighbors(currentNode, grid);
    
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited && !openSet.includes(neighbor)) {
        neighbor.previousNode = currentNode;
        neighbor.heuristic = manhattanDistance(neighbor, endNode);
        neighbor.distance = currentNode.distance + neighbor.weight;
        openSet.push(neighbor);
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
    pathCost: pathFound ? calculatePathCost(path) : 0,
  };
};

/**
 * Calculates total path cost considering weights
 */
const calculatePathCost = (path: GridNode[]): number => {
  return path.reduce((sum, node) => sum + node.weight, 0);
};

export default greedy;
