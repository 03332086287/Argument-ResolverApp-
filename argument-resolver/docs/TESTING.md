# Testing

Legend: `[x]` checked in this build by source/logic test; `[ ]` requires manual browser/device verification.

| ID | Requirement | Steps | Expected result | Result |
|---|---|---|---|---|
| T01 | FR-1–FR-6; US-1–US-5; UC-01–UC-04 | Complete topic, description, emotions, four reflections; choose suggestion; continue. | Full flow reaches summary and chosen compromise appears. | [x] PASS by code-path review; [ ] manual end-to-end |
| T02 | NFR-4 | Leave each required topic, description, emotion group, reflection and compromise empty in turn. | Clear local + summary error, no advance, existing data retained, focus to first problem. | [x] PASS logic/source; [ ] browser focus/announcement |
| T03 | NFR-4 | Enter spaces only into text fields. | Trimmed input is treated as empty. | [x] PASS logic |
| T04 | FR-2 | Select one emotion, several, then deselect. | Multiple selection works; zero blocks Next. | [x] PASS source/logic; [ ] manual interaction |
| T05 | FR-4 | Scenario A: “budget”, Anxious. Scenario B: “cleaning chores”, Tired. | Ranked suggestions differ by theme/emotion scoring, with at least three options. | [x] PASS rule-engine review |
| T06 | NFR-1 / retention | Enter data, go Back/Next; then Start over. | Back keeps in-memory values; Start over clears all and returns to Welcome. | [x] PASS code-path review; [ ] manual interaction |
| T07 | NFR-5 | Inspect source/DevTools storage, cookies, Network; inspect fields. | No network request, cookies, browser storage or personal-data fields. | [x] PASS source review; [ ] DevTools network/storage confirmation |
| T08 | NFR-7 | Keyboard-only flow; inspect labels/focus/live errors; run contrast checker. | Entire flow operable; focus visible; labels present; errors announced; AA contrast. | [x] static structure; [ ] keyboard, screen reader and contrast-tool verification |
| T09 | NFR-3 / SRS 10.1 | Test ~360, 768, 1280 px; Chrome, Edge, Firefox, Safari desktop; Chrome Android; Safari iOS. | No horizontal scrolling; readable and usable. | [x] responsive CSS review; [ ] real-browser/device matrix |
| T10 | NFR-2 | Use all actions during normal flow. | No noticeable delay. | [x] no network/blocking work; [ ] subjective browser check |
| T11 | Section 6 | Read content and generated suggestions. | Neutral/non-blaming; no winner, therapy claim or resolution guarantee. | [x] PASS content review |

## Logic checks run
- Confirmed expected file structure and script order.
- Confirmed no references to `fetch`, `XMLHttpRequest`, `localStorage`, `sessionStorage`, cookies, external URLs or third-party assets.
- Confirmed the rule engine always selects four suggestions when template data is present and varies scoring by detected theme/emotion family.

## Team hand-test checklist
Use a real browser to complete every `[ ]` item above. Record browser/version/device, date, tester, observed result and any correction before Final review.
