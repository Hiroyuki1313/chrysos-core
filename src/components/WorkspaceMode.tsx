import { motion } from 'framer-motion';
import ChatMode from './ChatMode';
import './WorkspaceMode.css';

/**
 * @component WorkspaceMode
 * SRP: layout pantalla dividida — sidebar (chat) + main (visualización).
 * La glassmorphism usa --primary-color (mutable por Firestore).
 */
interface Props {
  systemReply?: string;
}

const WorkspaceMode = ({ systemReply }: Props) => (
  <motion.div
    className="workspace-mode"
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.98 }}
    transition={{ duration: 0.25, ease: 'easeOut' }}
  >
    {/* Sidebar: Chat integrado */}
    <aside className="workspace-sidebar glass-accent">
      <ChatMode systemReply={systemReply} />
    </aside>

    {/* Main: área de visualización dinámica */}
    <main className="workspace-main">
      <div className="workspace-canvas">
        <div className="canvas-placeholder">
          <span className="canvas-icon">◈</span>
          <p className="canvas-label">VISUALIZATION CANVAS</p>
          <p className="canvas-sub">Conecta un componente de visualización aquí.</p>
        </div>
      </div>
    </main>
  </motion.div>
);

export default WorkspaceMode;
