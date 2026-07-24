import { useEffect, useRef, useState } from 'react';
import { askChat } from '../lib/chatClient';

interface Props {
  locale: 'es' | 'en';
  /** Resumen plano generado en build desde portfolio.ts */
  whoami: string[];
  experience: string[];
  projects: string[];
  contactEmail: string;
  /** Endpoint del chatbot LLM (portfolio-backend-v1 → /Utilitie/Chat/ask). Vacío = offline. */
  chatApi?: string;
  /** Credencial Basic (usr:pwd) pública del endpoint, igual que el form de contacto. */
  chatAuth?: string;
}

interface LlmMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface Line {
  kind: 'cmd' | 'out' | 'err';
  text: string;
}

const T = {
  es: {
    hint: 'escribe `help` y presiona Enter',
    help: [
      'comandos disponibles:',
      '  ask <pregunta>  pregúntale a IsmaBot (IA) sobre mí',
      '  whoami          quién soy',
      '  experience      experiencia laboral',
      '  projects        proyectos destacados',
      '  contact         cómo contactarme',
      '  cv              descargar CV',
      '  lang en         switch to English',
      '  clear           limpiar terminal',
    ],
    askUsage: 'uso: ask <pregunta> — ej. `ask ¿qué experiencia tiene con LLMs?`',
    askOffline: 'IsmaBot está desconectado en este entorno. Escríbeme: ismaelhurtadov@gmail.com',
    askThinking: 'IsmaBot está pensando…',
    askError: 'IsmaBot no pudo responder. Inténtalo de nuevo.',
    notFound: (c: string) => `zsh: command not found: ${c} — prueba \`help\``,
    contact: (mail: string) => [`email  → ${mail}`, 'github → github.com/IsmaellHV', 'linkedin → linkedin.com/in/ihurtadov'],
    sudo: 'ismael no está en el archivo sudoers. Este incidente será reportado.',
    rm: 'bonito intento. permiso denegado ✋',
    cv: 'abriendo CV…',
  },
  en: {
    hint: 'type `help` and press Enter',
    help: [
      'available commands:',
      '  ask <question>  ask IsmaBot (AI) about me',
      '  whoami          who I am',
      '  experience      work experience',
      '  projects        featured projects',
      '  contact         how to reach me',
      '  cv              download resume',
      '  lang es         cambiar a español',
      '  clear           clear terminal',
    ],
    askUsage: 'usage: ask <question> — e.g. `ask what is his LLM experience?`',
    askOffline: 'IsmaBot is offline in this environment. Email me: ismaelhurtadov@gmail.com',
    askThinking: 'IsmaBot is thinking…',
    askError: 'IsmaBot could not reply. Please try again.',
    notFound: (c: string) => `zsh: command not found: ${c} — try \`help\``,
    contact: (mail: string) => [`email  → ${mail}`, 'github → github.com/IsmaellHV', 'linkedin → linkedin.com/in/ihurtadov'],
    sudo: 'ismael is not in the sudoers file. This incident will be reported.',
    rm: 'nice try. permission denied ✋',
    cv: 'opening resume…',
  },
} as const;

