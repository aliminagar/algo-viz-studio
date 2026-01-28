import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Github, Linkedin, ExternalLink } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <motion.header
      className="w-full glass border-b border-slate-800/50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-[1800px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink flex items-center justify-center">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink blur-lg opacity-50" />
            </motion.div>
            
            <div>
              <h1 className="font-display text-xl md:text-2xl font-bold tracking-wider">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink">
                  ALGO VIZ
                </span>
                <span className="text-slate-300 ml-2">STUDIO</span>
              </h1>
              <p className="text-xs text-slate-500 tracking-wide">
                Interactive Algorithm Visualization
              </p>
            </div>
          </div>

          {/* Navigation / Links */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="#pathfinding" label="Pathfinding" active />
            <NavLink href="#sorting" label="Sorting" soon />
            <NavLink href="#graphs" label="Graphs" soon />
            <NavLink href="#ml" label="ML Concepts" soon />
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-dark-700 text-slate-400 hover:text-white hover:bg-dark-600 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="GitHub Repository"
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-dark-700 text-slate-400 hover:text-neon-blue hover:bg-dark-600 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

interface NavLinkProps {
  href: string;
  label: string;
  active?: boolean;
  soon?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ href, label, active, soon }) => (
  <a
    href={href}
    className={`relative text-sm font-medium transition-all ${
      active
        ? 'text-neon-blue'
        : soon
        ? 'text-slate-600 cursor-not-allowed'
        : 'text-slate-400 hover:text-white'
    }`}
  >
    {label}
    {active && (
      <motion.div
        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-neon-blue"
        layoutId="nav-underline"
      />
    )}
    {soon && (
      <span className="absolute -top-2 -right-6 text-[8px] px-1 py-0.5 rounded bg-slate-700 text-slate-400">
        SOON
      </span>
    )}
  </a>
);

export default Header;
