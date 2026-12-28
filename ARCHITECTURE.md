# ARCHITECTURE.md

This document describes the current implementation boundaries of `learning-german`, the persistence model, and the main learner flows that future changes should preserve.

## High-level layout

```text
src/main.ts
   |
   v
src/ui/ui.ts -----------------------------+
   |                                      |
   +--> dashboard / placement / lessons   |
   +--> vocab + grammar session wiring     |
   +--> achievements                      |
   +--> listening renderers               |
   +--> Goethe B1 exam preparation        |
   |                                      |
   +----> src/state/state.ts <-------------+
   +----> src/srs/srs.ts
   +----> src/quiz/quiz.ts
   +----> src/grammar/grammar.ts
   +----> src/data/*
```

The architecture is intentionally lightweight: no UI framework, browser storage for learner state, and domain logic split away from DOM code where practical.

## Module map

### `src/main.ts`

Application bootstrap. It imports shared CSS, calls `initApp()`, and enables the learner-dashboard/lesson enhancements.

### `src/ui/ui.ts`

Legacy-compatible orchestration layer and the central owner of the app's DOM-driven quiz/practice flows.

It owns:

- main tab switching;
- vocabulary quiz session state;
- grammar quiz session state;
- Review, Practice and Stats rendering;
- profile access;
- `window.*` compatibility exports;
- achievement evaluation and notification wiring;
- show-tab hooks used by modular enhancements.

`__appState` and `__getProfile` are exported as integration/test seams used by newer UI modules. Avoid multiplying direct state access beyond clear integration points.

### `src/ui/dashboard.ts` + `dashboard-bootstrap.ts`

Learner-focused dashboard layered on top of the established app shell.

Responsibilities include:

- daily goal, streak, accuracy and learned-word summaries;
- A1–B2 level progress;
- Continue Learning;
- placement-result awareness;
- quick refresher links;
- Smart Review hints;
- safe re-rendering through `registerShowTabHook` rather than runtime-patching tab navigation.

### `src/ui/pronunciation.ts` + `pronunciation.css`

Own the independent Pronunciation navigation area. `renderPronunciation(container)` renders five short lessons with English explanations, example playback through browser German Speech Synthesis and immediate self-check feedback. `dashboard-bootstrap.ts` mounts it at startup and refreshes it when the tab opens. It does not access learner state, persist activity, record a microphone stream or assess speech.

### `src/ui/goethe-b1.ts`, `goethe-b1-full-exam.ts` and `goethe-b1-study-plan.ts`

These modules own the dedicated **B1 Hören** tab that `dashboard-bootstrap.ts` refreshes on navigation and learner-profile changes.

- `attachGoetheB1Entry(container, profileId)` renders the tab entry, launches the focused Teil 1 flow and attaches the study plan.
- `launchB1FullExam(profileId)` owns the four-set guided/exam-like overlay, audio lifecycle, automatic progression, answer transfer and result persistence.
- `gradeB1(answers, setId)` is the DOM-independent scorer. It returns total correct answers, total questions, percentage and raw scores for Parts 1–4.
- `examSets` normalizes the original and alternative data into one eight-segment shape per set.
- `attachB1StudyPlan(container, profileId)` combines dated plan data with full-exam history and profile-scoped daily checks.

The exam-like mode is intentionally not a wall-clock reproduction of an official 40-minute recording. It uses shortened preparation pauses, configured replay limits and a five-minute transfer phase. The material and scores must not be described as official Goethe content or formal assessment.

### B1 Lesen

`renderGoetheB1Reading(profileId)` mounts the reading area from `dashboard-bootstrap.ts`. The original guided/independent warm-up remains separate from the 30-question, five-part exam. `attachReadingExam(host, profileId, onBack)` in `src/ui/goethe-b1-reading-exam.ts` owns the timer, answers and submission review and withholds feedback until completion. Original prompts, possible answers and exact source evidence live in `src/data/goethe-b1-reading-exam.ts` (set 1) and `goethe-b1-reading-exam-2.ts` (set 2); `goethe-b1-reading-exam-sets.ts` lists them, and each history entry carries its `setId`. The countdown is optional and the per-part results are study feedback, not Goethe grading. Completed mock summaries use the separate `goethe-b1-lesen-probe-v1-<profileId>` localStorage key (newest 50; no raw answers). The warm-up key `goethe-b1-lesen-adverbs-v1-<profileId>` is unchanged.

### Goethe B1 data modules

