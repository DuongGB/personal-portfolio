import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  Bot,
  Brain,
  Briefcase,
  ChevronDown,
  Code2,
  Compass,
  CornerDownLeft,
  HelpCircle,
  Loader2,
  Mail,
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
  { text: "What are Duong's AI skills?", icon: Brain },
  { text: 'Show me backend tech stack', icon: Code2 },
  { text: "Duong's work experience", icon: Briefcase },
  { text: 'How to contact Duong?', icon: Mail },
];

const SUGGESTIONS_VI: Suggestion[] = [
  { text: 'Các dự án nổi bật của Dương', icon: Compass },
  { text: 'Kỹ năng AI của Dương là gì?', icon: Brain },
  { text: 'Dương thành thạo backend stack nào?', icon: Code2 },
  { text: 'Kinh nghiệm làm việc của Dương', icon: Briefcase },
  { text: 'Làm sao để liên hệ với Dương?', icon: Mail },
];

const TypingIndicator = React.memo(() => (
  <div className="flex items-end gap-2">
    <div className="rounded-2xl rounded-bl-sm border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3">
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
          className="my-1 flex w-full items-start gap-2 overflow-hidden pl-1 text-left break-words"
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
          <div className="flex-1 whitespace-pre-wrap break-words text-[13px] leading-[1.6] text-[var(--ink-primary)]">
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
          className="min-h-[20px] w-full whitespace-pre-wrap break-words text-left text-[13px] leading-[1.6] text-[var(--ink-primary)]"
        >
          {parsedParts}
        </div>,
      );
    }

    return elements;
  });
}

const MessageBubble = React.memo(({ msg }: { msg: ChatMessage }) => {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] overflow-hidden break-words rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
          isUser
            ? 'rounded-tr-sm bg-[var(--accent)] font-medium text-[var(--accent-on)]'
            : 'rounded-tl-sm border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)]'
        }`}
      >
        {isUser ? msg.text : parseMarkdown(msg.text)}
      </div>
    </div>
  );
});
MessageBubble.displayName = 'MessageBubble';

function getWelcomeMessage(
  lang: 'en' | 'vi',
  hasApiKey: boolean,
  seasonalWish?: string,
): ChatMessage {
  const prefix = seasonalWish ? `${seasonalWish} ` : '';
  const text =
    lang === 'vi'
      ? hasApiKey
        ? `${prefix}Tôi là trợ lý AI của Dương, hoạt động bằng Gemini. Bạn có thể hỏi tôi về các dự án, kỹ năng hoặc kinh nghiệm làm việc của cậu ấy.`
        : `${prefix}Tôi là trợ lý AI của Dương ở chế độ demo. Hãy cấu hình VITE_GEMINI_API_KEY để kích hoạt AI trực tuyến. Hiện tại tôi có thể trả lời các thông tin cơ bản về dự án, kỹ năng và kinh nghiệm của Dương.`
      : hasApiKey
        ? `${prefix}I am Duong's AI assistant, powered by Gemini. Ask me anything about his projects, skills, or experience.`
        : `${prefix}I am Duong's AI assistant running in demo mode. Set VITE_GEMINI_API_KEY for full online AI responses. I can still tell you about Duong's projects, skills, and experience.`;
  return { role: 'model', text };
}

