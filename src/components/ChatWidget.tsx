import { useEffect, useRef, useState } from 'react';
import { askChat, type ChatMsg } from '../lib/chatClient';

interface Props {
  locale: 'es' | 'en';
  chatApi?: string;
  chatAuth?: string;
}

const T = {
  es: {
    open: 'Chatea con IsmaBot',
    title: 'ismabot — chat',
    greeting: '¡Hola! Soy IsmaBot 🤖 Pregúntame lo que quieras sobre la experiencia, proyectos o stack de Ismael.',
    placeholder: 'Escribe tu pregunta…',
    send: 'Enviar',
    thinking: 'pensando…',
    offline: 'IsmaBot está desconectado por ahora. Escríbele a ismaelhurtadov@gmail.com',
    error: 'No pude responder, inténtalo de nuevo.',
    suggestions: ['¿Qué experiencia tiene con IA?', '¿Qué proyectos ha construido?', '¿Cómo lo contacto?'],
    close: 'Cerrar chat',
  },
  en: {
    open: 'Chat with IsmaBot',
    title: 'ismabot — chat',
    greeting: "Hi! I'm IsmaBot 🤖 Ask me anything about Ismael's experience, projects or stack.",
    placeholder: 'Type your question…',
    send: 'Send',
    thinking: 'thinking…',
    offline: 'IsmaBot is offline right now. Email ismaelhurtadov@gmail.com',
    error: "I couldn't reply, please try again.",
    suggestions: ['What is his AI experience?', 'What projects has he built?', 'How do I contact him?'],
    close: 'Close chat',
  },
} as const;

export default function ChatWidget({ locale, chatApi, chatAuth }: Props) {
  const t = T[locale];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, busy, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const send = async (raw?: string) => {
    const q = (raw ?? value).trim();
    if (!q || busy) return;
    setValue('');
    const next: ChatMsg[] = [...msgs, { role: 'user', content: q }];
    setMsgs(next);
    if (!chatApi) {
      setMsgs([...next, { role: 'assistant', content: t.offline }]);
      return;
    }
    setBusy(true);
    try {
      const reply = await askChat(chatApi, chatAuth, next.slice(-8), locale);
      setMsgs([...next, { role: 'assistant', content: reply }]);
    } catch {
      setMsgs([...next, { role: 'assistant', content: t.error }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] font-mono print:hidden">
      {/* Panel */}
      {open && (
        <div
          className="term-window mb-3 flex h-[480px] w-[min(92vw,380px)] flex-col overflow-hidden"
          role="dialog"
          aria-label={t.title}
        >
          <div className="term-bar shrink-0">
            <span className="term-dot bg-term-red/80"></span>
            <span className="term-dot bg-term-amber/80"></span>
            <span className="term-dot bg-term-green/80"></span>
            <span className="ml-2 text-[12px] text-term-dim">{t.title}</span>
            <span className="flex-1"></span>
            <button
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="cursor-pointer border-0 bg-transparent px-1 text-term-dim hover:text-term-bright"
            >
              ✕
            </button>
          </div>

          <div ref={bodyRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px]">
            <div className="text-term-text">
              <span className="glow text-term-green">λ ismabot:</span> {t.greeting}
            </div>

            {msgs.length === 0 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {t.suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => void send(s)}
                    className="cursor-pointer rounded border border-term-border bg-transparent px-2.5 py-1.5 text-left text-[12px] text-term-cyan hover:border-term-green hover:text-term-bright"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {msgs.map((m, i) => (
              <div key={i} className="whitespace-pre-wrap break-words text-term-text">
                {m.role === 'user' ? (
                  <span>
                    <span className="text-term-amber">λ tú:</span> <span className="text-term-bright">{m.content}</span>
                  </span>
                ) : (
                  <span>
                    <span className="glow text-term-green">λ ismabot:</span> {m.content}
                  </span>
                )}
              </div>
            ))}

            {busy && (
              <div className="cursor text-term-dim" aria-live="polite">
                {t.thinking}
              </div>
            )}
          </div>

          <form
            className="flex shrink-0 items-center gap-2 border-t border-term-border p-3"
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
          >
            <span className="glow text-term-green">λ</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={t.placeholder}
              spellCheck={false}
              autoComplete="off"
              aria-label={t.placeholder}
              className="w-full border-0 bg-transparent text-[13px] text-term-bright caret-term-green outline-none placeholder:text-term-dim/60"
            />
            <button
              type="submit"
              disabled={busy || !value.trim()}
              className="cursor-pointer rounded border border-term-border bg-transparent px-2.5 py-1 text-[12px] text-term-green hover:border-term-green disabled:cursor-default disabled:opacity-40"
            >
              {t.send}
            </button>
          </form>
        </div>
      )}

      {/* Burbuja */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label={t.open}
          className="glow flex cursor-pointer items-center gap-2 rounded-full border border-term-green/60 bg-term-panel px-4 py-3 text-[13px] font-bold text-term-green shadow-[0_0_18px_rgba(74,222,128,0.25)] hover:border-term-green hover:shadow-[0_0_26px_rgba(74,222,128,0.45)]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-term-green opacity-60"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-term-green"></span>
          </span>
          λ IsmaBot
        </button>
      )}
    </div>
  );
}