- `goethe-b1-part1.ts` exports the five short Set 1 clips and their ten questions.
- `goethe-b1-parts.ts` exports Set 1 Parts 2–4 plus the shared `B1Question` and `B1Segment` shapes.
- `goethe-b1-alternative-sets.ts` exports Sets 2–4 and the `AlternativeExamSet` / `AlternativeSegment` shapes.
- `goethe-b1-study-plan.ts` owns the dated weeks, target date and pure planning/summary helpers:
  - `planIndex(date)` selects the current plan stage;
  - `weakestPart(attempts)` uses the latest valid attempt and normalizes unequal part sizes;
  - `studyAdvice(now, attempts)` selects the scheduled or weakness-driven next action;
  - `listeningProgress(attempts)` aggregates normalized per-part averages and distinct-set coverage.

Keep scoring and study-plan calculations in these data/domain modules. UI modules may format and persist their results but should not duplicate the calculations.

### `src/ui/lesson-ui.ts`

Course/lesson routing and chapter presentation.

It:

- renders the Learn index;
- opens chapter pages;
- launches guided lesson sessions;
- registers entry points for dedicated listening exercises;
- displays the Listening Progress summary;
- persists advanced listening results through `recordListeningResult`.

### `src/ui/lesson-session.ts`

Guided lesson experience shared by shipped A1/A2 content.

The intended learning sequence is:

1. Learn
2. Listen
3. Understand
4. Build
5. Speak
6. Real German
7. Review

Keep this sequence coherent when extending guided course content rather than creating unrelated chapter-specific interaction models.

### `src/ui/listening-lesson.ts`

Dedicated renderer for the A2 **Making weekend plans** unit.

This lesson differs from the advanced renderer because it uses bundled static MP3 assets, including chunked audio for speaking practice. It currently does not emit a persisted listening score.

### `src/ui/doctor-listening-lesson.ts`

Despite the historical filename, this is now the shared **advanced listening renderer** for multiple domains:

- doctor's appointment;
- doctor consultation;
- travel disruption;
- housing search;
- workplace training;
- damaged-delivery complaints.

The renderer is data-driven and supports:

- hidden transcript on first listen;
- browser Speech Synthesis;
- optional multiple German voices by speaker;
- configurable speech rate;
- true/false questions;
- gap-fill questions;
- event ordering;
- replayable transcript review;
- speaking and self-directed writing prompts;
- optional German interface via lesson `language: 'de'`;
- completion scoring;
- per-task score breakdown;
- retry and targeted next-step feedback;
- an optional `onComplete(ListeningResult)` callback.

For German lessons, the renderer selects German stage labels and translates rendered text nodes, accessible labels and dynamic status/validation messages through its shared translation map. Markup, CSS classes and task identifiers are preserved. Lesson statements, explanations, event text and practice prompts are authored in German in the JSON data; the `english` dialogue field remains optional learner help inside disclosure controls.

Entry/render pairs are `workshopListeningEntry` / `renderWorkshopListeningLesson` and `complaintListeningEntry` / `renderComplaintListeningLesson`. `lesson-ui.ts` wires them from Learn and their existing chapters (`b1-ch2`, `b1-ch8`) and passes the shared result-persistence callback.

Do not fork this renderer for every new realistic listening lesson. Add compatible content data unless the interaction genuinely requires a different learning model.

### `src/ui/placement-test.ts`

Interactive 21-question placement check across A1/A2/B1.

It includes browser-synthesized listening items and persists a `PlacementSnapshot` only when the learner acts on the recommendation/refresher path.

Placement remains advisory rather than a formal CEFR assessment.

### `src/ui/achievement-ui.ts`

Vanilla-DOM achievement toast rendering. The core achievement definitions remain in `src/data/achievements.ts`.

### `src/state/state.ts`

Owns persisted application state, migration, and state write-back helpers.

Application-state keys managed by `src/state/state.ts`:

```text
learning-german-v5-state   current
learning-german-v4-state   migration source
learning-german-v3-state   migration source
learning-german-v2-state   migration source
```

The Goethe B1 feature deliberately uses separate profile-scoped browser keys and does not mutate the `AppState` schema:

```text
goethe-b1-hoeren-v1-<profileId>       focused Teil 1 history; newest 30
goethe-b1-hoeren-full-v1-<profileId>  four-part history; newest 50
goethe-b1-daily-checks-v1-<profileId> dated study-plan completion flags
```

The full-exam history records `setId`, mode, total score, percentage, scores for Parts 1–4 and `completedAt`. Older records without `setId` are interpreted as Set 1.

Important functions:

- `loadState({ levels })`
- `saveState(state)`
- `createEmptyProfile(id, name, levels)`
- `savePlacementSnapshot(state, snapshot)`
- `recordListeningResult(state, result)`

#### Migration model

