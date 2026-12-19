import { useCallback, useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  answerPortfolioQuestion,
  QUICK_QUESTIONS,
  type AssistantReply,
} from '../data/assistantKnowledge';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  reply: AssistantReply;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  reply: {
    text: `Hello! Ask me anything about Matthews Nickle A—his projects, 8 Queens AI/ML internship, hackathons, skills, certifications, or contact details.`,
  },
};

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  const resetConversation = useCallback(() => {
    setInput('');
    setMessages([INITIAL_MESSAGE]);
  }, []);

  const openAssistant = useCallback(() => {
    resetConversation();
    setOpen(true);
  }, [resetConversation]);

  const closeAssistant = useCallback(() => {
    setOpen(false);
    resetConversation();
  }, [resetConversation]);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAssistant();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, closeAssistant]);

  const submitQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      reply: { text: trimmed },
    };

    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      reply: answerPortfolioQuestion(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Portfolio Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="gradient-border mb-3 flex h-[480px] max-h-[75vh] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl bg-surface/95 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stroke px-4 py-3.5 bg-bg/60">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-gradient text-[#0A0A0A]">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-text">Portfolio Assistant</p>
                  <p className="text-[10px] text-accent">Instant answers from verified info</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAssistant}
                aria-label="Close assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stroke bg-bg text-muted hover:text-text transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-xs">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                        isUser
                          ? 'bg-accent-gradient font-medium text-[#0A0A0A]'
                          : 'border border-stroke bg-bg/85 text-text/95'
                      }`}
                    >
                      <p>{msg.reply.text}</p>

                      {msg.reply.bullets && msg.reply.bullets.length > 0 && (
                        <ul className="mt-2 space-y-1 border-t border-white/10 pt-2 text-[11px] text-muted">
                          {msg.reply.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {msg.reply.links && msg.reply.links.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {msg.reply.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target={link.external ? '_blank' : undefined}
                              rel={link.external ? 'noopener noreferrer' : undefined}
                              download={link.download ? 'Matthews_Nickle_Resume.pdf' : undefined}
                              onClick={() => {
                                if (link.href.startsWith('#')) {
                                  closeAssistant();
                                }
                              }}
                              className="inline-flex items-center rounded-full border border-accent/40 bg-surface px-2.5 py-1 text-[10px] font-medium text-accent hover:border-accent hover:text-text transition-colors"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={listEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-stroke/70 px-3 py-2 bg-bg/40">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => submitQuestion(q)}
                  className="shrink-0 rounded-full border border-stroke bg-surface px-2.5 py-1 text-[10px] text-muted hover:border-accent/50 hover:text-text transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitQuestion(input);
              }}
              className="flex items-center gap-2 border-t border-stroke bg-bg/80 p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, internship..."
                aria-label="Ask portfolio assistant"
                className="flex-1 rounded-full border border-stroke bg-surface px-3.5 py-2 text-xs text-text placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-gradient text-[#0A0A0A] transition-transform hover:scale-105 active:scale-95"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => (open ? closeAssistant() : openAssistant())}
        aria-expanded={open}
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent-gradient px-4 text-xs font-semibold text-[#0A0A0A] shadow-[0_8px_30px_rgba(78,133,191,0.35)] transition-transform hover:scale-[1.04] active:scale-[0.97]"
      >
        <Sparkles className="h-4 w-4 shrink-0" />
        <span>{open ? 'Close Assistant' : 'Ask Assistant'}</span>
      </button>
    </div>
  );
}
