import { GridNode, AlgorithmResult } from '../types';
import { getUnvisitedNeighbors, reconstructPath, sortNodesByDistance, getAllNodes } from '../utils/gridUtils';

/**
 * Dijkstra's Algorithm
 * 
 * A weighted shortest path algorithm that explores nodes in order of their
 * distance from the start node. Guarantees the shortest path.
 * 
 * Time Complexity: O((V + E) log V) with priority queue
 * Space Complexity: O(V)
 * 
 * @param grid - The 2D grid of nodes
 * @param startNode - The starting node
 * @param endNode - The target node
 * @returns AlgorithmResult containing visited nodes and shortest path
 */
export const dijkstra = (
  grid: GridNode[][],
  startNode: GridNode,
  endNode: GridNode
): AlgorithmResult => {
  const startTime = performance.now();
  const visitedNodesInOrder: GridNode[] = [];
  
  // Initialize start node distance
  startNode.distance = 0;
  
  // Get all unvisited nodes
  const unvisitedNodes = getAllNodes(grid);
  
  while (unvisitedNodes.length > 0) {
    // Sort by distance and get closest node
    unvisitedNodes.sort((a, b) => a.distance - b.distance);
    const closestNode = unvisitedNodes.shift()!
    
    // Skip walls
    if (closestNode.isWall) continue;
    
    // If closest node has infinite distance, we're trapped
    if (closestNode.distance === Infinity) {
      break;
    }
    
    // Mark as visited
    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);
    
    // Check if we reached the end
    if (closestNode === endNode) {
      break;
    }
    
    // Update neighbors
    updateUnvisitedNeighbors(closestNode, grid);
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
 * Updates the distance of unvisited neighbors
 */
const updateUnvisitedNeighbors = (node: GridNode, grid: GridNode[][]): void => {
  const unvisitedNeighbors = getUnvisitedNeighbors(node, grid);
  
  for (const neighbor of unvisitedNeighbors) {
    const newDistance = node.distance + neighbor.weight;
    if (newDistance < neighbor.distance) {
      neighbor.distance = newDistance;
      neighbor.previousNode = node;
    }
  }
};

/**
 * Calculates total path cost considering weights
 */
const calculatePathCost = (path: GridNode[]): number => {
  return path.reduce((sum, node) => sum + node.weight, 0);
};

export default dijkstra;
