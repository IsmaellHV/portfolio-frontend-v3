---
target: portfolio v3 (terminal) homepage
total_score: 30
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 2
timestamp: 2026-07-24T07-49-47Z
slug: src-components-terminalpage-astro
---
Method: dual-agent (A: acd656d4d4f6c4a7b · B: a699d78514cf5dd0a) · Mode: Experience (portfolio) · Target: http://localhost:4321 (src/components/TerminalPage.astro)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Chat "pensando…" + command-echo good; no active-section/scrollspy; chat error can't tell "backend down" from "bad question" |
| 2 | Match System / Real World | 3 | Shell metaphor faithful for devs; `drwxr-xr-x`, `cat about.md`, `./contacto.sh` opaque to non-technical recruiters |
| 3 | User Control and Freedom | 3 | Chat has ✕ + Esc; terminal has `clear`, history, `lang`. No "back to top" |
| 4 | Consistency and Standards | 4 | Very consistent; minor — three link idioms (`[bracket]`, `./path`, `$ open`) |
| 5 | Error Prevention | 2 | Unknown commands handled; flagship LLM path has no graceful degradation when backend unreachable |
| 6 | Recognition Rather Than Recall | 3 | Chat suggestion chips = recognition; terminal-as-contact demands recall of `help`/`contact`/`cv` |
| 7 | Flexibility and Efficiency | 3 | Rich for power users (history, `lang`, easter eggs); no Tab-completion, ArrowUp history undiscoverable |
| 8 | Aesthetic and Minimalist Design | 4 | Cohesive palette, good whitespace; near-universal `glow` slightly flattens hierarchy |
| 9 | Error Recovery | 2 | "No pude responder, inténtalo de nuevo." is a dead-end — no cause, no email fallback |
| 10 | Help and Documentation | 3 | On-load hint + `help` + chat chips decent; nothing signals #contact is interactive until you read the small hint |
| **Total** | | **30/40** | **Good (28–35)** |

## Design Specificity Verdict

**Bespoke content wearing a genre costume.** The chrome — green-on-black monospace, neofetch card, fake `$` prompts, CRT scanlines, a chat bot — is a well-worn "terminal portfolio" trope; judged on shell aesthetics alone it is category-interchangeable. But the substance is unmistakably this person: six real employers with accurate stack-level detail (SICRED NestJS+Fastify+Prisma Hexagonal/DDD; Exandal SAP HANA + ExcoBot function-calling; MML SIAM/LimaBot/Firma Perú), a hand-built `IHV` ASCII logo, fully mirrored ES/EN authoring, domain-accurate easter eggs (`ollama` → "ismael-v3:latest ready — 0 hallucinations"). Verdict: a strong terminal template that a real senior filled with genuinely bespoke content. The one element that would make it non-interchangeable — two custom real-time 3D ASCII renderers (`AsciiTorus`, `AsciiInitials`) — is dead code, never imported. The signature is written but left in the drawer.

**Deterministic scan:** CLI detector on source markup (`src/components`, `src/pages`) = exit 0, **clean, zero findings**. Rendered-DOM overlay = **75 elements / 80 findings**, but most are the *intended* terminal aesthetic: `single-font` (1), `dark-glow` (26), `ai-color-palette` neon green/cyan (24), `repeating-stripes` CRT scanlines (1), `tight-leading` on ASCII art (1) — all **false positives** for this brief. Borderline: `gpt-thin-border-wide-shadow` (14, the 50px card glow). **Genuinely actionable and agreeing with the design review:** `low-contrast` (12 instances) and `em-dash-overuse` (1, 22 dashes).

**Where A + B agree hardest:** low contrast. The design review independently flagged `.text-term-dim` `#5c705c`; the detector confirmed 12 instances at **3.6–3.7:1** (need 4.5:1) on prompts, stat labels ("Años en tech"), neofetch keys (os/kernel/uptime), dates, tags, footer. This is the single most-confirmed issue.

**Runtime health:** console clean (no errors), all requests 200 OK, EN/ES parity excellent.

## Overall Impression

