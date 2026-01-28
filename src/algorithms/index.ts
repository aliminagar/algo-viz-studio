import { AlgorithmType, AlgorithmInfo, GridNode, AlgorithmResult } from '../types';
import { dijkstra } from './dijkstra';
import { astar } from './astar';
import { bfs } from './bfs';
import { dfs } from './dfs';
import { greedy } from './greedy';

/**
 * Algorithm metadata for UI display and comparison
 */
export const algorithmInfo: Record<AlgorithmType, AlgorithmInfo> = {
  dijkstra: {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    description:
      "Dijkstra's algorithm finds the shortest path between nodes in a weighted graph. It explores nodes in order of their distance from the start, guaranteeing the optimal solution.",
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    weighted: true,
    optimal: true,
    complete: true,
  },
  astar: {
    id: 'astar',
    name: 'A* Search',
    description:
      'A* is an informed search algorithm that uses a heuristic to estimate the distance to the goal. It combines the benefits of Dijkstra (optimal) and Greedy (fast) by considering both path cost and estimated remaining distance.',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    weighted: true,
    optimal: true,
    complete: true,
  },
  bfs: {
    id: 'bfs',
    name: 'Breadth-First Search',
    description:
      'BFS explores nodes level by level, visiting all neighbors before moving deeper. It guarantees the shortest path in unweighted graphs but ignores edge weights.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    weighted: false,
    optimal: true, // Only in unweighted graphs
    complete: true,
  },
  dfs: {
    id: 'dfs',
    name: 'Depth-First Search',
    description:
      'DFS explores as far as possible along each branch before backtracking. It finds a path but not necessarily the shortest one. Useful for maze generation and connectivity checking.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    weighted: false,
    optimal: false,
    complete: true, // In finite graphs
  },
  greedy: {
    id: 'greedy',
    name: 'Greedy Best-First',
    description:
      'Greedy search always expands the node closest to the goal (by heuristic). It is fast but can be fooled by obstacles and does not guarantee the optimal path.',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    weighted: false,
    optimal: false,
    complete: false, // Can get stuck in infinite graphs
  },
};

/**
 * Runs the specified algorithm on the grid
 */
export const runAlgorithm = (
  algorithmType: AlgorithmType,
  grid: GridNode[][],
  startNode: GridNode,
  endNode: GridNode
): AlgorithmResult => {
  switch (algorithmType) {
    case 'dijkstra':
      return dijkstra(grid, startNode, endNode);
    case 'astar':
      return astar(grid, startNode, endNode);
    case 'bfs':
      return bfs(grid, startNode, endNode);
    case 'dfs':
      return dfs(grid, startNode, endNode);
    case 'greedy':
      return greedy(grid, startNode, endNode);
    default:
      throw new Error(`Unknown algorithm: ${algorithmType}`);
  }
};

export { dijkstra, astar, bfs, dfs, greedy };
