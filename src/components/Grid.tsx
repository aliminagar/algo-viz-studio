import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Node from './Node';
import { useGridStore } from '../store/useGridStore';

const Grid: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [nodeSize, setNodeSize] = useState(24);

  const {
    grid,
    rows,
    cols,
    initializeGrid,
    handleMouseDown,
    handleMouseEnter,
    handleMouseUp,
    resizeGrid,
  } = useGridStore();

  // Initialize grid on mount
  useEffect(() => {
    initializeGrid();
  }, [initializeGrid]);

  // Calculate node size based on container
  useEffect(() => {
    const calculateNodeSize = () => {
      if (gridRef.current) {
        const containerWidth = gridRef.current.offsetWidth - 48; // padding
        const containerHeight = window.innerHeight - 320; // header + controls
        const maxNodeWidth = Math.floor(containerWidth / cols);
        const maxNodeHeight = Math.floor(containerHeight / rows);
        const size = Math.min(maxNodeWidth, maxNodeHeight, 28);
        setNodeSize(Math.max(size, 16));
      }
    };

    calculateNodeSize();
    window.addEventListener('resize', calculateNodeSize);
    return () => window.removeEventListener('resize', calculateNodeSize);
  }, [rows, cols]);

  // Prevent context menu
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  if (grid.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-neon-blue">Loading grid...</div>
      </div>
    );
  }

  return (
    <motion.div
      ref={gridRef}
      className="relative w-full overflow-hidden rounded-xl glass p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onContextMenu={handleContextMenu}
      onMouseLeave={handleMouseUp}
      data-testid="pathfinding-grid"
      role="grid"
      aria-label="Pathfinding visualization grid"
    >
      {/* Scanline overlay effect */}
      <div className="absolute inset-0 pointer-events-none scanlines opacity-20" />
      
      {/* Grid background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5 pointer-events-none" />
      
      {/* Grid container */}
      <div
        className="flex flex-col items-center gap-0 relative z-10"
        style={{ touchAction: 'none' }}
      >
        {grid.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex gap-0"
            role="row"
          >
            {row.map((node, colIndex) => (
              <Node
                key={`${rowIndex}-${colIndex}`}
                node={node}
                onMouseDown={handleMouseDown}
                onMouseEnter={handleMouseEnter}
                onMouseUp={handleMouseUp}
                size={nodeSize}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-neon-blue/50 rounded-tl-lg" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-neon-pink/50 rounded-tr-lg" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-neon-purple/50 rounded-bl-lg" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-neon-green/50 rounded-br-lg" />
    </motion.div>
  );
};

export default Grid;