A confident, high-craft opening (`$ whoami` → glowing name → neofetch `IHV` card) that any senior dev will respect — undercut by two structural problems that both hurt the *same* visitor (the recruiter who won't type shell commands): the flagship AI chat can dead-end, and the primary conversion path (contact/CV) is hidden behind a blank terminal prompt. Biggest opportunity: make the site convert without demanding terminal literacy, without killing the peer-delight.

## What's Working

1. **The neofetch hero is genuinely specific, high-craft.** Custom `IHV` ASCII + `os/kernel/uptime/shell/ai/host` spec list + `$ whoami` framing reads as *this* engineer, not a stock header. Strong first impression for the audience that matters most.
2. **Content depth + true bilingual authoring.** Six real employers with accurate detail, four projects, fully mirrored ES/EN (tagline, stats, chat, terminal all translated). Un-fakeable as one real person's work.
3. **Terminal fidelity that rewards exploration.** `drwxr-xr-x`, `zsh` titlebar, ArrowUp/Down history, well-judged easter eggs (`sudo` → "reported", `ollama`, `exit`). Executed with care, delightful for peers.

## Priority Issues

**[P1] IsmaBot fails to a dead-end with no fallback.** *(harden)*
- **Why it matters:** It's the headline differentiator and the first thing visitors try; failure erodes trust exactly where the portfolio makes its boldest claim (AI/LLM engineer). Confirmed live: "¿Qué experiencia tiene con IA?" returned "No pude responder, inténtalo de nuevo."
- **Fix:** In the `catch`, degrade to the offline message (email + "try typing `contact`"); add fetch timeout + one retry; distinguish network vs app errors. The graceful offline copy only fires when `chatApi` is empty, but `PUBLIC_CHAT_API` is set, so a merely-down backend never reaches it.

**[P1] Primary conversion path buried behind terminal literacy.** *(clarify / onboard)*
- **Why it matters:** `#contact` renders *only* a blank `λ` prompt — no visible Email/Hire-me button, no form, no CV in-section. Résumé is reachable only by typing `cv` (which opens ismaelhv.com, not a downloadable resume). Recruiters are a core audience; many won't type shell commands. Site optimizes peer-delight over its own goal.
- **Fix:** Add a persistent visible CTA cluster in #contact — Email · Download CV · LinkedIn — *alongside* the terminal (keep terminal as the "fun" path, not the only path). Give `cv` a real resume target.

**[P2] `text-term-dim` fails WCAG AA where it carries real info.** *(colorize)* — **A+B confirmed**
- **Why it matters:** `#5c705c` on `#070b07`/`#0b110b` = 3.6–3.7:1 (need 4.5:1) on 12 informative small-text spots (dates, stacks, stat labels, neofetch keys, footer). Body green (11.4:1) and cyan (13.7:1) pass strongly — dim is the sole offender.
- **Fix:** Lift `--color-term-dim` to ≥4.5:1 (≈`#7c917c`) and/or enlarge/weight the smallest dim text.

**[P2] No visible focus states; sub-target tap sizes.** *(harden / adapt)*
- **Why it matters:** Zero `:focus-visible` rules in `global.css`; inputs use `outline-none` → keyboard users can't see focus. Nav + hero social links ~22px tall — below 44px touch / WCAG 2.2's 24px min; mobile nav wraps into a tight cluster inviting mis-taps.
- **Fix:** Add a high-contrast global `:focus-visible` ring (incl. inputs); expand nav/link hit areas to ≥44px via padding.

**[P3] Two high-craft ASCII renderers are dead code.** *(delight / distill)*
- **Why it matters:** `AsciiTorus.tsx` + `AsciiInitials.tsx` are real donut.c-grade 3D renderers (z-buffer, rAF, reduced-motion-aware) — imported nowhere; hero uses a static `<pre>`. The single most on-brand "wow" for a hacker portfolio, and the one thing that'd make it non-interchangeable, is unused. Also literal dead code.
- **Fix:** Mount the live ASCII torus/initials as the hero's signature moment, *or* delete the files.

## Persona Red Flags

**Jordan (first-timer / non-technical recruiter):** Scrolls to "contact," finds `escribe help y presiona Enter` + a blinking `λ` — no button, no form. `cat about.md`, `drwxr-xr-x`, `./contacto.sh` read as noise. High bounce risk *at the exact conversion moment*. Their goal — the résumé — is invisible unless they guess to type `cv`.

**Sam (accessibility):** `text-term-dim` 3.6–3.7:1 fails AA across dates/tags/labels; no visible focus ring anywhere; inputs `outline-none`; pervasive `glow` + CRT scanline reduce legibility. Credit: ASCII/neofetch decorations correctly `aria-hidden`, terminal input has `aria-label`.

**Casey (mobile):** Nav links ~22px, clustered two-per-row → mis-taps; fixed IsmaBot bubble overlaps about-card text (`Full-Stack` occluded); long monospace paragraphs run wide. The bottom-right chat bubble thumb placement is the one clear win.

## Minor Observations

- `PUBLIC_CHAT_AUTH` ships a base64 Basic credential to the browser — a public "password" is a smell; a tokenless/proxied endpoint is cleaner.
- Terminal input placeholder ternary resolves to `'help'` in both locales — no-op branch.
- Universal `glow`/`text-shadow` on headings, links, prompts *and* stats flattens hierarchy — "everything glows" means nothing stands out; reserve glow for hero + hover/active.
- `.crt::after` vignette (`rgba(0,0,0,0.42)`) noticeably darkens top/edges, can mute the first line of content.
- No scrollspy in nav; no skip-to-content link. Home link `ismael@ismaelhv:~$` isn't an obvious "home" affordance to non-devs.
- `em-dash-overuse`: 22 em-dashes in body copy (detector) — minor copy signal.

## Questions to Consider

1. Your two most technically impressive artifacts — a real-time 3D ASCII torus and extruded `IHV` initials, both already written and reduced-motion-safe — are dead code while the hero shows a static block. If the premise is "I'm a hacker," why is the only *live proof* unimported?
2. Both your headline feature (IsmaBot) and your primary goal (get hired) fail the same visitor: the recruiter who won't type `help`. Who is this portfolio actually for — peers who admire the shell, or the person who signs the offer?
3. If IsmaBot's backend blips for ten seconds during a recruiter visit, they see "couldn't reply, try again" and nothing else. Is a fragile AI gimmick that can dead-end worth more than a rock-solid, always-visible email + CV?
