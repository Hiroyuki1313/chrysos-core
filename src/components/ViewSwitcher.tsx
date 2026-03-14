import { AnimatePresence } from 'framer-motion';
import type { ChrysosState } from '../domain/models/ChrysosConfig';
import ChatMode from './ChatMode';
import WorkspaceMode from './WorkspaceMode';
import './ViewSwitcher.css';

type ViewMode = ChrysosState['layout']['mode'];

interface Props {
  mode: ViewMode;
  systemReply?: string;
}

/**
 * @component ViewSwitcher
 * SRP: renderizado condicional + pasa systemReply a los modos de vista.
 * OCP: nuevo modo = nueva branch aquí, sin tocar lógica existente.
 */
const ViewSwitcher = ({ mode, systemReply }: Props) => (
  <section className="view-switcher" aria-live="polite">
    <AnimatePresence mode="wait">
      {mode === 'workspace'
        ? <WorkspaceMode key="workspace" systemReply={systemReply} />
        : mode === 'dashboard'
          ? <div key="dashboard" className="placeholder-view">📊 Dashboard</div>
          : mode === 'editor'
            ? <div key="editor" className="placeholder-view">✏️ Editor</div>
            : <ChatMode key="chat" systemReply={systemReply} />
      }
    </AnimatePresence>
  </section>
);

export default ViewSwitcher;
