import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { GridNode } from '../types';

interface NodeProps {
  node: GridNode;
  onMouseDown: (row: number, col: number) => void;
  onMouseEnter: (row: number, col: number) => void;
  onMouseUp: () => void;
  size?: number;
}

const Node: React.FC<NodeProps> = memo(({
  node,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  size = 24,
}) => {
  const { row, col, isStart, isEnd, isWall, isVisited, isPath, weight } = node;

  const getNodeClass = (): string => {
    if (isStart) return 'node-start';
    if (isEnd) return 'node-end';
    if (isPath) return 'node-path';
    if (isWall) return 'node-wall';
    if (isVisited) return 'node-visited';
    if (weight > 1) return 'node-weight';
    return 'node-empty';
  };

  const getBackgroundColor = (): string => {
    if (isStart) return '#39ff14'; // neon green
    if (isEnd) return '#ff2d95'; // neon pink
    if (isPath) return '#39ff14'; // neon green
    if (isWall) return '#1e293b'; // dark slate
    if (isVisited) return 'rgba(0, 212, 255, 0.4)'; // neon blue with opacity
    if (weight > 1) return '#ff6600'; // neon orange for weights
    return 'transparent';
  };

  const getBorderColor = (): string => {
    if (isStart || isEnd) return 'transparent';
    return 'rgba(100, 116, 139, 0.2)';
  };

  const getBoxShadow = (): string => {
    if (isStart) return '0 0 10px #39ff14, 0 0 20px #39ff14';
    if (isEnd) return '0 0 10px #ff2d95, 0 0 20px #ff2d95';
    if (isPath) return '0 0 8px #39ff14';
    if (isVisited) return '0 0 4px rgba(0, 212, 255, 0.3)';
    return 'none';
  };

  return (
    <motion.div
      className={`node ${getNodeClass()}`}
      style={{
        width: size,
        height: size,
        backgroundColor: getBackgroundColor(),
        border: `1px solid ${getBorderColor()}`,
        boxShadow: getBoxShadow(),
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '10px',
        fontWeight: 'bold',
        color: isWeight(weight) ? '#fff' : 'transparent',
        userSelect: 'none',
      }}
      initial={false}
      animate={{
        scale: isPath ? [1, 1.2, 1] : isVisited ? [0.3, 1] : 1,
        backgroundColor: getBackgroundColor(),
      }}
      transition={{
        duration: isPath ? 0.3 : isVisited ? 0.4 : 0.1,
        ease: 'easeOut',
      }}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={onMouseUp}
      data-testid={`node-${row}-${col}`}
      role="gridcell"
      aria-label={getAriaLabel(node)}
    >
      {isStart && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-3 h-3"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-dark-950">
            <path d="M8 5v14l11-7z" />
          </svg>
        </motion.div>
      )}
      {isEnd && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-3 h-3"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-dark-950">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
        </motion.div>
      )}
      {weight > 1 && !isStart && !isEnd && (
        <span className="text-[8px] font-bold">{weight}</span>
      )}
    </motion.div>
  );
});

const isWeight = (weight: number): boolean => weight > 1;

const getAriaLabel = (node: GridNode): string => {
  const { row, col, isStart, isEnd, isWall, isVisited, isPath, weight } = node;
  let label = `Cell ${row}, ${col}`;
  if (isStart) label += ' - Start';
  if (isEnd) label += ' - End';
  if (isWall) label += ' - Wall';
  if (isPath) label += ' - Path';
  if (isVisited) label += ' - Visited';
  if (weight > 1) label += ` - Weight ${weight}`;
  return label;
};

Node.displayName = 'Node';

export default Node;
