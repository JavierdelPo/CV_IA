import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { searchLocalKnowledge } from '../../lib/localSearch';
import { X, Send, Sparkles, AlertCircle, Bot, User, ShieldCheck } from 'lucide-react';

interface ChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini-api' | 'local-rag';
}

export const ChatAssistant: React.FC<ChatAssistantProps> = ({ isOpen, onClose }) => {
  const { content, language } = useLanguage();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: language === 'es'
        ? 'Hola, soy el asistente del perfil de Javier del Pozo Zapirain. Pregúntame sobre su experiencia, formación académica o habilidades verificadas.'
        : 'Hello, I am the assistant for Javier del Pozo Zapirain’s profile. Ask me about his verified experience, education, or skills.',
      source: 'local-rag',
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSend = async (questionToSend?: string) => {
    const q = (questionToSend || input).trim();
    if (!q || loading) return;

    if (q.length > 250) {
      setErrorNotice(
        language === 'es'
          ? 'La pregunta supera el límite de 250 caracteres.'
          : 'Question exceeds the 250-character limit.'
      );
      return;
    }

    setErrorNotice(null);
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setLoading(true);

    try {
      // First attempt serverless endpoint
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, language }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', text: data.answer, source: 'gemini-api' },
        ]);
        setLoading(false);
        return;
      }

      // If serverless endpoint is unavailable (e.g., in local static preview or missing key),
      // fallback to client-side local search
      const fallbackResult = searchLocalKnowledge(q, language);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: fallbackResult.answer, source: 'local-rag' },
      ]);
    } catch {
      // Network failure or static environment fallback
      const fallbackResult = searchLocalKnowledge(q, language);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: fallbackResult.answer, source: 'local-rag' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-chat-title"
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[600px] max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-ochre-100 text-ochre-700">
              <Sparkles className="w-4 h-4 text-ochre-600" />
            </div>
            <div>
              <h2 id="ai-chat-title" className="text-sm font-bold text-navy-900">
                {content.aiAssistant.modalTitle}
              </h2>
              <p className="text-xs text-slate-500">
                {content.aiAssistant.modalSubtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Cerrar asistente"
            className="p-1.5 rounded-lg text-slate-400 hover:text-navy-900 hover:bg-slate-200/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Verification banner */}
        <div className="px-5 py-2 bg-slate-100/70 border-b border-slate-200/60 flex items-center gap-2 text-[11px] text-slate-600 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-ochre-600 shrink-0" />
          <span>{content.aiAssistant.disclaimer}</span>
        </div>

        {/* Messages list */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`p-1.5 rounded-full shrink-0 ${
                  msg.role === 'user'
                    ? 'bg-navy-900 text-white'
                    : 'bg-ochre-100 text-ochre-700'
                }`}
              >
                {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-navy-900 text-white rounded-br-xs'
                    : 'bg-slate-100 text-slate-800 rounded-bl-xs'
                }`}
              >
                <p>{msg.text}</p>
                {msg.source && msg.role === 'assistant' && (
                  <span className="block mt-1 text-[10px] text-slate-500 font-mono">
                    {msg.source === 'gemini-api' ? '✓ Gemini API (Server-side)' : '✓ Base de datos contrastada (RAG local)'}
                  </span>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-slate-400 text-xs pl-2">
              <Bot className="w-3.5 h-3.5 text-ochre-600 animate-bounce" />
              <span>Consultando fuentes contrastadas...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick suggestions */}
        {messages.length <= 2 && (
          <div className="px-4 py-2 bg-slate-50/50 border-t border-slate-100 flex flex-wrap gap-1.5">
            {content.aiAssistant.suggestedQuestions.map((sq, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(sq)}
                className="text-left text-xs px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 hover:border-ochre-500 hover:text-ochre-700 transition-colors"
              >
                {sq}
              </button>
            ))}
          </div>
        )}

        {errorNotice && (
          <div className="px-4 py-1.5 bg-red-50 text-red-700 text-xs flex items-center gap-1.5 border-t border-red-100">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errorNotice}</span>
          </div>
        )}

        {/* Input area */}
        <div className="p-3 sm:p-4 border-t border-slate-200 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              maxLength={250}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={content.aiAssistant.inputPlaceholder}
              disabled={loading}
              className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label={content.aiAssistant.sendButton}
              className="p-2.5 rounded-xl bg-navy-900 text-white hover:bg-navy-800 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre-600"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1.5 px-1">
            <span>{250 - input.length} caracteres restantes</span>
            <span>Máx 10 preguntas/min</span>
          </div>
        </div>
      </div>
    </div>
  );
};
