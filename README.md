# Deutsch Lernen 🇩🇪

A personal German-learning portal for English speakers, built around practical A2→B1 learning, guided lessons, listening comprehension, spaced repetition, and locally stored progress.

## Current learning experience

- **CEFR path:** A1 foundation/refresh, A2 core course, B1 next level, B2 advanced placeholder/content area.
- **Guided lessons:** learn, listen, understand, build, speak, use real German, then review.
- **Placement check:** 21-question in-app diagnostic across A1, A2, and B1 with chapter-level recommendations and optional refreshers. It is a learning recommendation, not an official CEFR exam.
- **Vocabulary practice:** German↔English, audio dictation, sentence completion, and B1+ sentence typing.
- **Grammar practice:** cloze and sentence-construction exercises across articles, cases, modal verbs, perfect tense, prefixes, subordinate clauses, Konjunktiv II, relative clauses, and more.
- **Goethe B1 Lesen:** four short reading exercises, an adverb guide and two separate five-part practice exams with 30 questions each.
- **Goethe B1 Schreiben:** four original sets, an optional 60-minute timer and a self-check.
- **Goethe B1 Sprechen:** guided practice for all three tasks and a partner mode for live practice with a friend.
- **Pronunciation:** a separate workshop with English explanations, German audio examples and self-check exercises for vowel length, umlauts, `ch`, consonants, stress and sentence melody. It is independent of B1 exam preparation.
- **Smart review:** five-box Leitner spaced repetition with local review state.
- **Profiles and progress:** multiple learner profiles, quiz history, level/chapter progress, streaks, achievements, category statistics, and placement results are stored in the browser.

## Adverb Workshop

The **🔎 Adverbs** tab offers an English-supported guide and 12 interactive questions on frequently confused German words, their meanings in context, and the English false friend *actually / aktuell*. Answers receive immediate feedback; learners can repeat all questions or only their mistakes. The current round is held in memory and is reset when leaving the area.

## Listening and speaking

The portal currently includes seven dedicated listening experiences:

1. **Making weekend plans** — A2, bundled MP3 audio, comprehension questions and pronunciation/chunk practice.
2. **Making a doctor's appointment** — A2+/early B1, realistic phone call with changing details.
3. **At the doctor's consultation** — B1, symptoms, examination, medicine instructions, sick note, and warning signs.
4. **A missed connection at the station** — B1, two-speaker travel disruption with rejected alternatives and final journey details.
5. **Finding the right flat** — B1, three speakers, changing rent/dates/documents and conditional information.
6. **Eine Weiterbildung planen** — B1, workplace training, reasons, conditions and final registration arrangements; German instructions and feedback.
7. **Eine beschädigte Lieferung reklamieren** — B1, damaged delivery, rejected alternatives, exchange conditions and delivery estimates; German instructions and feedback.

The six advanced A2+/B1 listening lessons share a data-driven interaction flow:

- hidden-transcript listening;
- true/false comprehension;
- gap fill;
- event ordering;
- transcript review and speaking practice;
- scored completion summary;
- per-profile listening history and a Listening Progress summary in Learn.

The two newest B1 lessons use German questions, instructions, controls and feedback. English transcript translations are available as optional expandable help. They appear in Learn and in **Berufsleben vertieft** (`b1-ch2`) and **Medien & Kommunikation** (`b1-ch8`) respectively.

The workshop lesson adds a free spoken summary; the complaint lesson adds a short email-writing prompt. These are self-directed exercises without automated assessment or saved written responses.

Skipped comprehension task types are not counted as wrong answers. Pronunciation practice is not presented as automated speech assessment.

The Pronunciation area uses browser German Speech Synthesis where available. It does not record or grade the learner's voice, and does not save activity history.

## Goethe B1 Schreiben preparation

