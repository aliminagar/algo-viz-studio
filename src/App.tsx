import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header, Grid, ControlPanel, StatsPanel } from './components';
import { useGridStore } from './store/useGridStore';

const App: React.FC = () => {
  const initializeGrid = useGridStore((state) => state.initializeGrid);

  useEffect(() => {
    initializeGrid();
  }, [initializeGrid]);

  return (
    <div className="min-h-screen bg-dark-950 cyber-grid">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5 pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 md:px-6 py-6 space-y-6">
          {/* Controls */}
          <ControlPanel />

          {/* Grid */}
          <Grid />

          {/* Stats */}
          <StatsPanel />

          {/* Instructions */}
          <motion.div
            className="glass rounded-xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-xs font-display uppercase tracking-wider text-slate-400 mb-4">
              How to Use
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-300">
              <div className="space-y-2">
                <h4 className="font-semibold text-neon-blue">Draw Obstacles</h4>
                <p className="text-slate-400">
                  Click and drag on the grid to draw walls. Select the Wall tool and paint barriers
                  for the algorithm to navigate around.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-neon-purple">Move Start/End</h4>
                <p className="text-slate-400">
                  Drag the green start node or pink end node to reposition them anywhere on the grid.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-neon-green">Visualize</h4>
                <p className="text-slate-400">
                  Select an algorithm and click Visualize to watch it find the shortest path. Compare
                  different algorithms to understand their behavior.
                </p>
              </div>
            </div>
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="glass border-t border-slate-800/50 py-4">
          <div className="max-w-[1800px] mx-auto px-6 text-center text-xs text-slate-500">
            <p>
              Built with React, TypeScript, Tailwind CSS, and Framer Motion •{' '}
              <a href="https://github.com" className="text-neon-blue hover:underline">
                View Source
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
