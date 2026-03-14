import { useState, useRef, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { db } from '../infrastructure/firebase/firebaseConfig';
import { FirestorePromptRepository } from '../infrastructure/firebase/FirestorePromptRepository';
import './ChatMode.css';

interface Message {
  id: string;
  role: 'user' | 'chrysos';
  text: string;
  pending?: boolean;
}

const BOOT: Message = {
  id: 'boot',
  role: 'chrysos',
  text: '▸ CHRYSOS_CORE_V1 online. Escribe un prompt y Gemini mutará la interfaz.',
};

interface Props {
  systemReply?: string; // Viene de Firestore chrysos_config/state.system_reply
}

/**
 * @component ChatMode
 * SRP: terminal chat que envía prompts a Firestore y muestra la respuesta de Gemini.
 * Recibe systemReply como prop (flujo unidireccional) — sin acoplamiento a Firestore.
 */
const ChatMode = ({ systemReply }: Props) => {
  const [messages, setMessages] = useState<Message[]>([BOOT]);
  const [input, setInput]       = useState('');
  const [sending, setSending]   = useState(false);
  const [lastReply, setLastReply] = useState<string | undefined>(undefined);
  const bottomRef = useRef<HTMLDivElement>(null);
  const repo = useMemo(() => new FirestorePromptRepository(db), []);

  // Cuando Firestore actualiza system_reply, se elimina el pending y se inyecta la respuesta
  useEffect(() => {
    if (!systemReply || systemReply === lastReply) return;
    setLastReply(systemReply);
    setMessages((prev) => {
      const withoutPending = prev.filter((m) => m.id !== 'pending');
      const geminiMsg: Message = { id: `gemini-${Date.now()}`, role: 'chrysos', text: systemReply };
      return [...withoutPending, geminiMsg];
    });
    setSending(false);
  }, [systemReply, lastReply]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || sending) return;
    setInput('');
    setSending(true);

    const userMsg:    Message = { id: `u-${Date.now()}`, role: 'user',    text: trimmed };
    const pendingMsg: Message = { id: 'pending',          role: 'chrysos', text: '▸ Consultando a Gemini…', pending: true };
    setMessages((prev) => [...prev, userMsg, pendingMsg]);

    try {
      await repo.sendPrompt({ text: trimmed });
    } catch {
      setMessages((prev) => prev.map((m) =>
        m.id === 'pending'
          ? { ...m, id: `err-${Date.now()}`, text: '▸ Error: Firestore no disponible.', pending: false }
          : m
      ));
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <motion.div
      className="chat-mode"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <header className="chat-header">
        <span className="chat-title">▸ CHRYSOS TERMINAL</span>
        <div className="header-dots">
          <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        </div>
      </header>

      <div className="chat-messages">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            className={`message message--${msg.role}${msg.pending ? ' message--pending' : ''}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <span className="message-prefix">{msg.role === 'chrysos' ? 'CHRYSOS' : 'YOU'}</span>
            <p className="message-text">{msg.text}</p>
          </motion.div>
        ))}
        <div ref={bottomRef} />
      </div>

      <footer className="chat-input-bar">
        <span className="prompt-symbol">⌘</span>
        <textarea
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={sending ? 'Gemini procesando…' : 'Escribe un prompt…'}
          rows={1}
          disabled={sending}
          aria-label="Chat input"
        />
        <button className="send-btn" onClick={handleSend} disabled={sending} aria-label="Send">
          {sending ? '…' : '↵'}
        </button>
      </footer>
    </motion.div>
  );
};

export default ChatMode;