Open **✍️ B1 Schreiben** and choose one of four original sets. Each covers a personal email, forum opinion and formal email (approximately 80/80/40 words). Choose a 60-minute simulation or practise without a timer. The time limit is total; 20/25/15 minutes are suggested task times. The model texts and task-specific self-checks only appear after submission or timeout. This is original practice, not an official exam or automated grade.

Attempts belong to the active profile in the current page only. Navigation within the portal retains them, and timed attempts keep counting down. Reloading or closing the page discards all text. Nothing from this module is written to storage or sent to a service.

## Goethe B1 Lesen preparation

The **📖 B1 Lesen** tab keeps the four short reading exercises and their original 12 questions. Guided mode gives immediate feedback; independent short practice shows explanations at the end. The English-language adverb guide explains cues such as *erst*, *schon*, *noch* and *spätestens*. Short-practice results remain under `goethe-b1-lesen-adverbs-v1-<profileId>`.

Each of the two practice exams has 30 original questions across five parts, an optional 65-minute countdown, and no correctness feedback before submission. The review shows scores by part, the relevant words from the text and why the correct option fits. The last 50 completed mock summaries are stored separately per learner in `goethe-b1-lesen-probe-v1-<profileId>`. Raw answers are not saved and unfinished rounds are not added to history. Compare the format with the [official Goethe model](https://bfu.goethe.de/b1_mod/lesen.php); the portal's material and scores are for practice only.

## Tech stack

- Vite 8 + TypeScript 6
- Vitest 4 with happy-dom
- browser `localStorage` persistence
- browser Speech Synthesis for advanced listening lessons and as an audio fallback
- bundled static MP3 audio for the weekend lesson and all four Goethe B1 practice sets
- GitHub Actions CI and GitHub Pages deployment
- mobile-first CSS

## Development

```bash
npm ci
npm run dev
```

Verification:

```bash
npm test
npm run build
```

Historical baseline: the PR #14 changes passed 184 tests across 18 test files on 2026-10-01. The repository now contains 22 test files; use the latest GitHub Actions run as the current verification record rather than treating the historical count as the present baseline.

GitHub Actions runs both commands for pull requests targeting `main` and for pushes to `main`. Pages deploys from `main` after merge.

## Project structure

```text
learning-german/
├── .github/workflows/       # CI + Pages deployment
├── public/                  # static assets and bundled listening audio
├── scripts/                 # helper scripts, including audio generation
├── src/
│   ├── data/                # lessons, vocabulary, grammar, placement + listening content
│   ├── grammar/             # pure grammar quiz logic
│   ├── quiz/                # pure vocabulary/sentence quiz logic
│   ├── srs/                 # Leitner spaced-repetition logic
│   ├── state/               # persisted app state + migrations/write-back helpers
│   ├── ui/                  # DOM rendering and interaction wiring
│   ├── main.ts              # application bootstrap
│   ├── style.css            # shared styles
│   └── types.ts             # central TypeScript interfaces
├── tests/                   # Vitest suites
├── ARCHITECTURE.md          # technical architecture and invariants
├── CONTEXT.md               # product direction, shipped work, handoff context
├── DOCUMENTATION_MAINTENANCE.md # documentation audit + AI maintenance policy
├── package.json
└── index.html
```

## State and privacy

Learner data is stored locally in the browser. The current application-state key is `learning-german-v5-state`; older v2/v3/v4 data is migrated forward when found. Advanced-listening history is optional within v5.

Goethe B1 practice uses separate profile-scoped keys:

- `goethe-b1-hoeren-v1-<profileId>` — Teil 1 prototype history, newest 30 attempts;
- `goethe-b1-hoeren-full-v1-<profileId>` — four-part practice history, newest 50 attempts;
- `goethe-b1-daily-checks-v1-<profileId>` — completed-today study-plan checkboxes.

All of these remain local to the browser. No learner data is sent to a server by the application.

## Product direction

The immediate goal is not to build a generic language platform. The portal is optimized for a learner moving from A2 toward B1, with practical real-life German, increasingly demanding listening, clear next actions, and review driven by actual learning data.

See `CONTEXT.md` for the current roadmap and `ARCHITECTURE.md` for implementation details.

## License

The project code is licensed under MIT. See `LICENSE`; `package.json` uses the same identifier. Synthetic audio provenance and provider terms are documented separately in `public/audio/VOICE-NOTICES.txt`.

## Goethe B1 Hören preparation

The dedicated **🎧 B1 Hören** primary-navigation tab contains:

- a focused Teil 1 practice with five short texts and ten questions;
- four complete practice sets, each with 30 German-language questions across Parts 1–4;
- guided and exam-like modes;
- repeatable listening practice, per-part history and a daily completion checkbox;
- per-part score summaries and practice-set coverage.

The four-part practice contains eight texts per set: five short announcements, one presentation or guided tour, one extended conversation and one panel/radio discussion. Question totals are **10 / 5 / 7 / 8** for Parts 1–4.

### Modes and scoring

In guided mode, recordings can be replayed, transcripts are available and selected answers receive immediate feedback. In exam-like mode, the eight recordings advance automatically with shortened preparation pauses and their configured replay limits. It finishes with a five-minute answer-transfer screen.

This is deliberately an **exam-like training flow**, not a time-faithful 40-minute simulation. Scores and the 80% training target are not official Goethe grading.

Completed four-part attempts are stored per profile under `goethe-b1-hoeren-full-v1-<profileId>`. The newest 50 attempts are retained. Each result contains the practice-set ID, mode, overall score, percentage, per-part scores and completion time. Results created before practice-set IDs were introduced are treated as Set 1.

### Audio assets and fallback

All four practice sets have pre-generated synthetic MP3 recordings:

- Set 1: `public/audio/goethe-b1/segment-0.mp3` through `segment-7.mp3`;
- Sets 2–4: `public/audio/goethe-b1/set-N/segment-0.mp3` through `segment-7.mp3`.

The 32 recordings use OpenAI `gpt-realtime-2.1-mini` with the built-in voices `marin`, `cedar`, `coral` and `sage`. Dialogues and discussions synthesize each labelled speaker turn separately and insert short pauses between turns. If an MP3 cannot be loaded, the player falls back to German browser Speech Synthesis and labels that fallback visibly.

All scripts, questions and recordings are independently created practice material. They are not official Goethe content, human voice acting or a formal assessment. Manual listening review remains necessary for pronunciation, names, rhythm, intelligibility and speaker differentiation.

### Rebuilding the recordings

The canonical script manifest is generated from the TypeScript data:

```bash
node scripts/export-goethe-b1-audio.mjs
```

The replacement generator is `scripts/generate-openai-audio.py`. It uses FFmpeg (provided by `imageio-ffmpeg==0.6.0` in the workflow) and `websockets==15.0.1`, and obtains `OPENAI_API_KEY` only from a GitHub Actions secret. No key or OpenAI API client is included in the browser application.

The manual-only `Generate OpenAI replacement audio` workflow operates on the `audio/openai-preview` review branch. Pushes do not automatically spend API credit. It generates all 32 B1 files plus the 13 weekend files at their existing URLs, keeps four distinct voices in four-person discussions, and reuses the sentence clips in the weekend dialogue. The old Piper generator/workflow is retired.

A run has at most 200 unique requests, 2,048 output tokens per request, and a USD 2 estimated-charge guard with a per-request reserve. This is an application guard, not an instantaneous account-level billing limit. The current plan contains 147 unique requests and 16,485 characters. Successful chunks are cached with hashes, text, voice, transcripts and API usage. The optional `resume_run_id` workflow input restores those chunks without paying for them again while the artifact remains available. For later runs, create/select the `audio/openai-preview` review branch and start the workflow there. Failed network requests are not retried automatically. Transcript differences block replacement-file writes until reviewed.

Generation receipts are shipped in `public/audio/openai-generation.json`; `audio-inventory.json` records all 45 replacement files. API-returned transcripts are a structural check, not independent proof of audible pronunciation or pedagogical quality. The two original OpenAI preview voices passed Oliver's listening check; complete recordings and the additional discussion voices still require listening review.

The Dashboard links to all four B1 areas and highlights reading and writing. An optional exam date is stored only in the current browser profile. Listening remains available for review without a hard-coded countdown.

## AI maintenance model

The project is written and maintained with AI assistance. AI-generated changes are still expected to satisfy the same evidence standards as human changes: inspect current `main`, preserve learner data, update tests and documentation together, run verification, and avoid claims that are not supported by code or current CI results.

See [`DOCUMENTATION_MAINTENANCE.md`](DOCUMENTATION_MAINTENANCE.md) for the documentation ownership map, audit record and maintenance checklist.

## Legal information and provenance

The app footer links to `/rechtliches/` for operator details, portal-specific privacy information and AI/content provenance. See [current audio provenance](docs/content-provenance.md) and [shipped audio notices](public/audio/VOICE-NOTICES.txt). The 45 bundled MP3s are generated through OpenAI; the former Piper model chains are no longer used for these files. Browser speech may use remote voices depending on the user's browser and system; local progress storage does not imply all audio processing is local.

## OpenAI review-only audio samples

The `OpenAI audio preview` Actions workflow reads the `OPENAI_API_KEY` repository secret and produces two downloadable samples, not a production deployment. It is manual-only and can be started with **Run workflow** after merge. Changing the generator does not automatically charge for another preview. Each run makes at most seven paid requests (798 current input characters), one announcement and the first six dialogue turns. Failed requests are never retried automatically; rerunning the workflow is another paid run. The model is `gpt-realtime-2.1-mini`, with `cedar` and `marin`, using the supported Realtime WebSocket API. There is no microphone input or tool access.

Before network use, the job runs five offline tests and a dry run. Each request caps output at 1,024 tokens; these small-preview limits are not a universal currency-denominated account limit. Only the generation step receives the secret. Artifacts are retained for seven days and include MP3/WAV files, input scripts, returned transcripts, usage and file hashes. Audio/transcript fidelity and naturalness require listening review. No existing MP3 files, learner data or Pages deployment are changed. Partial results may be available if a run stops. The script never prints raw server errors, credentials or headers. The key is not included in artifacts.

Local offline verification (no API key/network required):

```bash
python -m unittest discover -s scripts -p test_openai_audio_preview.py
python scripts/openai-audio-preview.py --dry-run
```

## B1 Sprechen preparation

The **💬 B1 Sprechen** tab provides three original topic sets (leisure/sport, learning, neighbourhood/environment). Each covers collaborative planning, a structured presentation and feedback/questions. German instructions and optional phrase scaffolding are complemented by English help. Solo learners can alternate roles; partner practice is recommended.

**Partnerprobe** adds separate learner and partner views. Open the same exercise set on both devices while on a call. The learner chooses one of two presentation topics and prepares alone for 15 minutes. The partner view offers prompts to introduce a change of plans and ask a follow-up question. Use the feedback checklist after the round. The views do not connect or synchronize; the conversation and feedback happen on your call.

The listening navigation is labelled **🎧 B1 Hören** (internal `exam` IDs and existing storage keys remain unchanged). Writing preparation lives in the separate B1 Schreiben area.

Speaking content lives in `src/data/goethe-b1-speaking.ts`; `src/ui/goethe-b1-speaking.ts` exports `renderGoetheB1Speaking()` and renders into `speaking-tab`, wired by `dashboard-bootstrap.ts`. Styles live in `src/ui/goethe-b1-speaking.css`. Notes and reflection checkboxes survive step navigation within a round only, and reset on area/profile/set changes or restart. No storage keys, microphone access, recordings, external services or automatic speech grading are added. Completion displays self-reflection, not an exam score. The material and self-assessment are for Goethe B1 practice and are not official. German content and pedagogical quality require human review.
