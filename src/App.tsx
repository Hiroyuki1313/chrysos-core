import { useEffect, useMemo } from 'react';
import { db } from './infrastructure/firebase/firebaseConfig';
import { FirestoreConfigRepository } from './infrastructure/firebase/FirestoreConfigRepository';
import { useWatchConfig } from './application/hooks/useWatchConfig';
import ChrysosShell from './components/ChrysosShell';
import ViewSwitcher from './components/ViewSwitcher';
import type { ChrysosState, Theme } from './domain/models/ChrysosConfig';
import './index.css';

/**
 * @component App — View Orchestrator.
 * SRP: conecta infrastructure → application → UI.
 * Aplica CSS mutation cada vez que Firestore emite un nuevo tema.
 */
const App = () => {
  const repo = useMemo(() => new FirestoreConfigRepository(db), []);
  const config = useWatchConfig(repo) as ChrysosState | null;

  useEffect(() => {
    if (config?.theme) applyTheme(config.theme);
  }, [config?.theme]);

  if (!config) return <LoadingScreen />;

  return (
    <ChrysosShell>
      <ViewSwitcher mode={config.layout?.mode ?? 'chat'} systemReply={config.system_reply} />
    </ChrysosShell>
  );
};

/** Mutación CSS atómica — pure side-effect, máx. 5 líneas. */
function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  const blur = typeof theme.blur === 'number' ? `${theme.blur}px` : (theme.blur ?? '10px');
  root.style.setProperty('--primary-color', theme.primary  ?? '#ffd700');
  root.style.setProperty('--bg-blur',       blur);
  root.style.setProperty('--bg-dark',       theme.bg       ?? '#0a0a0c');
  root.style.setProperty('--glass-opacity', String(theme.opacity ?? 0.15));
}

/** Pantalla de carga mientras Firestore entrega el primer snapshot. */
const LoadingScreen = () => (
  <div style={{
    position: 'fixed', inset: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#0a0a0c', color: '#ffd700',
    fontFamily: "'JetBrains Mono', monospace", fontSize: '0.9rem',
    letterSpacing: '0.15em',
  }}>
    ▸ Invocando la esencia de Chrysos…
  </div>
);

export default App;