export default function AiChat() {
  const { t, i18n } = useTranslation();
  const { activeEvent } = useSeasonalTheme();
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

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  const suggestions = currentLang === 'vi' ? SUGGESTIONS_VI : SUGGESTIONS_EN;

  const displayedHistory = useMemo(() => {
    const langHistory = historyByLang[currentLang];
    if (langHistory.length > 0) return langHistory;
    return [getWelcomeMessage(currentLang, hasApiKey, seasonalWish)];
  }, [historyByLang, currentLang, hasApiKey, seasonalWish]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [displayedHistory, isLoading, isOpen]);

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

  const handleSend = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      setInput('');
      setError(null);

      const baseHistory =
        historyByLang[currentLang].length > 0
          ? historyByLang[currentLang]
          : [getWelcomeMessage(currentLang, hasApiKey, seasonalWish)];
      const userMsg: ChatMessage = { role: 'user', text: trimmed };

      setHistoryByLang((prev) => ({
        ...prev,
        [currentLang]: [...baseHistory, userMsg],
      }));
      setIsLoading(true);

      try {
        const reply = await sendMessage(baseHistory, trimmed, currentLang);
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
    [historyByLang, isLoading, currentLang, hasApiKey, seasonalWish, t],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend(input);
    }
  };

  const widget = (
    <>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t('aiChat.title')}
          className="ai-chat-panel surface-glass fixed right-4 z-[90] flex w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-[20px] shadow-2xl sm:right-6"
          style={{
            bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
            height: 'min(580px, 80dvh)',
          }}
        >
          {/* Header (festive seasonal wash + subtle cultural watermark when holiday is active) */}
          <div
            className="relative flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-5 py-3.5"
            style={activeEvent ? { background: 'var(--season-banner-bg)' } : undefined}
          >
            {activeEvent && <SeasonalChatHeaderAccent eventId={activeEvent.id} />}
            <div className="relative z-10 flex items-center gap-2.5">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-on)] shadow-xs">
                <Brain className="h-4.5 w-4.5" strokeWidth={1.8} />
                {activeEvent ? (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent)] shadow-xs">
                    <SeasonalEmblemIcon eventId={activeEvent.id} className="h-2.5 w-2.5" />
                  </span>
                ) : (
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-surface)]" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-[13.5px] font-bold text-[var(--ink-primary)]">
                    {t('aiChat.title')}
                  </p>
                  {activeEvent && (
                    <span className="rounded-full border border-[var(--season-banner-border)] bg-[var(--bg-surface)]/80 px-2 py-0.5 font-mono-tech text-[9.5px] font-semibold text-[var(--season-banner-text)]">
                      {t('seasonal.chatSeasonTag', {
                        event: t(`seasonal.events.${activeEvent.id}.shortLabel`),
                      })}
                    </span>
                  )}
                </div>
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {hasApiKey ? t('aiChat.statusOnline') : t('aiChat.statusOffline')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              className="relative z-10 flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-full text-[var(--ink-secondary)] transition hover:bg-[var(--bg-surface)]/70 hover:text-[var(--ink-primary)] active:scale-95"
            >
              <ChevronDown className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex flex-1 flex-col space-y-3.5 overflow-x-hidden overflow-y-auto bg-[var(--bg-surface)]/75 px-4 py-4">
            {displayedHistory.map((msg, i) => (
              <MessageBubble key={i} msg={msg} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {!isLoading && (
            <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-4 py-2.5">
              <div className="mb-2 flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                <HelpCircle className="h-3 w-3" strokeWidth={1.8} />
                <span>{t('aiChat.suggestedTitle')}</span>
              </div>
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
                {suggestions.map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => void handleSend(chip.text)}
                    className="flex min-h-[44px] sm:min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <chip.icon className="h-3.5 w-3.5 opacity-70" strokeWidth={1.8} />
                    <span>{chip.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
            {error && (
              <div className="mb-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-2.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                {error}
              </div>
            )}
            <div className="flex items-end gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1.5 focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent-soft)]">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t('aiChat.placeholder')}
                rows={1}
                disabled={isLoading}
                className="max-h-24 flex-1 resize-none bg-transparent px-2 py-1.5 text-[13px] font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none disabled:opacity-50"
                style={{ fieldSizing: 'content' } as React.CSSProperties}
              />
              <button
                type="button"
                onClick={() => void handleSend(input)}
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="flex h-11 w-11 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-on)] transition hover:bg-[var(--accent-hover)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
                ) : (
                  <CornerDownLeft className="h-4 w-4" strokeWidth={1.8} />
                )}
              </button>
            </div>
            <p className="mt-1.5 text-center text-[10px] text-[var(--ink-muted)]">
              {t('aiChat.hint')}
            </p>
          </div>
        </div>
      )}

      {/* Floating Trigger Button (wears seasonal crest badge + subtle accent halo during holidays) */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        tabIndex={isOpen ? -1 : 0}
        aria-hidden={isOpen}
        aria-label="Open AI chat assistant"
        style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
        className={`fixed right-4 z-[90] flex h-13 w-13 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--accent-on)] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] active:scale-95 sm:right-6 ${
          activeEvent
            ? 'ring-2 ring-[var(--season-secondary)]/45 ring-offset-2 ring-offset-[var(--bg-canvas)]'
            : ''
        } ${
          isOpen ? 'pointer-events-none scale-0 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <Bot className="h-5.5 w-5.5" strokeWidth={1.8} />
        {activeEvent && (
          <span
            aria-hidden="true"
            className="absolute -right-1.5 -top-1.5 flex h-5.5 w-5.5 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent)] shadow-sm"
          >
            <SeasonalEmblemIcon eventId={activeEvent.id} className="h-3.5 w-3.5" />
          </span>
        )}
      </button>
    </>
  );

  return typeof document !== 'undefined' ? createPortal(widget, document.body) : null;
}
