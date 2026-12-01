# Requirements Traceability

| Requirement | Related feature | Test idea | Implementation | Result |
|---|---|---|---|---|
| FR-1 | Describe disagreement | Check topic and description input | `index.html`; `app.js: saveStep1`; `validation.js: step1` | PASS (static/logic) |
| FR-2 | Select emotions | Check one or more emotions can be selected | `content.js: emotions`; `app.js: renderContent/saveStep2`; `validation.js: step2` | PASS (logic) |
| FR-3 | Guided reflection | Check questions appear | `content.js: questions`; `app.js: renderContent/saveStep3` | PASS (static/logic) |
| FR-4 | Suggested solutions | Check solution options are displayed and vary | `solutions.js: detectTheme/build`; `app.js: renderSuggestions` | PASS (logic scenarios) |
| FR-5 | Compromise | Check exactly one card can be selected | `index.html`; `app.js: saveStep4` | PASS (static/logic) |
| FR-6 | Summary | Check chosen option and summary | `app.js: renderSummary` | PASS (static/logic) |
| NFR-1 | Ordered wizard | One screen, progress, navigation | `index.html`; `app.js: showStep/next/back` | PASS (static) |
| NFR-2 | Performance | Actions show no blocking/network work | all JS; no dependencies | PASS (code review); manual timing pending |
| NFR-3 | Compatibility | Test named browsers / widths | standard HTML/CSS/ES6 | MANUAL DEVICE/BROWSER TEST PENDING |
| NFR-4 | Reliability | Missing values block progress with clear errors | `validation.js`; `app.js: fail` | PASS (logic); screen-reader confirmation pending |
| NFR-5 | Privacy | No personal fields/storage/network | `index.html`; `state.js` | PASS (code review); DevTools verification pending |
| NFR-6 | Maintainability | Separated small files/functions | whole project structure | PASS |
| NFR-7 | Accessibility | Labels, focus, live errors, keyboard, 44px | `index.html`; `styles.css`; `app.js: fail/showStep` | PASS (static); manual keyboard/AT/contrast-tool check pending |
