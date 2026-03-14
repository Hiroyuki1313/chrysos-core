import { useState, useRef, useEffect } from 'react';
import './ChatView.css';

interface Message {
  id: number;
  role: 'user' | 'chrysos';
  text: string;
}

const BOOT_MSG: Message = {
  id: 0,
  role: 'chrysos',
  text: '> CHRYSOS_CORE_V1 initialized. Firestore-driven reactive mode active. How can I assist?',
};

/**
 * @component ChatView
 * SRP: Renders a terminal-style chat interface.
 * Maintains local message state; ready to be connected to any AI backend.
 */
const ChatView = () => {
  const [messages, setMessages] = useState<Message[]>([BOOT_MSG]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: Date.now(), role: 'user', text: trimmed };
    const echoMsg: Message = {
      id: Date.now() + 1,
      role: 'chrysos',
      text: `> Received: "${trimmed}" — AI integration pending.`,
    };
    setMessages((prev) => [...prev, userMsg, echoMsg]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div className="chat-view">
      <header className="chat-header">
        <span className="chat-title">▸ CHRYSOS TERMINAL</span>
        <div className="header-dots">
          <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        </div>
      </header>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message message--${msg.role}`}>
            <span className="message-prefix">
              {msg.role === 'chrysos' ? 'CHRYSOS' : 'YOU'}
            </span>
            <p className="message-text">{msg.text}</p>
          </div>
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
          placeholder="Type a command or message…"
          rows={1}
          aria-label="Chat input"
        />
        <button className="send-btn" onClick={handleSend} aria-label="Send">
          ↵
        </button>
      </footer>
    </div>
  );
};

export default ChatView;
