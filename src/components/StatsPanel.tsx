import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Route, Clock, Target, TrendingUp, Layers } from 'lucide-react';
import { useGridStore } from '../store/useGridStore';
import { formatTime } from '../utils/gridUtils';

const StatsPanel: React.FC = () => {
  const { result, isRunning, isFinished, currentAlgorithm } = useGridStore();

  const stats = [
    {
      icon: Target,
      label: 'Nodes Explored',
      value: result?.nodesExplored ?? 0,
      color: 'text-neon-blue',
      bgColor: 'bg-neon-blue/10',
      borderColor: 'border-neon-blue/30',
    },
    {
      icon: Route,
      label: 'Path Length',
      value: result?.pathLength ?? 0,
      suffix: 'nodes',
      color: 'text-neon-green',
      bgColor: 'bg-neon-green/10',
      borderColor: 'border-neon-green/30',
    },
    {
      icon: Layers,
      label: 'Path Cost',
      value: result?.pathCost ?? 0,
      color: 'text-neon-purple',
      bgColor: 'bg-neon-purple/10',
      borderColor: 'border-neon-purple/30',
    },
    {
      icon: Clock,
      label: 'Execution Time',
      value: result ? formatTime(result.executionTime) : '0ms',
      isTime: true,
      color: 'text-neon-pink',
      bgColor: 'bg-neon-pink/10',
      borderColor: 'border-neon-pink/30',
    },
  ];

  return (
    <motion.div
      className="w-full glass rounded-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-display uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Activity size={14} className="text-neon-blue" />
          Statistics
        </h3>
        <AnimatePresence>
          {isRunning && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/20 border border-neon-blue/30"
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-neon-blue"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
              <span className="text-xs text-neon-blue font-medium">Running</span>
            </motion.div>
          )}
          {isFinished && !isRunning && result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                result.pathLength > 0
                  ? 'bg-neon-green/20 border border-neon-green/30'
                  : 'bg-neon-pink/20 border border-neon-pink/30'
              }`}
            >
              <span className={`text-xs font-medium ${result.pathLength > 0 ? 'text-neon-green' : 'text-neon-pink'}`}>
                {result.pathLength > 0 ? 'Path Found!' : 'No Path'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className={`p-4 rounded-lg ${stat.bgColor} border ${stat.borderColor} transition-all`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon size={14} className={stat.color} />
              <span className="text-xs text-slate-400">{stat.label}</span>
            </div>
            <motion.div
              className={`text-2xl font-display font-bold ${stat.color}`}
              key={typeof stat.value === 'number' ? stat.value : stat.value}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {stat.isTime ? stat.value : stat.value.toLocaleString()}
              {stat.suffix && (
                <span className="text-xs font-normal text-slate-500 ml-1">{stat.suffix}</span>
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Efficiency Indicator */}
      {isFinished && result && result.pathLength > 0 && (
        <motion.div
          className="mt-4 p-4 rounded-lg bg-dark-800/50 border border-slate-700/30"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp size={14} className="text-neon-blue" />
              <span className="text-xs text-slate-400">Search Efficiency</span>
            </div>
            <span className="text-sm font-mono text-neon-green">
              {((result.pathLength / result.nodesExplored) * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-2 h-2 bg-dark-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-neon-blue to-neon-green"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((result.pathLength / result.nodesExplored) * 100, 100)}%` }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            {currentAlgorithm === 'astar'
              ? 'A* uses heuristics to minimize explored nodes'
              : currentAlgorithm === 'dijkstra'
              ? "Dijkstra explores more nodes but guarantees shortest path"
              : currentAlgorithm === 'bfs'
              ? 'BFS explores level by level (optimal for unweighted)'
              : currentAlgorithm === 'dfs'
              ? 'DFS explores deeply first (not optimal)'
              : 'Greedy is fast but may not find optimal path'}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default StatsPanel;
