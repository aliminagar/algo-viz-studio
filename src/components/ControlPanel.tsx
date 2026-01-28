import React from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Square,
  Trash2,
  RotateCcw,
  Grid3X3,
  Zap,
  Weight,
  Eraser,
  Move,
  Target,
} from 'lucide-react';
import { useGridStore } from '../store/useGridStore';
import { algorithmInfo } from '../algorithms';
import { AlgorithmType, MazeType } from '../types';

const ControlPanel: React.FC = () => {
  const {
    currentAlgorithm,
    setAlgorithm,
    animationSpeed,
    setAnimationSpeed,
    isRunning,
    isFinished,
    currentTool,
    setCurrentTool,
    runVisualization,
    stopVisualization,
    clearGridCompletely,
    clearPath,
    generateMazePattern,
  } = useGridStore();

  const algorithms: AlgorithmType[] = ['astar', 'dijkstra', 'bfs', 'dfs', 'greedy'];
  const mazeTypes: { type: MazeType; label: string }[] = [
    { type: 'recursive-division', label: 'Recursive Division' },
    { type: 'random', label: 'Random' },
    { type: 'spiral', label: 'Spiral' },
    { type: 'stair', label: 'Stair Pattern' },
  ];

  const tools = [
    { id: 'wall' as const, icon: Grid3X3, label: 'Wall', color: 'text-slate-400' },
    { id: 'weight' as const, icon: Weight, label: 'Weight', color: 'text-neon-orange' },
    { id: 'eraser' as const, icon: Eraser, label: 'Eraser', color: 'text-neon-blue' },
  ];

  return (
    <motion.div
      className="w-full glass rounded-xl p-6 space-y-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Main Controls Row */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Visualize Button */}
        <motion.button
          className={`btn-cyber flex items-center gap-2 px-6 py-3 rounded-lg font-display font-semibold text-sm uppercase tracking-wider transition-all ${
            isRunning
              ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30'
              : 'bg-neon-green/20 text-neon-green border border-neon-green/50 hover:bg-neon-green/30 glow-green'
          }`}
          onClick={isRunning ? stopVisualization : runVisualization}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={false}
          data-testid="visualize-button"
        >
          {isRunning ? (
            <>
              <Square size={18} />
              Stop
            </>
          ) : (
            <>
              <Play size={18} />
              Visualize
            </>
          )}
        </motion.button>

        {/* Clear Buttons */}
        <div className="flex gap-2">
          <motion.button
            className="btn-cyber flex items-center gap-2 px-4 py-3 rounded-lg bg-dark-700 text-slate-300 border border-slate-600/50 hover:border-neon-blue/50 hover:text-neon-blue transition-all text-sm"
            onClick={clearPath}
            disabled={isRunning}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="clear-path-button"
          >
            <RotateCcw size={16} />
            Clear Path
          </motion.button>

          <motion.button
            className="btn-cyber flex items-center gap-2 px-4 py-3 rounded-lg bg-dark-700 text-slate-300 border border-slate-600/50 hover:border-neon-pink/50 hover:text-neon-pink transition-all text-sm"
            onClick={clearGridCompletely}
            disabled={isRunning}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="clear-grid-button"
          >
            <Trash2 size={16} />
            Clear All
          </motion.button>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-dark-800 border border-slate-700/50">
          <Zap size={16} className="text-neon-yellow" />
          <label className="text-xs text-slate-400 uppercase tracking-wider">Speed</label>
          <input
            type="range"
            min="1"
            max="100"
            value={101 - animationSpeed}
            onChange={(e) => setAnimationSpeed(101 - parseInt(e.target.value))}
            className="w-24 h-2 bg-dark-600 rounded-lg appearance-none cursor-pointer accent-neon-blue"
            disabled={isRunning}
            data-testid="speed-slider"
          />
          <span className="text-xs text-neon-blue font-mono w-8">
            {101 - animationSpeed}x
          </span>
        </div>
      </div>

      {/* Algorithm Selection */}
      <div className="space-y-3">
        <h3 className="text-xs font-display uppercase tracking-wider text-slate-400">
          Algorithm
        </h3>
        <div className="flex flex-wrap gap-2">
          {algorithms.map((algo) => (
            <motion.button
              key={algo}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                currentAlgorithm === algo
                  ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/50 glow-blue'
                  : 'bg-dark-700 text-slate-400 border border-slate-600/50 hover:border-slate-500'
              }`}
              onClick={() => setAlgorithm(algo)}
              disabled={isRunning}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-testid={`algorithm-${algo}`}
            >
              {algorithmInfo[algo].name}
            </motion.button>
          ))}
        </div>

        {/* Algorithm Info */}
        <div className="p-4 rounded-lg bg-dark-800/50 border border-slate-700/30">
          <p className="text-sm text-slate-300 leading-relaxed">
            {algorithmInfo[currentAlgorithm].description}
          </p>
          <div className="flex flex-wrap gap-4 mt-3 text-xs">
            <span className="text-slate-500">
              Time: <span className="text-neon-blue font-mono">{algorithmInfo[currentAlgorithm].timeComplexity}</span>
            </span>
            <span className="text-slate-500">
              Space: <span className="text-neon-purple font-mono">{algorithmInfo[currentAlgorithm].spaceComplexity}</span>
            </span>
            <span className={algorithmInfo[currentAlgorithm].weighted ? 'text-neon-green' : 'text-slate-500'}>
              {algorithmInfo[currentAlgorithm].weighted ? '✓ Weighted' : '✗ Unweighted'}
            </span>
            <span className={algorithmInfo[currentAlgorithm].optimal ? 'text-neon-green' : 'text-neon-orange'}>
              {algorithmInfo[currentAlgorithm].optimal ? '✓ Optimal' : '✗ Not Optimal'}
            </span>
          </div>
        </div>
      </div>

      {/* Tools and Maze */}
      <div className="flex flex-wrap gap-6">
        {/* Drawing Tools */}
        <div className="space-y-3">
          <h3 className="text-xs font-display uppercase tracking-wider text-slate-400">
            Tools
          </h3>
          <div className="flex gap-2">
            {tools.map((tool) => (
              <motion.button
                key={tool.id}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                  currentTool === tool.id
                    ? 'bg-neon-purple/20 text-neon-purple border border-neon-purple/50'
                    : 'bg-dark-700 text-slate-400 border border-slate-600/50 hover:border-slate-500'
                }`}
                onClick={() => setCurrentTool(tool.id)}
                disabled={isRunning}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`tool-${tool.id}`}
              >
                <tool.icon size={16} className={currentTool === tool.id ? '' : tool.color} />
                {tool.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Maze Generation */}
        <div className="space-y-3">
          <h3 className="text-xs font-display uppercase tracking-wider text-slate-400">
            Generate Maze
          </h3>
          <div className="flex flex-wrap gap-2">
            {mazeTypes.map((maze) => (
              <motion.button
                key={maze.type}
                className="px-3 py-2 rounded-lg text-sm bg-dark-700 text-slate-400 border border-slate-600/50 hover:border-neon-pink/50 hover:text-neon-pink transition-all"
                onClick={() => generateMazePattern(maze.type)}
                disabled={isRunning}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`maze-${maze.type}`}
              >
                {maze.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-6 pt-4 border-t border-slate-700/50">
        <LegendItem color="#39ff14" label="Start Node" glow />
        <LegendItem color="#ff2d95" label="End Node" glow />
        <LegendItem color="#1e293b" label="Wall" border />
        <LegendItem color="rgba(0, 212, 255, 0.4)" label="Visited" />
        <LegendItem color="#39ff14" label="Shortest Path" glow />
        <LegendItem color="#ff6600" label="Weight" />
      </div>
    </motion.div>
  );
};

interface LegendItemProps {
  color: string;
  label: string;
  glow?: boolean;
  border?: boolean;
}

const LegendItem: React.FC<LegendItemProps> = ({ color, label, glow, border }) => (
  <div className="flex items-center gap-2">
    <div
      className="w-5 h-5 rounded"
      style={{
        backgroundColor: color,
        boxShadow: glow ? `0 0 8px ${color}` : 'none',
        border: border ? '1px solid rgba(255,255,255,0.1)' : 'none',
      }}
    />
    <span className="text-xs text-slate-400">{label}</span>
  </div>
);

export default ControlPanel;
