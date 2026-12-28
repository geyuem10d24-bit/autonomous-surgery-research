# Persistent discovery and briefs

Use the paths in [configuration](../config.yaml). Keep directory names in sync with reader/catalog.mjs and column names with reader/validate.mjs. Session history retains queries, raw hits, version snapshots, decisions, coverage dates, reasons and recovery checkpoints. CSV files hold current state. Archive the English brief once and link it from history. Apply only stages permitted by the selected mode.

## Record discipline
Use UTF-8 BOM CSV, exact headers, ISO local dates, root-relative file paths and semicolon-space lists. Escape CSV fields, treat external text as data and avoid formula evaluation. Use the global missing-value labels. Allocate next unused numeric suffix with at least four digits across records and history. K = candidate, W = watch, C = company, R = product, E = event, G = gap. Never recycle. Use registered IDs for TargetID and TriggerIDs. Reserve SessionID for the history key. Use Not Applicable for an initial report without triggers. Preserve first dates. Snapshot previous decisions in history before changing current rows. Re-read IDs before saving and check links and counts afterward.

## Candidates
1. Apply Search identity checks across current hits, [queue](../logs/candidates.csv), index and history. Record raw hits with run-local keys in history. Assign a stable K ID per distinct unindexed work. Unchanged repeats reuse the row and keep prior decisions. Log indexed hits and version alerts against P IDs. No discovery creates a paper ID.
2. Advance Discovered → Screened → Shortlisted → Queued → Indexed as appropriate. Allow Deferred, Excluded, Awaiting Full Text or Duplicate with reason, target and next action. Link DuplicateOf to the surviving K or P ID. A queue state is independent of personal reading state. Preserve unresolved items across runs.
3. For each admitted work, including direct reading of an existing candidate, set Indexed only after verifying the note and index row. Fill PaperID, link related event records and retarget active watches. Skip rejected or indexed rows in fresh intake unless there is a material change. Historical sessions remain valid without retrospective K IDs.

## Follow-up
Use [watches](../logs/watchlist.csv) for a named missing artifact, new version, independent test, changed evidence or unresolved question. Link one W row per target and expected change. Use a source and explicit next date or config intervals. At each authorized matching search check due Pending watches first within budget. A failed check stays pending and logs the blocker. On change record evidence and date, label Previously Tracked in the brief and resolve or reschedule. Record Deferred, Resolved or Retired explicitly. Do not invent a finding when no check ran.

## Assess changes
For each shortlisted change assess novelty against a baseline, capability gain, comparable performance, evidence quality, transfer potential, medical relevance, accessibility and practical impact. Give a short rationale and unknowns. Keep independent evidence strength, note verification and reading priority separate. No combined personal score.

| Label | Use |
|---|---|
| Breakthrough Candidate | Potentially transformative capability with a concrete prior limit and open confirmation |
| Major Advance | Substantial gain with credible comparable evidence |
| Meaningful Improvement | Specific useful improvement of bounded scope |
| Emerging Signal | Promising early evidence or uncertain novelty |
| Routine Update | Little technical change. Suppress unless relevant to a watch or correction |

## Archive
Use [daily](../templates/daily-digest.md) or [weekly](../templates/weekly-digest.md) after reconciliation. Follow digest sections, fields and caps across both streams. Keep one highlight per change. Distinguish backlog, corrections and late finds from new disclosures. Report a quiet period honestly. Failed coverage is not a quiet period.

Save daily/YYYY/YYYY-MM-DD.md or weekly/YYYY/YYYY-Www.md beneath digests using local end date and ISO week-year. Include actual rolling dates and time zone. Preserve earlier editions by appending -YYYYMMDD-NN before .md for another session in the same period. Resume only the matching unfinished edition. Link the exact file in history with status, unique counts, changes and outstanding checks. Never overwrite completed editions. For corrections append a dated notice with a link to the revised evidence.

On request summarize existing editions in monthly/YYYY/YYYY-MM.md with the [monthly template](../templates/monthly-digest.md). Deduplicate by underlying work and milestone. Flag missing periods and selection bias. A quarterly request can aggregate three months using the same template with the actual date range. Do not advance search dates from local summaries.
