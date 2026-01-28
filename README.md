# Algorithm Visualization Studio

An interactive, visually stunning pathfinding algorithm visualizer built with React, TypeScript, and modern web technologies. Watch in real-time as algorithms explore nodes, make decisions, and find the optimal path between two points.

![Algorithm Visualization Studio](docs/Demo_Landing_Page.jpg)

---

## Table of Contents

- [About](#about)
- [Key Features](#key-features)
- [Pathfinding Algorithms](#pathfinding-algorithms)
- [How the Algorithms Work](#how-the-algorithms-work)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Project Architecture](#project-architecture)
- [Testing](#testing)
- [Performance](#performance)
- [Deployment](#deployment)
- [Future Roadmap](#future-roadmap)
- [Author](#author)
- [License](#license)

---

## About

Algorithm Visualization Studio is an educational tool designed to help developers, students, and enthusiasts understand how pathfinding algorithms work through interactive visualization.

### Why This Project?

Understanding algorithms from textbooks can be challenging. This tool brings algorithms to life by showing exactly how they make decisions, which nodes they explore, and why some algorithms are faster or more optimal than others.

### What Makes This Different

- **Beautiful UI**: Cyberpunk-inspired design with neon glow effects, not just another boring grid
- **Real Metrics**: See actual execution time, nodes explored, and path cost in real-time
- **Weighted Support**: Test how Dijkstra and A\* handle weighted nodes differently than BFS
- **Comprehensive Testing**: 151 unit tests with ~90% code coverage
- **Production Ready**: Optimized build, responsive design, deployable to any static host

---

## Key Features

### Interactive Grid System

| Feature              | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| **Wall Drawing**     | Click and drag to create obstacles anywhere on the grid     |
| **Weight Placement** | Add weighted nodes (cost=5) to test weighted algorithms     |
| **Node Dragging**    | Drag the start (green) and end (pink) nodes to any position |
| **Eraser Tool**      | Remove walls and weights with a single click                |
| **Grid Clear**       | Reset the entire grid or just the visualization path        |

### Maze Generation Algorithms

| Maze Type              | Description                                                         | Difficulty |
| ---------------------- | ------------------------------------------------------------------- | ---------- |
| **Recursive Division** | Creates structured mazes with recursive wall placement and passages | Hard       |
| **Random**             | Scatters walls randomly (~30% density)                              | Medium     |
| **Spiral**             | Generates spiral patterns requiring navigation around curves        | Medium     |
| **Stair Pattern**      | Creates horizontal barriers with gaps                               | Easy       |

### Real-Time Statistics

The statistics panel updates live during visualization:

- **Nodes Explored**: Total cells visited during search
- **Path Length**: Number of steps in the final path
- **Path Cost**: Weighted cost (important for Dijkstra/A\*)
- **Execution Time**: Measured in microseconds
- **Search Efficiency**: Path length / Nodes explored ratio

### Animation Controls

- **Speed Slider**: Control visualization speed from slow (educational) to fast
- **Clear Path**: Remove visualization while keeping walls
- **Clear All**: Reset entire grid to initial state
- **Stop**: Interrupt running visualization

---

## Pathfinding Algorithms

### Algorithm Comparison Matrix

| Algorithm    | Finds Shortest Path | Handles Weights | Time Complexity | Space Complexity | Best Use Case        |
| ------------ | :-----------------: | :-------------: | --------------- | ---------------- | -------------------- |
| **A\***      |       ✅ Yes        |     ✅ Yes      | O((V+E) log V)  | O(V)             | GPS, Games, Robotics |
| **Dijkstra** |       ✅ Yes        |     ✅ Yes      | O((V+E) log V)  | O(V)             | Network Routing      |
| **BFS**      |       ✅ Yes        |      ❌ No      | O(V + E)        | O(V)             | Unweighted Graphs    |
| **DFS**      |        ❌ No        |      ❌ No      | O(V + E)        | O(V)             | Maze Solving, Cycles |
| **Greedy**   |        ❌ No        |      ❌ No      | O((V+E) log V)  | O(V)             | Quick Approximations |

### When to Use Each Algorithm

**A\* Search**

- You need the shortest path AND speed
- You have a good heuristic (like Manhattan distance for grids)
- Single source to single destination

**Dijkstra's Algorithm**

- You need guaranteed shortest path in weighted graphs
- Finding paths to multiple destinations
- Network routing protocols (OSPF uses Dijkstra)

**Breadth-First Search (BFS)**

- Unweighted graphs where all edges have equal cost
- Finding shortest path by number of edges
- Level-order traversal

**Depth-First Search (DFS)**

- Memory is limited (uses less than BFS)
- Finding ANY path, not necessarily shortest
- Detecting cycles, topological sorting

**Greedy Best-First**

- Speed is more important than optimality
- You need a quick approximation
- The path doesn't need to be perfect

---

## How the Algorithms Work

### A\* Search Algorithm

A\* combines the actual distance traveled (g) with an estimated distance to goal (h):

```
f(n) = g(n) + h(n)

g(n) = actual cost from start to current node
h(n) = heuristic estimate from current node to goal
f(n) = total estimated cost of path through node n
```

This implementation uses **Manhattan Distance** as the heuristic:

```typescript
h(n) = |current.x - goal.x| + |current.y - goal.y|
```

A\* is optimal when the heuristic is **admissible** (never overestimates the true cost).

### Dijkstra's Algorithm

Dijkstra's explores nodes in order of their distance from the start:

1. Initialize all distances to infinity, start node to 0
2. Add start to priority queue
3. While queue not empty:
   - Extract node with minimum distance
   - For each neighbor, update distance if shorter path found
   - Add updated neighbors to queue
4. Path found when goal is extracted

### Breadth-First Search

BFS uses a FIFO queue to explore level by level:

1. Add start to queue
2. While queue not empty:
   - Dequeue front node
   - If goal, reconstruct path
   - Enqueue all unvisited neighbors
3. Guarantees shortest path in unweighted graphs

### Depth-First Search

DFS uses a LIFO stack (or recursion) to go deep before backtracking:

1. Push start to stack
2. While stack not empty:
   - Pop top node
   - If goal, reconstruct path
   - Push all unvisited neighbors
3. Finds A path, not necessarily shortest

### Greedy Best-First Search

Greedy only considers the heuristic, ignoring actual cost:

```
f(n) = h(n)  // Only the heuristic!
```

Fast but can be fooled by obstacles into taking longer paths.

---

## Tech Stack

### Frontend Framework

| Technology     | Version | Role                                    |
| -------------- | ------- | --------------------------------------- |
| **React**      | 18.2    | Component-based UI with hooks           |
| **TypeScript** | 5.3     | Static typing, interfaces, better DX    |
| **Vite**       | 5.1     | Lightning-fast HMR and optimized builds |

### Styling & Animation

| Technology        | Version | Role                                         |
| ----------------- | ------- | -------------------------------------------- |
| **Tailwind CSS**  | 3.4     | Utility-first styling, custom theme          |
| **Framer Motion** | 11.0    | Smooth node animations and transitions       |
| **Custom CSS**    | -       | Neon glow effects, gradients, glass morphism |

### State Management

| Technology  | Version | Role                                     |
| ----------- | ------- | ---------------------------------------- |
| **Zustand** | 4.5     | Lightweight global state, no boilerplate |

### Testing

| Technology          | Version | Role                           |
| ------------------- | ------- | ------------------------------ |
| **Vitest**          | 1.3     | Fast unit testing, Vite-native |
| **Testing Library** | 14.2    | React component testing        |
| **jsdom**           | 24.0    | DOM simulation                 |

---

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm 9.0 or higher

```bash
# Verify installations
node --version   # v18.x.x or higher
npm --version    # 9.x.x or higher
```

### Installation

```bash
# Clone the repository
git clone https://github.com/aliminagar/algo-viz-studio.git

# Enter project directory
cd algo-viz-studio

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at **http://localhost:5173**

### Available Scripts

| Command                 | Description                              |
| ----------------------- | ---------------------------------------- |
| `npm run dev`           | Start development server with hot reload |
| `npm run build`         | Create production build in `/dist`       |
| `npm run preview`       | Preview production build locally         |
| `npm test`              | Run tests in watch mode                  |
| `npm run test:run`      | Run all tests once                       |
| `npm run test:coverage` | Generate coverage report                 |

---

## Usage Guide

### Step-by-Step Tutorial

**Step 1: Choose an Algorithm**

Click one of the algorithm buttons: A\* Search, Dijkstra, BFS, DFS, or Greedy. The info panel will show details about the selected algorithm.

**Step 2: Create a Challenge**

Option A - Draw walls manually:

- Select the "Wall" tool
- Click and drag on the grid to create obstacles

Option B - Generate a maze:

- Click "Recursive Division", "Random", "Spiral", or "Stair Pattern"
- Walls will be automatically placed

**Step 3: Position Start and End**

- Drag the green node (start) to your desired starting position
- Drag the pink node (end) to your desired destination

**Step 4: Visualize**

- Adjust the speed slider if desired
- Click the green "VISUALIZE" button
- Watch as the algorithm explores nodes (shown in cyan)
- See the final path highlighted in bright green

**Step 5: Analyze**

Check the Statistics panel:

- How many nodes did it explore?
- What's the path length?
- How long did it take?

**Step 6: Compare**

- Click "Clear Path" to keep walls but reset visualization
- Select a different algorithm
- Click "VISUALIZE" again
- Compare the statistics!

### Pro Tips

1. **A\* vs Dijkstra**: On the same maze, A\* often explores fewer nodes
2. **BFS vs DFS**: BFS finds shortest path; DFS might find a longer one
3. **Weighted Nodes**: Only A\* and Dijkstra respect weights - BFS treats them as regular nodes
4. **Greedy Trap**: Create an obstacle that "hides" the goal to fool Greedy

---

## Project Architecture

### Directory Structure

```
algo-viz-studio/
│
├── src/
│   ├── algorithms/              # Core algorithm implementations
│   │   ├── index.ts             # Algorithm exports & metadata
│   │   ├── astar.ts             # A* with Manhattan heuristic
│   │   ├── dijkstra.ts          # Dijkstra's shortest path
│   │   ├── bfs.ts               # Breadth-First Search
│   │   ├── dfs.ts               # Depth-First Search
│   │   ├── greedy.ts            # Greedy Best-First
│   │   └── mazeGeneration.ts    # 4 maze generation algorithms
│   │
│   ├── components/              # React UI components
│   │   ├── index.ts             # Component exports
│   │   ├── Header.tsx           # App header with navigation
│   │   ├── Grid.tsx             # Main 25x50 visualization grid
│   │   ├── Node.tsx             # Individual cell with animations
│   │   ├── ControlPanel.tsx     # Algorithm & tool selection
│   │   └── StatsPanel.tsx       # Real-time statistics
│   │
│   ├── store/                   # State management
│   │   └── useGridStore.ts      # Zustand store (grid, algorithms, UI)
│   │
│   ├── types/                   # TypeScript definitions
│   │   └── index.ts             # GridNode, AlgorithmResult, etc.
│   │
│   ├── utils/                   # Helper functions
│   │   └── gridUtils.ts         # Grid operations, pathfinding helpers
│   │
│   ├── __tests__/               # Test suites
│   │   ├── algorithms.test.ts   # 40 algorithm tests
│   │   ├── gridUtils.test.ts    # 32 utility tests
│   │   ├── store.test.ts        # 42 state management tests
│   │   ├── components.test.tsx  # 22 component tests
│   │   └── mazeGeneration.test.ts # 15 maze tests
│   │
│   ├── App.tsx                  # Root component
│   ├── main.tsx                 # Entry point
│   ├── index.css                # Tailwind + custom styles
│   └── setupTests.ts            # Test configuration
│
├── docs/
│   └── demo.png                 # Screenshot for README
│
├── public/                      # Static assets
├── index.html                   # HTML entry
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── vite.config.ts               # Vite config
├── vitest.config.ts             # Test config
├── tailwind.config.js           # Tailwind theme
├── postcss.config.js            # PostCSS config
├── netlify.toml                 # Deployment config
└── LICENSE                      # MIT License
```

### Key Design Decisions

**Why Zustand over Redux?**

- Minimal boilerplate
- No action creators or reducers
- Built-in TypeScript support
- Smaller bundle size

**Why Framer Motion?**

- Declarative animations
- Easy spring physics
- AnimatePresence for exit animations
- Great React integration

**Why Vite over CRA?**

- 10-100x faster cold start
- Instant hot module replacement
- Optimized production builds
- Native ES modules

---

## Testing

### Test Suite Overview

```bash
# Run all 151 tests
npm run test:run

# Run with coverage
npm run test:coverage

# Run in watch mode during development
npm test
```

### Coverage Report

| File/Category   | Statements | Branches | Functions | Lines    |
| --------------- | ---------- | -------- | --------- | -------- |
| **algorithms/** | 94.4%      | 88.6%    | 95.7%     | 95.0%    |
| **components/** | 100%       | 100%     | 100%      | 100%     |
| **store/**      | 72.6%      | 72.2%    | 92.1%     | 76.1%    |
| **utils/**      | 97.4%      | 100%     | 93.1%     | 98.3%    |
| **Overall**     | **~90%**   | **~87%** | **~94%**  | **~90%** |

### What's Tested

**Algorithm Tests (40 tests)**

- Each algorithm finds valid paths
- Optimal algorithms find shortest paths
- Handles edge cases: blocked paths, single-cell grids, narrow corridors
- Correctly processes weighted nodes

**Utility Tests (32 tests)**

- Grid creation and manipulation
- Neighbor finding
- Path reconstruction
- Distance calculations

**Store Tests (42 tests)**

- Wall toggling
- Node movement
- Algorithm selection
- Grid clearing and resizing

**Component Tests (22 tests)**

- Correct rendering with various props
- User interactions

---

## Performance

### Optimization Techniques

| Technique               | Benefit                                            |
| ----------------------- | -------------------------------------------------- |
| **React.memo**          | Prevents unnecessary re-renders of 1250 grid nodes |
| **Zustand selectors**   | Components only re-render when their slice changes |
| **CSS transforms**      | Hardware-accelerated animations                    |
| **Vite code splitting** | Lazy loading for faster initial load               |

### Bundle Analysis

| Chunk     | Size (gzipped) |
| --------- | -------------- |
| Main JS   | ~111 KB        |
| CSS       | ~2.4 KB        |
| **Total** | **~114 KB**    |

### Lighthouse Scores

| Metric         | Score |
| -------------- | ----- |
| Performance    | 95+   |
| Accessibility  | 90+   |
| Best Practices | 100   |
| SEO            | 90+   |

---

## Deployment

### Deploy to Netlify (Recommended)

**Option 1: Git Integration**

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com) → "Add new site"
3. Select "Import an existing project"
4. Connect your GitHub repo
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

**Option 2: Manual Deploy**

```bash
# Build production bundle
npm run build

# Drag and drop the 'dist' folder to Netlify
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

---

## Future Roadmap

### Version 2.0 - Sorting Visualizer

- [ ] Bubble Sort
- [ ] Selection Sort
- [ ] Insertion Sort
- [ ] Merge Sort
- [ ] Quick Sort
- [ ] Heap Sort

### Version 3.0 - Graph Algorithms

- [ ] Minimum Spanning Tree (Prim's, Kruskal's)
- [ ] Topological Sort
- [ ] Strongly Connected Components
- [ ] Bellman-Ford

### Version 4.0 - ML Visualizations

- [ ] K-Means Clustering
- [ ] K-Nearest Neighbors
- [ ] Linear Regression
- [ ] Gradient Descent

### Enhancements

- [ ] Side-by-side algorithm comparison
- [ ] Save/load maze configurations
- [ ] Algorithm speed benchmarking
- [ ] Mobile touch gestures
- [ ] Dark/light theme toggle
- [ ] Step-by-step tutorial mode

---

## Author

### Alireza Minagar, MD, MBA, MS

Neurologist and Software Engineer with 20+ years of clinical experience transitioning into software engineering and data science. Combining deep medical domain expertise with modern full-stack development skills.

**Professional Background:**

- 290+ peer-reviewed publications in neurology and bioinformatics
- Former Professor and Chair of Neurology at LSUHSC
- MS in Software Engineering, MS in Bioinformatics

**Technical Skills:**

- Frontend: React, TypeScript, Tailwind CSS, Framer Motion
- Backend: Python, Node.js, AWS
- Data: SQL, Pandas, scikit-learn

**Connect:**

- GitHub: [github.com/aliminagar](https://github.com/aliminagar)
- LinkedIn:www.linkedin.com/in/alireza-minagar-b450aa173

---

## License

This project is licensed under the MIT License.

```
MIT License

Copyright (c) 2025 Alireza Minagar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

**If you found this project helpful, please give it a ⭐ on GitHub!**