- v2 was a flat/single-profile legacy shape;
- v3/v4 used profile-aware state;
- v5 added the optional placement snapshot;
- advanced `listeningHistory` was later added as an **optional field within v5**, so existing valid v5 data remains compatible without another migration.

Migration writes the newer state before removing the older storage key.

#### Listening history

`recordListeningResult` appends to the active profile's optional `listeningHistory` and retains the newest **50 attempts**.

A `ListeningResult` contains:

```ts
interface ListeningResult {
  lessonId: string
  chapterId: string
  level: string
  correct: number
  total: number
  accuracy: number
  tasks: {
    trueFalse?: { correct: number; total: number }
    gaps?: { correct: number; total: number }
    sequence?: boolean
  }
  completedAt: number
}
```

The Learn UI deliberately does not persist an advanced-listening run when `total === 0`, because finishing speaking practice without checking any comprehension tasks is not evidence of 0% comprehension.

### `src/srs/srs.ts`

Pure five-box Leitner spaced-repetition logic.

Canonical intervals:

- Box 1: 1 day
- Box 2: 3 days
- Box 3: 7 days
- Box 4: 14 days
- Box 5: 30 days

Key helpers include `applySrsReview`, `getDueSrsWords`, `initSrsForLearnedWord`, and `boxCounts`.

### `src/quiz/quiz.ts`

Pure vocabulary and sentence helpers.

Supported modes:

- `de-en`
- `en-de`
- `audio-dictation`
- `sentence-completion`
- `type-sentence`

Sentence comparison is tolerant of case/whitespace and German-character ASCII fallbacks where intended by the existing implementation.

### `src/grammar/grammar.ts`

Pure grammar-quiz state and scoring logic. Tile-based sentence construction and cloze-style exercises share the same domain module while DOM handling stays in `src/ui/ui.ts`.

### `src/data/`

Learning content and metadata, including:

- vocabulary and schema validation;
- chapter/level metadata;
- guided lesson content;
- placement questions/scoring data;
- grammar exercise sources;
- achievements and glossary/reference content;
- listening lesson JSON files;
- Goethe B1 exam scripts, questions, alternative sets and the dated study plan.

Current dedicated listening content includes:

```text
weekend-listening.json
doctor-appointment-listening.json
doctor-consultation-listening.json
travel-disruption-listening.json
housing-search-listening.json
workshop-planning-listening.json
complaint-delivery-listening.json
```

Goethe B1 exam content is TypeScript rather than JSON because its question and segment shapes are shared by scoring, UI tests and the audio-manifest exporter.

## Advanced listening scoring model

The advanced listening renderer only scores task types the learner explicitly checks.

### True/false

Once submitted, score is:

```text
number of answers matching the lesson key / number of statements
```

### Gap fill

Once submitted, score is:

```text
number of selected exact answers matching the lesson key / number of gaps
```

### Event ordering

Once the learner presses **Check order**, this contributes one scored item:

```text
1/1 if the full sequence is correct
0/1 otherwise
```

If a task type is never checked, it is excluded from both numerator and denominator.

This matters pedagogically: an incomplete run must not silently become a low-confidence assessment.

## Audio model

There are three related audio paths.

### Weekend lesson MP3

The weekend lesson uses bundled OpenAI-generated audio from `public/audio/weekend-v1/`, including dialogue, lines and speaking-practice chunks.

### Advanced-lesson Speech Synthesis

The shared advanced-listening renderer normally uses browser/device Speech Synthesis with `de-DE`, lesson-configurable speed and installed German voices. Voice inventory and quality vary by browser and device.

### Goethe B1 MP3 with Speech Synthesis fallback

The four Goethe B1 practice sets use 32 bundled synthetic MP3 files under `public/audio/goethe-b1/`. Set 1 keeps the legacy root filenames; Sets 2–4 use matching subdirectories. `goethe-b1-full-exam.ts` resolves the file for the selected set and segment, then falls back visibly to German browser Speech Synthesis if loading or playback fails.

The source-to-asset pipeline is:

```text
src/data/goethe-b1-*.ts
        |
        v
scripts/export-goethe-b1-audio.mjs
        |
        v
scripts/goethe-b1-recording-manifest.json
        |
        v
scripts/generate-openai-audio.py
        |
        v
public/audio/goethe-b1/**/*.mp3
```

The exporter validates four sets with eight texts each. The generator uses OpenAI Realtime speech with four built-in voices, preserves the existing speaker turns and URLs, inserts short silences and produces mono 96-kbps MP3 files. `.github/workflows/openai-audio-generation.yml` operates on the audio review branch with a repository secret, bounded requests and a USD 2 estimated-charge guard. Hash-bound caches allow resuming from saved chunks; returned transcript differences block publication of replacements. `public/audio/openai-generation.json` records inputs, usage, voices and hashes. The preview workflow creates two review-only samples. `tests/goethe-audio-assets.test.ts` verifies all 32 exam assets and manifest/script parity.

