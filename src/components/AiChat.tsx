import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowUp,
  Briefcase,
  ChevronRight,
  Code2,
  Compass,
  Loader2,
  Mail,
  MessageSquare,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { demoResponse, sendMessage, type ChatMessage } from '@/services/geminiService';
import { useSeasonalTheme } from '@/seasonal/useSeasonalTheme';
import { SeasonalChatHeaderAccent, SeasonalEmblemIcon } from '@/seasonal/motifs';

interface Suggestion {
  text: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const SUGGESTIONS_EN: Suggestion[] = [
  { text: 'Tell me about your projects', icon: Compass },
  { text: "What are Duong's AI skills?", icon: Sparkles },
  { text: 'Show me backend tech stack', icon: Code2 },
  { text: "Duong's work experience", icon: Briefcase },
  { text: 'How to contact Duong?', icon: Mail },
];

const SUGGESTIONS_VI: Suggestion[] = [
  { text: 'Các dự án nổi bật của Dương', icon: Compass },
  { text: 'Kỹ năng AI của Dương là gì?', icon: Sparkles },
  { text: 'Dương thành thạo backend stack nào?', icon: Code2 },
  { text: 'Kinh nghiệm làm việc của Dương', icon: Briefcase },
  { text: 'Làm sao để liên hệ với Dương?', icon: Mail },
];

const TypingIndicator = React.memo(() => (
  <div className="flex items-start gap-2.5">
    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
      <Sparkles className="h-3.5 w-3.5" />
    </div>
    <div className="rounded-[18px] rounded-tl-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 shadow-[0_1px_3px_rgba(20,20,22,0.04)]">
      <div className="flex items-center gap-1.5">
        <span
          className="ai-dot h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          style={{ animationDelay: '0ms' }}
        />
        <span
          className="ai-dot h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          style={{ animationDelay: '160ms' }}
        />
        <span
          className="ai-dot h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          style={{ animationDelay: '320ms' }}
        />
      </div>
    </div>
  </div>
));
TypingIndicator.displayName = 'TypingIndicator';

function parseMarkdown(text: string): React.ReactNode[] {
  if (!text) return [];
  const lines = text.split('\n');

  return lines.flatMap((line, lineIdx) => {
    const elements: React.ReactNode[] = [];
    let isBullet = false;
    let cleanLine = line;

    if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
      isBullet = true;
      cleanLine = line.trim().substring(2);
    } else {
      const numMatch = line.trim().match(/^(\d+\.\s)(.*)/);
      if (numMatch) {
        isBullet = true;
        cleanLine = numMatch[1] + numMatch[2];
      }
    }

    const parts = cleanLine.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    const parsedParts = parts.map((part, partIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={`${lineIdx}-${partIdx}`} className="font-bold text-[var(--ink-primary)]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return (
          <em key={`${lineIdx}-${partIdx}`} className="italic">
            {part.slice(1, -1)}
          </em>
        );
      }

      const words = part.split(/(\s+)/);
      return words.map((word, wordIdx) => {
        if (word.startsWith('http://') || word.startsWith('https://')) {
          return (
            <a
              key={`${lineIdx}-${partIdx}-${wordIdx}`}
              href={word.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-[var(--accent)] underline underline-offset-2 hover:opacity-80"
            >
              {word.trim()}
            </a>
          );
        }
        return word;
      });
    });

    if (isBullet) {
      elements.push(
        <div
          key={`bullet-${lineIdx}`}
          className="my-1 flex w-full items-start gap-2 overflow-hidden pl-0.5 text-left break-words"
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
          <div className="flex-1 whitespace-pre-wrap break-words text-[13.5px] leading-[1.6] text-[var(--ink-primary)]">
            {parsedParts}
          </div>
        </div>,
      );
    } else if (line.trim() === '') {
      elements.push(<div key={`empty-${lineIdx}`} className="h-2" />);
    } else {
      elements.push(
        <div
          key={`line-${lineIdx}`}
          className="min-h-[20px] w-full whitespace-pre-wrap break-words text-left text-[13.5px] leading-[1.6] text-[var(--ink-primary)]"
        >
          {parsedParts}
        </div>,
      );
    }

    return elements;
  });
}

