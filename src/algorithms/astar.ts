import { GridNode, AlgorithmResult } from '../types';
import { getUnvisitedNeighbors, reconstructPath, manhattanDistance } from '../utils/gridUtils';

/**
 * A* (A-Star) Algorithm
 * 
 * A weighted pathfinding algorithm that uses a heuristic to guide the search
 * towards the goal, making it more efficient than Dijkstra's for single-target searches.
 * 
 * f(n) = g(n) + h(n)
 * where:
 * - g(n) = actual cost from start to node n
 * - h(n) = estimated cost from node n to goal (heuristic)
 * - f(n) = total estimated cost through node n
 * 
 * Time Complexity: O((V + E) log V) with priority queue
 * Space Complexity: O(V)
 * 
 * @param grid - The 2D grid of nodes
 * @param startNode - The starting node
 * @param endNode - The target node
 * @returns AlgorithmResult containing visited nodes and shortest path
 */
export const astar = (
  grid: GridNode[][],
  startNode: GridNode,
  endNode: GridNode
): AlgorithmResult => {
  const startTime = performance.now();
  const visitedNodesInOrder: GridNode[] = [];
  const openSet: GridNode[] = [];
  
  // Initialize start node
  startNode.distance = 0; // g(n)
  startNode.heuristic = manhattanDistance(startNode, endNode); // h(n)
  startNode.totalCost = startNode.heuristic; // f(n) = g(n) + h(n)
  
  openSet.push(startNode);
  
  while (openSet.length > 0) {
    // Sort by total cost (f = g + h) and get node with lowest f
    openSet.sort((a, b) => {
      // Break ties by preferring lower heuristic (closer to goal)
      if (a.totalCost === b.totalCost) {
        return a.heuristic - b.heuristic;
      }
      return a.totalCost - b.totalCost;
    });
    
    const currentNode = openSet.shift()!;
    
    // Skip walls
    if (currentNode.isWall) continue;
    
    // Skip already visited nodes
    if (currentNode.isVisited) continue;
    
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
      // Calculate tentative g score
      const tentativeGScore = currentNode.distance + neighbor.weight;
      
      if (tentativeGScore < neighbor.distance) {
        // This path is better than any previous one
        neighbor.previousNode = currentNode;
        neighbor.distance = tentativeGScore; // g(n)
        neighbor.heuristic = manhattanDistance(neighbor, endNode); // h(n)
        neighbor.totalCost = neighbor.distance + neighbor.heuristic; // f(n)
        
        // Add to open set if not already there
        if (!openSet.includes(neighbor)) {
          openSet.push(neighbor);
        }
      }
    }
  }
  
  const endTime = performance.now();
  const shortestPath = reconstructPath(endNode);
  const pathFound = endNode.isVisited;
  
  return {
    visitedNodesInOrder,
    shortestPath: pathFound ? shortestPath : [],
    executionTime: endTime - startTime,
    nodesExplored: visitedNodesInOrder.length,
    pathLength: pathFound ? shortestPath.length : 0,
    pathCost: pathFound ? calculatePathCost(shortestPath) : 0,
  };
};

/**
 * Calculates total path cost considering weights
 */
const calculatePathCost = (path: GridNode[]): number => {
  return path.reduce((sum, node) => sum + node.weight, 0);
};

export default astar;
