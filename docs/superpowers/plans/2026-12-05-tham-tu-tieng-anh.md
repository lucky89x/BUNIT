# Thám Tử Tiếng Anh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** An offline, double-click-to-play 2D detective game that teaches Global Success grade 6 English through one complete one-hour case.

**Architecture:** Plain HTML/CSS/JS loaded as classic `<script>` tags (ES modules do not load from `file://`). Every file attaches to one global namespace `TT`. Pure logic (state, grader, store, AI client) has no DOM access so Node can test it. The world is a `<canvas>`; dialogue, challenges, notebook and screens are DOM overlays on a fixed 1280×720 stage scaled to the window. A case is one data file plus one art file.

**Tech Stack:** Vanilla JS (ES2019), Canvas 2D, inline SVG, Web Speech API, Web Audio, `localStorage`. Tests: `node --test`, Playwright (pre-installed, launched with `file://`). No runtime dependencies, no build step.

**Spec:** `docs/superpowers/specs/2026-12-05-tham-tu-tieng-anh-design.md`

## Global Constraints

- Everything lives in `tham-tu-tieng-anh/`; nothing outside it or `docs/` is touched.
- `tham-tu-tieng-anh/package.json` sets `"type": "commonjs"` (the repo root is `"type": "module"`).
- Opening `index.html` by double-click must work in Chrome, Edge, Cốc Cốc, Firefox. No `import`/`export`, no `fetch` of local files, no CDN.
- The only network call is to `generativelanguage.googleapis.com`, and only for free-sentence grading.
- Stage is 1280×720, scaled to fit; minimum supported window 1280×720.
- All UI text is Vietnamese with full diacritics; case content is English with Vietnamese translation.
- No murder, violence or horror. No characters, names or art from existing works.
- Save format carries `v: 1`. The API key is stored under its own key and never exported.
- A wrong answer always costs stars and always shows a Vietnamese explanation. The player can never get stuck.
- An unavailable AI never marks an answer wrong.

## Review Focus

1. Browser storage blocked or holding corrupt JSON: the game still starts, shows a warning on the title screen, and does not throw. (Task 3)
2. Import of a malformed, foreign or newer-version save file: rejected with a message, existing profiles untouched. (Task 3)
3. Typing with a Vietnamese input method on ("bôk"): the player is told to switch it off; no attempt is counted. (Tasks 1, 7)
4. AI failure of any kind (offline, bad key, timeout, non-JSON reply): falls back to word tiles, no stars lost. (Tasks 4, 7)
5. Quitting in the middle of a conversation or challenge and reopening: resumes at the same step, with no clue, star or word counted twice. (Tasks 2, 9)

---

## File Structure

```
tham-tu-tieng-anh/
  index.html            script order: util, grader, state, store, ai, audio, art/*, world, ui/*, cases/*, game
  package.json          type commonjs; "test": "node --test tests/"
  HUONG-DAN.md          Vietnamese how-to-play and how-to-set-the-API-key
  css/game.css
  js/core/util.js       TT.util   DOM and small helpers
  js/core/grader.js     TT.grader text normalisation and answer matching (pure)
  js/core/state.js      TT.state  case progress rules (pure)
  js/core/store.js      TT.store  profiles, autosave, export/import
  js/core/ai.js         TT.ai     Gemini client (fetch injected)
  js/core/audio.js      TT.audio  speech and sound effects
  js/art/sprites.js     TT.art    tiles, props, walking characters (canvas)
  js/art/portraits.js   TT.art    portraits and shared SVG helpers
  js/world/world.js     TT.world  room rendering, movement, collision, interaction
  js/ui/dialogue.js     TT.ui.dialogue  close-up talk, clickable words, translate
  js/ui/challenges.js   TT.ui.challenge the ten challenge types
  js/ui/notebook.js     TT.ui.notebook  five-page notebook
  js/ui/screens.js      TT.ui.screens   title, profile, case select, recap, ending, settings
  js/game.js            TT.game   orchestration, step runner, HUD, autosave
  cases/case1/data.js   TT.cases.case1  all content
  cases/case1/art.js    clue and document pictures for case 1
  tests/*.test.js       node tests
  tests/e2e.js          Playwright run over file://
```

## Shared Data Shapes

**Condition** — an array of tokens, all must hold; `undefined` is true:
`'clue:ID'`, `'flag:ID'`, `'stmt:ID'`, `'beat:ID'`, `'ch>=N'`, `'ch=N'`, each negatable with a leading `!`.

**Step** — an array whose first item is the kind:
`['say', who, en, vi]` · `['nar', vi]` · `['clue', id]` · `['stmt', id]` · `['flag', id]` · `['vocab', id, …]` · `['lesson', id]` · `['doc', id]` · `['ch', challenge]` · `['chapter']` · `['finish']`.