const MessageBubble = React.memo(
  ({ msg, reducedMotion }: { msg: ChatMessage; reducedMotion: boolean }) => {
    const isUser = msg.role === 'user';

    return (
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        className={`flex w-full items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
      >
        {!isUser && (
          <div
            aria-hidden="true"
            className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent)] shadow-[0_1px_2px_rgba(20,20,22,0.04)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </div>
        )}

        <div
          className={`max-w-[84%] overflow-hidden break-words px-4 py-3 text-[13.5px] leading-relaxed ${
            isUser
              ? 'rounded-[18px] rounded-br-[6px] bg-[var(--accent)] font-medium text-[var(--accent-on)] shadow-xs'
              : 'rounded-[18px] rounded-tl-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[0_1px_3px_rgba(20,20,22,0.04)]'
          }`}
        >
          {isUser ? msg.text : parseMarkdown(msg.text)}
        </div>
      </motion.div>
    );
  },
);
MessageBubble.displayName = 'MessageBubble';

function getWelcomeIntro(lang: 'en' | 'vi', hasApiKey: boolean): string {
  return lang === 'vi'
    ? hasApiKey
      ? 'Tôi là trợ lý AI của Dương, hoạt động bằng Gemini. Hỏi tôi bất kỳ điều gì về dự án, công nghệ hoặc kinh nghiệm làm việc.'
      : 'Trợ lý AI của Dương đang chạy chế độ Demo nhanh. Bạn có thể chọn câu hỏi gợi ý bên dưới hoặc nhắn trực tiếp.'
    : hasApiKey
      ? "I'm Duong's Gemini-powered AI assistant. Ask me anything about his architecture, projects, or work experience."
      : "Duong's AI assistant is running in fast Demo mode. Pick a prompt below or ask anything about his portfolio.";
}

export default function AiChat() {
  const { t, i18n } = useTranslation();
  const { activeEvent } = useSeasonalTheme();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const currentLang: 'en' | 'vi' = (i18n.resolvedLanguage || i18n.language || 'en').startsWith('vi')
    ? 'vi'
    : 'en';
  const seasonalWish = activeEvent ? t(`seasonal.events.${activeEvent.id}.chatWish`) : undefined;

  const [isOpen, setIsOpen] = useState(false);
  const [hasApiKey] = useState<boolean>(Boolean(import.meta.env.VITE_GEMINI_API_KEY));
  const [historyByLang, setHistoryByLang] = useState<Record<'en' | 'vi', ChatMessage[]>>({
    en: [],
    vi: [],
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<React.ReactNode | null>(null);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  const suggestions = currentLang === 'vi' ? SUGGESTIONS_VI : SUGGESTIONS_EN;
  const activeMessages = historyByLang[currentLang];
  const hasStartedChat = activeMessages.length > 0;

  const welcomeIntro = useMemo(
    () => getWelcomeIntro(currentLang, hasApiKey),
    [currentLang, hasApiKey],
  );

  useEffect(() => {
    if (isOpen && hasStartedChat && messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [activeMessages, isLoading, isOpen, hasStartedChat, prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const timer = setTimeout(() => inputRef.current?.focus(), 140);
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeChat();
      }
    };
    window.addEventListener('keydown', onEscape);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onEscape);
    };
  }, [isOpen, closeChat]);

  const handleReset = useCallback(() => {
    setHistoryByLang((prev) => ({ ...prev, [currentLang]: [] }));
    setError(null);
    setInput('');
    inputRef.current?.focus();
  }, [currentLang]);

  const handleSend = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      setInput('');
      setError(null);

      const priorMessages = historyByLang[currentLang];
      const userMsg: ChatMessage = { role: 'user', text: trimmed };

      setHistoryByLang((prev) => ({
        ...prev,
        [currentLang]: [...prev[currentLang], userMsg],
      }));
      setIsLoading(true);

      try {
        const reply = await sendMessage(priorMessages, trimmed, currentLang);
        setHistoryByLang((prev) => ({
          ...prev,
          [currentLang]: [...prev[currentLang], { role: 'model', text: reply }],
        }));
      } catch (err) {
        const rawMsg = err instanceof Error ? err.message : 'Something went wrong.';
        const isQuotaExceeded = /quota|rate-limit|limit|exhausted|429/i.test(rawMsg);

        if (isQuotaExceeded) {
          setError(
            <span className="flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-500" strokeWidth={2} />
              <span>{t('aiChat.quotaError')}</span>
            </span>,
          );
          const demoReply = demoResponse(trimmed, currentLang);
          setHistoryByLang((prev) => ({
            ...prev,
            [currentLang]: [...prev[currentLang], { role: 'model', text: demoReply }],
          }));
        } else {
          setError(
            <span className="flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-500" strokeWidth={2} />
              <span>{t('aiChat.connError', { error: rawMsg })}</span>
            </span>,
          );
        }
      } finally {
        setIsLoading(false);
      }
    },
    [historyByLang, isLoading, currentLang, t],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend(input);
    }
  };

  const widget = (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={t('aiChat.title')}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="fixed right-4 z-[90] flex w-[calc(100vw-2rem)] max-w-[404px] flex-col overflow-hidden rounded-[24px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_24px_64px_-16px_rgba(20,20,22,0.22),0_4px_16px_-4px_rgba(20,20,22,0.08)] dark:shadow-[0_28px_72px_-16px_rgba(0,0,0,0.78)] sm:right-6"
            style={{
              bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
              height: 'min(610px, 82dvh)',
            }}
          >
            {/* Header */}
            <div
              className="relative flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4"
              style={activeEvent ? { background: 'var(--season-banner-bg)' } : undefined}
            >
              {activeEvent && <SeasonalChatHeaderAccent eventId={activeEvent.id} />}

              <div className="relative z-10 flex min-w-0 items-center gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--accent-on)] shadow-xs">
                  <Sparkles className="h-4.5 w-4.5" strokeWidth={1.9} />
                  {activeEvent ? (
                    <span className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs">
                      <SeasonalEmblemIcon eventId={activeEvent.id} className="h-3 w-3" />
                    </span>
                  ) : (
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-surface)]" />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-bold tracking-tight text-[var(--ink-primary)]">
                      {t('aiChat.title')}
                    </p>
                    {activeEvent && (
                      <span className="shrink-0 rounded-full border border-[var(--season-banner-border)] bg-[var(--bg-surface)]/85 px-2 py-0.5 font-mono-tech text-[9.5px] font-semibold text-[var(--season-banner-text)]">
                        {t('seasonal.chatSeasonTag', {
                          event: t(`seasonal.events.${activeEvent.id}.shortLabel`),
                        })}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    <p className="font-mono-tech text-[10.5px] font-medium text-[var(--ink-secondary)]">
                      {hasApiKey ? t('aiChat.statusOnline') : t('aiChat.statusOffline')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-1">
                {hasStartedChat && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label={t('aiChat.resetChat')}
                    title={t('aiChat.resetChat')}
                    className="flex h-11 w-11 sm:h-8 sm:w-8 items-center justify-center rounded-full text-[var(--ink-secondary)] transition hover:bg-[var(--bg-surface)]/80 hover:text-[var(--ink-primary)] active:scale-95"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeChat}
                  aria-label="Close chat"
                  className="flex h-11 w-11 sm:h-8 sm:w-8 items-center justify-center rounded-full text-[var(--ink-secondary)] transition hover:bg-[var(--bg-surface)]/80 hover:text-[var(--ink-primary)] active:scale-95"
                >
                  <X className="h-4.5 w-4.5" strokeWidth={1.9} />
                </button>
              </div>
            </div>

            {/* Body: Editorial Welcome View OR Active Message Thread */}
            <div
              ref={messagesContainerRef}
              className="flex-1 overflow-x-hidden overflow-y-auto bg-[var(--bg-canvas)]/75 px-4 py-5"
            >
              {!hasStartedChat ? (
                <div className="flex h-full flex-col justify-between gap-5">
                  {/* Refined Welcome Intro */}
                  <div className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4.5 shadow-[0_1px_3px_rgba(20,20,22,0.03)]">
                    {seasonalWish && activeEvent && (
                      <div
                        className="mb-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                        style={{
                          background: 'var(--season-banner-bg)',
                          borderColor: 'var(--season-banner-border)',
                          color: 'var(--season-banner-text)',
                        }}
                      >
                        <SeasonalEmblemIcon eventId={activeEvent.id} className="h-3.5 w-3.5" />
                        <span>{seasonalWish}</span>
                      </div>
                    )}
                    <h3 className="text-[15px] font-bold tracking-tight text-[var(--ink-primary)]">
                      {t('aiChat.welcomeHeading')}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {welcomeIntro}
                    </p>
                  </div>

                  {/* Clean Full-Width Prompt Cards (no awkward horizontal clipping) */}
                  <div className="space-y-2">
                    <p className="px-1 font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      {t('aiChat.suggestedTitle')}
                    </p>
                    <div className="space-y-1.5">
                      {suggestions.map((chip, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => void handleSend(chip.text)}
                          className="group flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-left transition hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]/50 active:scale-[0.99]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-[var(--accent)] transition group-hover:bg-[var(--bg-surface)]">
                              <chip.icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                            </span>
                            <span className="truncate text-[13px] font-medium text-[var(--ink-primary)]">
                              {chip.text}
                            </span>
                          </div>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col space-y-3.5">
                  {activeMessages.map((msg, i) => (
                    <MessageBubble key={i} msg={msg} reducedMotion={prefersReducedMotion} />
                  ))}
                  {isLoading && <TypingIndicator />}
                </div>
              )}
            </div>

            {/* Composer Dock */}
            <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 pb-3.5 pt-3">
              {error && (
                <div className="mb-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-[11.5px] font-medium text-[var(--ink-secondary)]">
                  {error}
                </div>
              )}

              <div className="flex items-end gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1.5 transition-all focus-within:border-[var(--accent)] focus-within:bg-[var(--bg-surface)] focus-within:ring-2 focus-within:ring-[var(--accent-soft)]">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t('aiChat.placeholder')}
                  rows={1}
                  disabled={isLoading}
                  className="max-h-24 flex-1 resize-none bg-transparent px-2.5 py-2 text-[13.5px] font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus-visible:outline-none disabled:opacity-50"
                  style={{ fieldSizing: 'content' } as React.CSSProperties}
                />
                <button
                  type="button"
                  onClick={() => void handleSend(input)}
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="flex h-11 w-11 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-on)] shadow-xs transition hover:bg-[var(--accent-hover)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                  ) : (
                    <ArrowUp className="h-4.5 w-4.5" strokeWidth={2.2} />
                  )}
                </button>
              </div>

              <p className="mt-2 text-center font-mono-tech text-[10px] text-[var(--ink-muted)]">
                {t('aiChat.hint')}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sleek Floating Pill Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        tabIndex={isOpen ? -1 : 0}
        aria-hidden={isOpen}
        aria-label="Open AI chat assistant"
        style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
        className={`group fixed right-4 z-[90] inline-flex h-13 items-center gap-2.5 rounded-full bg-[var(--accent)] pl-4 pr-4.5 text-sm font-semibold text-[var(--accent-on)] shadow-[0_14px_32px_-8px_rgba(20,20,22,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-95 sm:right-6 ${
          activeEvent
            ? 'ring-2 ring-[var(--season-secondary)]/45 ring-offset-2 ring-offset-[var(--bg-canvas)]'
            : ''
        } ${isOpen ? 'pointer-events-none scale-90 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <span className="relative flex items-center justify-center">
          <MessageSquare className="h-4.5 w-4.5" strokeWidth={2} />
        </span>
        <span className="hidden sm:inline tracking-tight">{t('aiChat.title')}</span>

        {activeEvent && (
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1.5 flex h-5.5 w-5.5 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent)] shadow-sm"
          >
            <SeasonalEmblemIcon eventId={activeEvent.id} className="h-3.5 w-3.5" />
          </span>
        )}
      </button>
    </>
  );

  return typeof document !== 'undefined' ? createPortal(widget, document.body) : null;
}
