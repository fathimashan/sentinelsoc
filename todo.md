# Project TODO

- [x] Secure Manus OAuth login page with SentinelSOC branding and exact `SOC SYSTEM ONLINE` status indicator
- [x] Dark navy SOC dashboard shell with responsive left sidebar navigation in the requested order
- [x] Empty-state summary cards for all required dashboard metrics
- [x] Drag-and-drop CSV upload with metadata display, file-size guard, and friendly parse errors
- [x] Robust CSV parsing strategy for UTF-8, UTF-8-SIG, Latin-1, and CP1252 with malformed-row handling
- [x] Automatic security-column detection with manual mapping fallback
- [x] Security log preview with search, sorting, filtering, pagination, horizontal scrolling, and column visibility
- [x] Security-event analysis flow with severity classification, transparent risk scores, suspicious findings, and recommendations
- [x] Z-score anomaly detection with configurable 2.0–5.0 threshold and baseline statistics
- [x] Alert triage table with exact Open, In Progress, and Resolved statuses plus investigation detail view
- [x] Dataset-grounded SOC Assistant with rule-based fallback and no fabricated dataset claims
- [x] Reports, System Health, loading states, empty states, error states, and responsive behavior
- [x] Vitest coverage for authentication and analysis logic
- [x] Rendered UI verification at desktop and mobile breakpoints
- [x] Final checkpoint with all completed work marked as done

## Verification follow-ups

- [x] Implement explicit UTF-8-SIG handling and resilient multi-encoding CSV parsing with malformed-row handling
- [x] Add a manual column-mapping fallback interface
- [x] Add sorting, filters, pagination, and column-visibility controls to the log preview
- [x] Add explicit suspicious findings, recommendations, and structured per-alert risk reasons
- [x] Implement real Z-score computation with baseline mean, standard deviation, and POTENTIAL ANOMALY classification
- [x] Build dedicated Reports and System Health views
- [x] Add Vitest coverage for parsing, detection, analysis, anomaly logic, and assistant guardrails
- [x] Save a final checkpoint after the follow-up verification succeeds

## Corrective implementation pass

- [x] Tie per-record anomaly labels to the configurable threshold and show POTENTIAL ANOMALY evidence
- [x] Add preview sorting, structured filters, pagination controls, and column visibility toggles
- [x] Use structured risk reasons in the triage details and show suspicious findings and recommendations
- [x] Add focused Vitest coverage for parsing, detection, analysis, anomaly logic, and assistant guardrails

## Final evidence-view pass

- [x] Render a dedicated POTENTIAL ANOMALY badge in triage and anomaly views
- [x] Add structured filters and column visibility toggles to the preview table
- [x] Render structured risk reasons, suspicious findings, and recommendations
- [x] Add CSV parsing, anomaly-threshold, and assistant non-fabrication tests

## Requested change

- [x] Remove the client-side CSV upload size restriction while preserving CSV type validation and friendly parse errors
- [x] Refine and verify the secure SentinelSOC login page with Manus OAuth branding
- [x] Re-run tests, capture updated login/dashboard verification, and save a new checkpoint

## Detection Logs and Reports repair

- [x] Diagnose and fix garbled security-log display including replacement characters
- [x] Unify CSV encoding detection, BOM handling, delimiter detection, quoted/multiline fields, malformed-row handling, and normalized column mapping
- [x] Preserve readable processed records in a shared data pipeline for dashboard, Detection Logs, and Reports
- [x] Build a meaningful Detection Logs page with SOC fields, search, filtering, sorting, pagination, severity indicators, timestamps, and expandable details
- [x] Add safe CSV export with formula-injection protection
- [x] Add structured JSON export
- [x] Add readable PDF export and printable HTML report
- [x] Improve Reports page with shared analysis summaries and working export controls
- [x] Add verification tests for encoding/parsing, exports, anomaly evidence, and no-fabrication behavior
- [x] Run build/type-check/tests and verify no replacement characters or blank Detection Logs states
- [x] Save a checkpoint after verification

## Final repair verification

- [x] Add explicit severity and status filters to Detection Logs
- [x] Separate printable HTML and PDF export actions with clear behavior
- [x] Add focused export, anomaly-evidence, and assistant guardrail tests
- [x] Verify a problematic uploaded CSV produces readable records without replacement characters
- [x] Save the final repair checkpoint

## Authentication expansion

- [x] Inspect and document the existing Manus OAuth/session architecture before adding auth UI
- [x] Add professional login UI with username/email, password, show/hide, remember-me, forgot-password, sign-up, validation, loading, and error states
- [x] Add signup and password-reset UI without creating a duplicate authentication provider
- [x] Preserve protected dashboard access, session restoration, and sign-out behavior
- [x] Add account information controls consistent with the SentinelSOC header
- [x] Add focused authentication UI/state tests and run regression tests/build
- [x] Verify logged-out, invalid, signup, refresh, protected-route, sign-out, and reset states where supported
- [x] Save an authentication expansion checkpoint

## HMR WebSocket repair

- [x] Diagnose the managed-preview Vite HMR WebSocket connection failure
- [x] Apply a compatible Vite HMR/server configuration fix if required
- [x] Restart and verify the dev server, preview, logs, and type-check
- [x] Save a checkpoint if configuration code changes are made