Generated speech is study material, not official Goethe audio. Provider terms, synthetic-speech disclosure and manual audio quality review remain required. No OpenAI request or API key is part of runtime portal playback; advanced lessons still use browser speech as described above.

## Persistence boundaries

Persist only learning evidence that has a clear product use.

Currently persisted:

- learned words;
- quiz/SRS progress;
- category stats;
- placement result;
- scored advanced-listening attempts;
- Goethe Teil 1 and four-part histories in their separate profile-scoped keys;
- Goethe daily study-plan completion flags.

Currently **not** persisted as assessment:

- repeat-after-me pronunciation;
- whether a transcript/details element was opened;
- raw audio playback counts;
- unsubmitted comprehension answers;
- free spoken summaries and email-writing responses (prompts only, no automated assessment or response storage).

## Testing

Vitest uses `happy-dom`.

Historical validation for PR #14 on 2026-10-01 was 184 passing tests across 18 files plus a successful production build. The repository now contains 22 test files, including Goethe scoring, alternative-set, study-plan and audio-asset coverage. Do not present the old count as the current baseline; the latest GitHub Actions run is the authoritative verification record for `main`.

Coverage includes:

- state migrations and persistence;
- SRS logic;
- vocab quiz generation/scoring;
- grammar scoring/state;
- vocabulary schema;
- dashboard and dashboard bootstrap;
- placement evaluation/UI helpers;
- guided lesson content;
- weekend listening playback/navigation;
- doctor appointment listening;
- doctor consultation listening;
- travel disruption listening and voice selection;
- housing listening;
- German workshop instructions, validation and feedback;
- German complaint gaps, event ordering, completion, retry and skipped-task scoring;
- advanced listening result emission, persistence and skipped-task handling.

## CI and deployment

`.github/workflows/test.yml` uses:

- `actions/checkout@v6`
- `actions/setup-node@v7`
- Node 24
- `npm ci`
- `npm test`
- `npm run build`

It runs on pull requests to `main`, pushes to `main`, and manual dispatch.

The Pages workflow builds and deploys `dist/` from `main`. Feature branches should be reviewed through PRs; they should not be treated as independently deployed production versions.

## Architectural invariants

Future work should preserve these unless there is a strong reason to change them:

1. **Learning content belongs in `src/data/`.**
2. **Pure scoring/review logic should not depend on the DOM.**
3. **DOM/event wiring belongs in `src/ui/`.**
4. **Persisted state changes must be backward-safe.**
5. **Do not replace established Learn/Practice/Review/profile flows just to add a new feature.**
6. **Prefer the shared advanced-listening renderer over per-lesson copies.**
7. **Skipped tasks must not be interpreted as wrong answers without explicit product intent.**
8. **Placement is advisory, not certification.**
9. **Speaking practice is practice, not automated pronunciation assessment.**
10. **Mobile usability and audio fallbacks are first-class requirements.**

## B1 Sprechen preparation

The **💬 B1 Sprechen** tab provides three original topic sets (leisure/sport, learning, neighbourhood/environment). Each covers collaborative planning, a structured presentation and feedback/questions. German instructions and optional phrase scaffolding are complemented by English help. Solo learners can alternate roles; partner practice is recommended.

**Partnerprobe** adds separate learner and partner views. Open the same exercise set on both devices while on a call. The learner chooses one of two presentation topics and prepares alone for 15 minutes. The partner view offers prompts to introduce a change of plans and ask a follow-up question. Use the feedback checklist after the round. The views do not connect or synchronize; the conversation and feedback happen on your call.

The listening navigation is labelled **🎧 B1 Hören** (internal `exam` IDs and existing storage keys remain unchanged). Writing preparation lives in the separate B1 Schreiben area.

Speaking content lives in `src/data/goethe-b1-speaking.ts`; `src/ui/goethe-b1-speaking.ts` exports `renderGoetheB1Speaking()` and renders into `speaking-tab`, wired by `dashboard-bootstrap.ts`. `createSpeakingPartnerRound()` in `src/ui/goethe-b1-speaking-partner.ts` owns role-specific rendering, local timers and ephemeral feedback; each view keeps its own round state. Styles live in `src/ui/goethe-b1-speaking.css`. Notes and reflection checkboxes survive step navigation within a round only, and reset on area/profile/set changes or restart. No storage keys, microphone access, recordings, external services or automatic speech grading are added. Completion displays self-reflection, not an exam score. The material and self-assessment are for Goethe B1 practice and are not official. German content and pedagogical quality require human review.