**Challenge** — `{id, type, words?:[vocabId], …}` with `type` one of
`mcq {q, opts:[{t, ok?, why?}], say?, art?}` ·
`order {vi, answer, extra?:[word]}` ·
`fill {text with ___, answer:[accepted], opts?:[word], why}` ·
`read {doc, qs:[mcq]}` ·
`contra {q, stmts:[id], clues:[id], stmt, clue, why}` ·
`timeline {items:[{t, en}]}` (listed in correct order, shown shuffled) ·
`write {vi, accepted:[pattern], model, context}`.

**Case state `S`** — `{v:1, caseId, chapter, room, x, y, dir, flags:{}, clues:[], stmts:[], beats:{}, chDone:{}, vocab:{id:{right,wrong}}, looked:{}, lessons:[], stars, tries, firstTry, hints, time, cur:null|{thing,beat,i}, finished}`.

**Case data `C`** — `{id, title, titleVi, grade, start:{room,x,y}, people, rooms, things, clues, statements, docs, vocab, dict, lessons, chapters:[{title, titleVi, recap, goals:[{text, done, hints:[a,b]}], end:[step]}], culprit, ranks:[{min, title}]}`.
`things[id] = {room, x, y, npc?|prop?, label, when?, beats:[{id, title?, when?, steps}], idle:[step]}`.

---

### Task 1: Scaffold and answer grader

**Files:** Create `package.json`, `js/core/util.js`, `js/core/grader.js`, `tests/grader.test.js`.

**Produces:** `TT.grader.normalize(s) → string`, `expand(pattern) → string[]` (`{a|b|}` alternatives), `matches(input, accepted[]) → boolean`, `hasVietnameseMarks(s) → boolean`. `TT.util.el(tag, attrs, ...kids)`, `shuffle(arr, rnd?)`, `fmtTime(sec)`, `esc(s)`.

- [ ] Write failing tests: `normalize("Where WERE you at five o'clock?")` equals `normalize("where were you at 5 oclock")`; `"don't"`≡`"do not"`, `"wasn't"`≡`"was not"`, `"I'm"`≡`"I am"`, `"5 p.m."`≡`"5 pm"`; curly apostrophes equal straight ones; `expand("Where {were|was} you{ today|}?")` has 4 items; `matches("  nam broke the trophy ", ["Nam broke the trophy."])` true; `matches("Nam break the trophy", …)` false; `hasVietnameseMarks("bôk")` true, `("book")` false.
- [ ] Run `npm test` in `tham-tu-tieng-anh/`; expect failures.
- [ ] Implement; run; expect pass. Commit.

### Task 2: Case state rules

**Files:** Create `js/core/state.js`, `tests/state.test.js`.

**Produces:** `TT.state.newCase(C) → S`, `check(S, cond)`, `apply(S, C, step) → boolean changed`, `beatsFor(S, C, thingId) → beat[]`, `finishBeat(S, beat)`, `score(S, ch, wrong, revealed) → stars`, `goals(S, C) → [{text, done, hints}]`, `chapterDone(S, C)`, `recap(S, C) → {story, clues, people, goals, words}`, `rank(S, C) → {title, stars}`, `review(S, C, n) → mcq[]`, `lookup(C, word) → {key, vi, core} | null`.

Scoring: 10 stars first try, 6 after one wrong, 3 after two, 1 if revealed; a challenge id scores once (`chDone`). Hint costs 5 then 10. `lookup` tries the word, its lowercase, then strips `'s`, `s`, `es`, `ies→y`, `ed`, `d`, `ing`, doubled consonant + `ed`/`ing`.

- [ ] Write failing tests on a five-line fixture case: negated and chapter conditions; `apply` of `clue` twice adds once; `score` gives 10/6/3/1 and 0 on repeat; `beatsFor` hides done and unmet beats; `chapterDone` flips when goals met; `recap` lists found clues only; `lookup('locked')` finds `lock`.
- [ ] Run, implement, pass, commit.

### Task 3: Profiles and saving

**Files:** Create `js/core/store.js`, `tests/store.test.js`.

**Produces:** `TT.store.init(storage)`, `available()`, `profiles()`, `createProfile(name, avatar)`, `removeProfile(id)`, `getCase(pid, caseId)`, `putCase(pid, caseId, S)`, `exportProfile(pid) → string`, `importProfile(json) → profile` (throws `Error` with a Vietnamese message), `setting(k)`, `setSetting(k, v)`. Keys `tt_save_v1`, `tt_settings_v1`.

- [ ] Write failing tests with an in-memory storage: round trip survives a fresh `init`; throwing storage → `available()` false and no throw; corrupt JSON → empty profile list, no throw; export omits settings and API key; import of `"{}"`, of `v: 99`, and of non-JSON each throw and leave profiles unchanged; importing a profile whose id exists replaces only that profile.
- [ ] Run, implement, pass, commit.

### Task 4: AI sentence grader client

**Files:** Create `js/core/ai.js`, `tests/ai.test.js`.

