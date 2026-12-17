# Brief for content writers (shared rules)

You write ORIGINAL Indonesian study content for a React + Vite + TypeScript web app that teaches the Indonesian civil-service exam SKD CPNS (TWK, TIU, TKP).
- Project root: `C:\Users\Hype\project\belajar-cpns` (Windows, PowerShell).
- Dependencies are already installed. Do NOT run `npm install` or add packages.

## Read first
- `src/content/types.ts`: authoring schema (ModuleContent, Trick, WorkedExample, BankMcq, BankTkp).
- `src/lib/types.ts`: the `Step` type `{ text, trickId?, eliminate?, answer?, revealScores? }`.
- `src/content/trickIds.ts`: TRICK_REGISTRY, the ONLY allowed trick ids (`moduleId:slug`).
  - A module must define EXACTLY the tricks listed for it.
  - Questions and steps may only reference ids from the registry.
- `src/content/meta.ts`: module ids, titles, summaries.
- `src/content/content.test.ts`: the validator your files must pass.
- `TIPS_CARA_CEPAT_SKD.md` (in the local `PDF_ROOT` folder, not in this repo): cheat sheet of tips. Paraphrase its ideas, but NEVER copy its example questions (they come from third-party books).

## Hard rules
1. **Only create the files assigned to you.**
   - Other writers work in parallel on other files.
   - Never edit or delete meta.ts, trickIds.ts, types.ts, tests, index files, or other writers' files.
   - If a shared file seems wrong, say so in your final message instead.
2. **Everything must be original.**
   - Do not copy questions or text from books, PDFs, websites, or downloaded files.
   - Do not reproduce copyrighted material.
3. **Language: Bahasa Indonesia baku (EYD V)**, clear and concise.
   - Modules speak to the learner as "kamu".
   - Questions use "Anda" when a role is needed.
4. **File format:** TypeScript with single-quoted strings.
   - Escape apostrophes (`\'`) or use double quotes for those strings.
   - Module file:
     ```ts
     import type { ModuleContent } from '../../types'

     const mod: ModuleContent = {
       id: 'nasionalisme',
       intro: ['...'],
       tricks: [
         { id: 'nasionalisme:kepentingan-nasional', title: '...', summary: '...', points: ['...'], example: '...', pitfall: '...' },
       ],
       examples: [
         {
           id: 'nasionalisme-contoh-1',
           title: '...',
           question: { kind: 'mcq', stem: '...', options: ['...', '...', '...', '...', '...'], answer: 2 },
           steps: [
             { text: 'Baca kalimat tanya ... yang diuji adalah ...', trickId: 'twk-strategi:kalimat-tanya' },
             { text: 'Coret A dan E karena ...', trickId: 'twk-strategi:coret-pasif-ekstrem', eliminate: [0, 4] },
             { text: 'Bandingkan B dan C ... jawabannya C.', trickId: 'twk-strategi:paling-konstitusional', eliminate: [1], answer: 2 },
           ],
           takeaway: '...',
         },
       ],
       videos: [{ title: '...', channel: '...', url: 'https://www.youtube.com/watch?v=...' }],
     }

     export default mod
     ```
   - Bank file:
     ```ts
     import type { BankMcq } from '../../types'

     const bank: BankMcq[] = [
       { id: 'twk-nas-001', topic: 'nasionalisme', stem: '...', options: ['...', '...', '...', '...', '...'], answer: 3, explanation: ['...', '...'], trickIds: ['...'] },
     ]

     export default bank
     ```
5. **Option order is FIXED** (never shuffled), so explanations may refer to letters A–E (index 0 = A).
6. **Validate** and fix until all of YOUR tests pass:
   - `npx vitest run src/content -t "<filter>"`
   - Also run `npx tsc -p tsconfig.app.json --noEmit` and fix type errors in YOUR files. Ignore errors in files you don't own.
   - Ignore the "cakupan konten" tests; they pass only when everyone is done.
7. **When numbers or logic matter**, verify them with a quick `node -e "..."` script.
   - Arithmetic, sequences, unique seating solutions: never guess.
8. **Final message:**
   - Files created and item counts.
   - Test status (paste the summary line).
   - Any facts or items you are unsure about.

## Module writing guidance
- **intro:** 1–3 paragraphs (each over 30 chars): what is tested (per kisi-kisi SKD 2024), why it matters, and the core idea.
- **tricks:** exactly the registry ids for that module, in registry order. Each trick has:
  - `title`: short and punchy.
  - `summary`: 1–2 sentences, over 20 chars.
  - `points`: 2–5 bullets (steps, rules, or formulas).
  - Optional: `formula`, `example` (tiny inline), `pitfall` (a common trap).
- **examples:** 2–3 per module.
  - Each is an original question with 3–5 steps that APPLY the tricks, explaining the reasoning as a tutor would.
  - Put `trickId` on steps that apply a trick.
  - Use `eliminate` to cross out options as the reasoning proceeds. Never eliminate the correct answer.
  - The final step reveals the answer: `answer: <index>` for mcq, or `revealScores: true` for tkp.
  - Add a one-line `takeaway`.
- **videos:** use the provided YouTube links with a descriptive Indonesian title and the channel name. Do not invent other URLs.
