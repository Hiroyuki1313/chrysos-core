import type { ReactNode } from 'react';
import './ChrysosShell.css';

interface Props {
  children: ReactNode;
}

/**
 * @component ChrysosShell
 * SRP: wraps the entire app in a terminal-glassmorphism shell.
 * Provides the ambient background, the glass panel container,
 * and the animated scanline overlay.
 */
const ChrysosShell = ({ children }: Props) => (
  <div className="chrysos-root">
    <div className="ambient-orb orb-1" />
    <div className="ambient-orb orb-2" />
    <div className="scanlines" aria-hidden="true" />
    <main className="glass-panel chrysos-shell">
      {children}
    </main>
  </div>
);

export default ChrysosShell;
