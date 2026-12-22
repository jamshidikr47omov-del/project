# Project memory

## Product intent & audience

- **FERPI GIDRO PROJ** — trilingual (uz/ru/en) corporate website for a Fergana State Technical University spin-off hydropower engineering company. Reference repo: `https://github.com/jamshidikr47omov-del/ferpi-gidro-proj` (Next.js 15).
- 5 pages: Home, About, Activities (6 engineering categories from charter), Documents, Contact. No invented phone numbers, director names, or client logos; scanned charter (personal data) not published — preserve this.
- User is Uzbek-speaking; full uz/ru/en translations required.

## Brand personality & voice

- Official, institutional, professional hydropower engineering identity; formal trilingual copy.

## Visual design & UX direction

- Palette: deep navy + electric blue with subtle light effects; premium typography.
- Signature **full-screen water-wave page transition** on all navigation: navy-to-blue wave body with curved crest and electric-blue highlight line sweeps up from bottom, covers page (glowing "FERPI GIDRO PROJ" mark center), exits top; ~1s; next page loads underneath; safety release prevents trapping the view.
- Activities page: staggered three-part heading reveal (label/title/description); 6 cards enter with staggered rise on scroll; hover = card lift, electric-blue border glow, light beam across top edge, spring-animated icons; soft fade for legal notice.
- Accessibility/responsiveness: `prefers-reduced-motion` skips the wave (instant nav) and tones down animations; must be mobile-responsive.
- Avoid excessive/distracting effects; content, translations, images, and routing must never be broken by visual work.

## Decisions, constraints & rationale

- Workspace app is Vite + React (original repo is Next.js; Bolt can't preview Next). Page/translation/data architecture kept: centralized company data file, one translation file, header language picker, language persisted via localStorage.
- Navigation uses wave-transition wrappers instead of plain links in header, footer, and home page CTA links; footer activity-anchor links handled.
- Tech/stack constraints live in `.bolt/prompt` (JSX/Tailwind/lucide, `@/` alias) — not restated here.
- All changes are preview-only; **do not publish** until the user says so. Production build + type check verified passing after each visual upgrade.

## Open questions & assumptions

- Original repo was inspection-only; the Vite workspace rebuild is now the active implementation — confirm the user no longer needs the Next.js path.
- Real contact/legal data sources still need confirmation from the user (content policy forbids inventing any).
- Auth/persistence: none identified in the original site; language choice via localStorage is the only persistence so far.