export default function TerminalPrompt({ locale, whoami, experience, projects, contactEmail, chatApi, chatAuth }: Props) {
  const t = T[locale];
  const [lines, setLines] = useState<Line[]>([{ kind: 'out', text: t.hint }]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const [busy, setBusy] = useState(false);
  const llmHistory = useRef<LlmMessage[]>([]);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const askLlm = async (question: string) => {
    if (!chatApi) {
      setLines((p) => [...p, { kind: 'out', text: t.askOffline }]);
      return;
    }
    setBusy(true);
    setLines((p) => [...p, { kind: 'out', text: t.askThinking }]);
    try {
      const messages = [...llmHistory.current.slice(-8), { role: 'user' as const, content: question }];
      const reply = await askChat(chatApi, chatAuth, messages, locale);
      llmHistory.current = [...messages, { role: 'assistant', content: reply }];
      setLines((p) => [
        ...p.filter((l) => l.text !== t.askThinking),
        ...reply.split('\n').map((text) => ({ kind: 'out' as const, text: text || ' ' })),
      ]);
    } catch (err) {
      const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
      setLines((p) => [...p.filter((l) => l.text !== t.askThinking), { kind: 'err', text: t.askError + detail }]);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const push = (extra: Line[]) => setLines((p) => [...p, { kind: 'cmd', text: cmd }, ...extra]);
    const out = (arr: string[]): Line[] => arr.map((text) => ({ kind: 'out', text }));

    const [head, ...rest] = cmd.toLowerCase().split(/\s+/);
    switch (head) {
      case 'help':
        push(out([...t.help]));
        break;
      case 'ask': {
        const question = cmd.replace(/^ask\s*/i, '').trim();
        if (!question) {
          push(out([t.askUsage]));
          break;
        }
        push([]);
        void askLlm(question);
        break;
      }
      case 'whoami':
        push(out(whoami));
        break;
      case 'experience':
        push(out(experience));
        break;
      case 'projects':
        push(out(projects));
        break;
      case 'contact':
        push(out(t.contact(contactEmail)));
        break;
      case 'cv':
        push(out([t.cv]));
        window.open('https://ismaelhv.com', '_blank', 'noopener');
        break;
      case 'lang': {
        const target = rest[0];
        if (target === 'en' && locale === 'es') window.location.href = '/en/';
        else if (target === 'es' && locale === 'en') window.location.href = '/';
        else push(out([locale === 'es' ? 'uso: lang en | lang es' : 'usage: lang en | lang es']));
        break;
      }
      case 'clear':
        setLines([]);
        llmHistory.current = [];
        break;
      case 'sudo':
        push([{ kind: 'err', text: t.sudo }]);
        break;
      case 'rm':
        push([{ kind: 'err', text: t.rm }]);
        break;
      case 'ollama':
        push(out(['pulling manifest… ✓', 'ismael-v3:latest ready — 0 hallucinations detected']));
        break;
      case 'exit':
        push(out(['logout', '[proceso completado] — pero sigues aquí :)']));
        break;
      default:
        push([{ kind: 'err', text: t.notFound(head ?? '') }]);
    }
    setHistory((p) => [cmd, ...p]);
    setHIdx(-1);
    setValue('');
  };

  return (
    <div
      className="cursor-text"
      onClick={() => inputRef.current?.focus()}
      role="group"
      aria-label="interactive terminal"
    >
      <div ref={boxRef} className="max-h-64 space-y-1 overflow-y-auto pr-1">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {l.kind === 'cmd' ? (
              <span>
                <span className="text-term-green">λ</span> <span className="text-term-bright">{l.text}</span>
              </span>
            ) : (
              <span className={l.kind === 'err' ? 'text-term-red' : 'text-term-dim'}>{l.text}</span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="glow text-term-green">λ</span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !busy) run(value);
            else if (e.key === 'ArrowUp') {
              e.preventDefault();
              const n = Math.min(hIdx + 1, history.length - 1);
              if (history[n] !== undefined) {
                setHIdx(n);
                setValue(history[n]);
              }
            } else if (e.key === 'ArrowDown') {
              e.preventDefault();
              const n = hIdx - 1;
              if (n < 0) {
                setHIdx(-1);
                setValue('');
              } else if (history[n] !== undefined) {
                setHIdx(n);
                setValue(history[n]);
              }
            }
          }}
          spellCheck={false}
          autoComplete="off"
          aria-label={locale === 'es' ? 'línea de comandos' : 'command line'}
          className="w-full border-0 bg-transparent font-mono text-sm text-term-bright caret-term-green outline-none placeholder:text-term-dim/60"
          placeholder={locale === 'es' ? 'help' : 'help'}
        />
      </div>
    </div>
  );
}
