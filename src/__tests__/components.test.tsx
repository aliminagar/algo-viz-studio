import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import Node from '../components/Node';
import { GridNode } from '../types';
import { createNode } from '../utils/gridUtils';

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
      const { whileHover, whileTap, initial, animate, transition, ...validProps } = props as any;
      return <div {...validProps}>{children}</div>;
    },
  },
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));

describe('Node Component', () => {
  const mockOnMouseDown = vi.fn();
  const mockOnMouseEnter = vi.fn();
  const mockOnMouseUp = vi.fn();

  const defaultProps = {
    onMouseDown: mockOnMouseDown,
    onMouseEnter: mockOnMouseEnter,
    onMouseUp: mockOnMouseUp,
    size: 24,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const createTestNode = (overrides: Partial<GridNode> = {}): GridNode => ({
    ...createNode(5, 5),
    ...overrides,
  });

  it('should render empty node', () => {
    const node = createTestNode();
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toBeInTheDocument();
  });

  it('should render start node with icon', () => {
    const node = createTestNode({ isStart: true });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toBeInTheDocument();
    // Start node should have SVG icon
    expect(element.querySelector('svg')).toBeInTheDocument();
  });

  it('should render end node with icon', () => {
    const node = createTestNode({ isEnd: true });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element.querySelector('svg')).toBeInTheDocument();
  });

  it('should render wall node with correct styling', () => {
    const node = createTestNode({ isWall: true });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toHaveStyle({ backgroundColor: '#1e293b' });
  });

  it('should render visited node', () => {
    const node = createTestNode({ isVisited: true });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toBeInTheDocument();
  });

  it('should render path node', () => {
    const node = createTestNode({ isPath: true });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toBeInTheDocument();
  });

  it('should render weighted node with weight value', () => {
    const node = createTestNode({ weight: 5 });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toHaveTextContent('5');
  });

  it('should call onMouseDown with correct coordinates', () => {
    const node = createTestNode({ row: 3, col: 7 });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-3-7');
    fireEvent.mouseDown(element);
    
    expect(mockOnMouseDown).toHaveBeenCalledWith(3, 7);
  });

  it('should call onMouseEnter with correct coordinates', () => {
    const node = createTestNode({ row: 2, col: 8 });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-2-8');
    fireEvent.mouseEnter(element);
    
    expect(mockOnMouseEnter).toHaveBeenCalledWith(2, 8);
  });

  it('should call onMouseUp', () => {
    const node = createTestNode();
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    fireEvent.mouseUp(element);
    
    expect(mockOnMouseUp).toHaveBeenCalled();
  });

  it('should have correct aria-label for empty node', () => {
    const node = createTestNode({ row: 4, col: 6 });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-4-6');
    expect(element).toHaveAttribute('aria-label', 'Cell 4, 6');
  });

  it('should have correct aria-label for start node', () => {
    const node = createTestNode({ row: 0, col: 0, isStart: true });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-0-0');
    expect(element).toHaveAttribute('aria-label', 'Cell 0, 0 - Start');
  });

  it('should have correct aria-label for end node', () => {
    const node = createTestNode({ row: 9, col: 9, isEnd: true });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-9-9');
    expect(element).toHaveAttribute('aria-label', 'Cell 9, 9 - End');
  });

  it('should have correct aria-label for wall node', () => {
    const node = createTestNode({ isWall: true });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toHaveAttribute('aria-label', 'Cell 5, 5 - Wall');
  });

  it('should have correct aria-label for weighted node', () => {
    const node = createTestNode({ weight: 3 });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toHaveAttribute('aria-label', 'Cell 5, 5 - Weight 3');
  });

  it('should have gridcell role', () => {
    const node = createTestNode();
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toHaveAttribute('role', 'gridcell');
  });

  it('should apply custom size', () => {
    const node = createTestNode();
    render(<Node node={node} {...defaultProps} size={32} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).toHaveStyle({ width: '32px', height: '32px' });
  });

  it('should not show weight for start node', () => {
    const node = createTestNode({ isStart: true, weight: 5 });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).not.toHaveTextContent('5');
  });

  it('should not show weight for end node', () => {
    const node = createTestNode({ isEnd: true, weight: 5 });
    render(<Node node={node} {...defaultProps} />);
    
    const element = screen.getByTestId('node-5-5');
    expect(element).not.toHaveTextContent('5');
  });
});

describe('Node Component Edge Cases', () => {
  const defaultProps = {
    onMouseDown: vi.fn(),
    onMouseEnter: vi.fn(),
    onMouseUp: vi.fn(),
    size: 24,
  };

  it('should handle node at position (0, 0)', () => {
    const node = createNode(0, 0);
    render(<Node node={node} {...defaultProps} />);
    
    expect(screen.getByTestId('node-0-0')).toBeInTheDocument();
  });

  it('should handle large position values', () => {
    const node: GridNode = { ...createNode(99, 199), row: 99, col: 199 };
    render(<Node node={node} {...defaultProps} />);
    
    expect(screen.getByTestId('node-99-199')).toBeInTheDocument();
  });

  it('should handle multiple state flags', () => {
    const node = createNode(5, 5);
    node.isVisited = true;
    node.isPath = true;
    
    render(<Node node={node} {...defaultProps} />);
    
    // Path should take precedence over visited
    const element = screen.getByTestId('node-5-5');
    expect(element).toBeInTheDocument();
  });
});