**Produces:** `TT.ai.pickModel(names[]) → string` (highest-versioned stable `gemini-*-flash`, never tts/image/live/embedding; fallback `gemini-2.5-flash`), `listModels(key, fetchFn) → Promise<string[]>`, `grade({key, model, task, context, sentence}, fetchFn) → Promise<{ok, corrected, note}>`, `parseReply(text)`. Errors carry `code`: `'key'` (400/401/403), `'network'`, `'bad'`. 15-second timeout.

- [ ] Write failing tests with a fake `fetch`: `pickModel` choices; request goes to `/v1beta/models/<model>:generateContent` with `x-goog-api-key`; a good reply parses; a fenced-JSON reply parses; a 403 rejects with `code 'key'`; a thrown fetch rejects with `'network'`; prose reply rejects with `'bad'`; the request body contains the sentence and no profile data.
- [ ] Run, implement, pass, commit.

### Task 5: Case 1 content

**Files:** Create `cases/case1/data.js`, `tests/content.test.js`.

**Produces:** `TT.cases.case1` per Shared Data Shapes. Story, rooms and scale per spec section 7: 8 rooms, 4 suspects, 2 witnesses plus a mentor, 12–15 clues, 45–60 core words, 6–8 lessons, 60–80 challenges, 5 chapters.

- [ ] Write failing tests: every id referenced by a step, condition, goal, challenge or thing exists; every challenge id is unique; every `mcq` has exactly one `ok`; every `order` answer uses only its own tokens; every `write` has a `model` that `matches` its own `accepted`; every English word in every `say`, doc, statement and challenge resolves through `lookup`; every `say` has a Vietnamese line; counts are within the spec ranges; a simulated player that always answers correctly and takes any available beat reaches `finished` and passes through chapters 1→5 in order; map rows are equal length and every door lands on a walkable tile.
- [ ] Run, write the content, pass, commit.

### Task 6: Art and world

**Files:** Create `js/art/sprites.js`, `js/art/portraits.js`, `cases/case1/art.js`, `js/world/world.js`, `tests/world.test.js`.

**Produces:** `TT.art.tile(ctx, kind, x, y)`, `prop(ctx, p)`, `char(ctx, look, x, y, dir, frame)`, `portrait(look, mood) → svg`, `clue(id) → svg`. `TT.world.create(canvas, C, hooks) → {enter(room, x, y), update(dt, keys), draw(t), near(), pos()}`; hooks `visible(thing)`, `onDoor(door)`. Pure helpers `TT.world.blocked(room, x, y)` and `TT.world.nearest(things, x, y, dir)` are tested in Node.

Tile 64 px, rooms 20×9, play area 1280×576. Walk speed 220 px/s. Interact range 80 px.

- [ ] Write failing tests for `blocked` (wall, prop, bounds) and `nearest` (range, picks closest). Run, implement, pass.
- [ ] Render every room to PNG with Playwright and look at each. Commit.

### Task 7: Dialogue, challenges, notebook

**Files:** Create `js/ui/dialogue.js`, `js/ui/challenges.js`, `js/ui/notebook.js`, `css/game.css`.

**Produces:** `TT.ui.dialogue.say(step) → Promise`, `narrate(vi) → Promise`, `card(html) → Promise`; `TT.ui.challenge.run(ch) → Promise<{wrong, revealed}>`; `TT.ui.notebook.open(page)`. Every answer control carries `data-ok="1"` when correct so the end-to-end test can play.

- [ ] Implement each challenge type with Vietnamese feedback, three-strike reveal, the Vietnamese-marks guard on typed input, and the `write` flow (local match → AI → tile fallback).
- [ ] Verified by Task 9. Commit.

### Task 8: Screens, game loop, autosave

**Files:** Create `js/ui/screens.js`, `js/game.js`, `js/core/audio.js`, `index.html`, `HUONG-DAN.md`.

**Produces:** `TT.game.boot()`. Autosave after every step, room change and every 10 s; `cur` pointer saved so a reopened case resumes at the same step after the recap screen. Settings: mute, API key with "Kiểm tra kết nối", export/import. Chapter end runs the review quiz and the one-time backup reminder.

- [ ] Implement. Verified by Task 9. Commit.

### Task 9: End-to-end over `file://`

**Files:** Create `tests/e2e.js`.

- [ ] Script: open `file://…/index.html`; no console errors; create a profile; walk with real key presses through a door; play the whole case by clicking `data-ok` controls; reload mid-conversation and assert the recap screen, the same step, and unchanged stars; export, wipe storage, import, assert progress; AI path with a routed fake reply for right, wrong, 403 and offline; one deliberate wrong answer shows an explanation and lowers the reward.
- [ ] Run `node tests/e2e.js`; expect `E2E OK`. Fix what it finds. Commit.

### Task 10: Polish and hand-over

- [ ] Screenshot each screen at 1280×720 and 1920×1080; fix layout faults.
- [ ] Re-read every English line for grammar, meaning and grade-6 level.
- [ ] Generate `tu-vung-vu-an-1.md` (word, meaning, lesson list) for teacher review.
- [ ] Zip the folder for download. Commit and push.
