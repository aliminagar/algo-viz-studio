import { GridNode, AlgorithmResult } from '../types';
import { getUnvisitedNeighbors, reconstructPath } from '../utils/gridUtils';

/**
 * Breadth-First Search (BFS) Algorithm
 * 
 * An unweighted pathfinding algorithm that explores nodes level by level,
 * guaranteeing the shortest path in terms of number of edges (not weight).
 * 
 * Uses a queue (FIFO) to process nodes, exploring all neighbors at the current
 * depth before moving to nodes at the next depth level.
 * 
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Note: BFS does NOT consider edge weights. For weighted graphs, use Dijkstra's.
 * 
 * @param grid - The 2D grid of nodes
 * @param startNode - The starting node
 * @param endNode - The target node
 * @returns AlgorithmResult containing visited nodes and shortest path
 */
export const bfs = (
  grid: GridNode[][],
  startNode: GridNode,
  endNode: GridNode
): AlgorithmResult => {
  const startTime = performance.now();
  const visitedNodesInOrder: GridNode[] = [];
  const queue: GridNode[] = [];
  
  // Initialize start node
  startNode.distance = 0;
  startNode.isVisited = true;
  visitedNodesInOrder.push(startNode);
  queue.push(startNode);
  
  while (queue.length > 0) {
    // Dequeue the front node (FIFO)
    const currentNode = queue.shift()!;
    
    // Check if we reached the end
    if (currentNode === endNode) {
      break;
    }
    
    // Get unvisited neighbors
    const neighbors = getUnvisitedNeighbors(currentNode, grid);
    
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited && !neighbor.isWall) {
        // Mark as visited and enqueue
        neighbor.isVisited = true;
        neighbor.distance = currentNode.distance + 1;
        neighbor.previousNode = currentNode;
        visitedNodesInOrder.push(neighbor);
        queue.push(neighbor);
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
    pathCost: pathFound ? shortestPath.length : 0, // BFS doesn't consider weights
  };
};

export default bfs;
