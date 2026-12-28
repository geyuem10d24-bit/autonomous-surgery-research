# Search

## Objective
Discover useful publications with traceable coverage and minimal duplication.

## Required inputs
Use [global rules](../AGENTS.md), [configuration](../config.yaml), question, mode, [index](../index.csv) and relevant [history](../logs/search-history.md). Accept direct submissions for the identity step alone.

## Procedure

### Choose a strategy
Record the strategy and execution mode separately. Combine strategies for a specific question. The requested mode decides where to stop.

| Strategy | Execution focus |
|---|---|
| Daily Discovery | Identify first disclosures and material changes today. Use the daily digest rules. |
| Weekly Discovery | Reconcile daily records with fresh coverage and prioritize the week's distinct contributions. |
| Topic Search | Combine application, technical problem and competing methods. Include contradictory results. |
| Foundational Search | Trace influential predecessors, verifying their role from original work. Label older exceptions. |
| Prior Art Search | Break the proposal into mechanism, setting and claimed difference. Search synonyms, adjacent domains and citation chains. Compare closest matches feature by feature. State dates and gaps. Absence cannot prove novelty. |
| Citation Expansion | Start from specified IDs. Follow references and citing works separately, recording seed, direction, relation and stopping point. |
| Institution Search | Check name variants, author affiliations, lab publications and official repositories. Distinguish affiliation from funding. |
| Venue Search | Check the relevant year, track, proceedings or issue and distinguish workshops from main tracks. |
| Industry Search | Follow official releases, evidence and independent reports using the event rules below. For industry-only tasks omit unrelated paper discovery. |

### Plan coverage before collection
1. Follow [Tracking](tracking.md) for candidate state, due watches, innovation labels and archives. Apply [Industry](industry.md) to company discovery and event updates. Write a bounded plan in history with primary topics, source groups, date windows, queries, per-group budgets and stopping conditions. Use research.boundaries and research.taxonomy. For a digest use the rolling windows below. For historical searches apply time.start_year through time.end_year. Resolve current to the execution date. Use time.context_years only for background.
2. For broad weekly runs scale search.weekly_topic_weights to max_candidates_per_run. Round down and distribute leftover slots by largest fractional remainder, breaking ties in config order. For narrow questions redistribute across relevant topics. Retain multiple tags but charge each raw hit to one primary bucket.
3. Divide slots across complementary sources within buckets. Sample in rounds so the first database cannot consume all capacity. Reassign unused slots after initial coverage, log deficits and rotate missed groups next run. If the cap is too small, state exclusions before starting. Never backfill with irrelevant work.

### Discover and screen

1. Record question, inclusion criteria and exclusions. Apply inclusion switches for preprints, surveys, dataset and benchmark papers. Label justified older foundational exceptions.
2. For historical Update only, start each source at its last successful coverage date for this topic and scope minus update_overlap_days, bounded by the configured start. Without a matching checkpoint use the full period. Also check unresolved items, known preprints and alternate queries for older missed work.
3. Combine primary keywords with synonyms, alternative names, methods, application scenarios and problem terms. Run multiple distinct queries across accessible academic sources. Record actual queries, filters, dates, access failures and last result inspected per source. Distinguish web snippets from direct database access.
4. Sample recent, representative and related-field work, preferred venues and enabled publication types. Follow references backward for foundations and citing papers forward for developments where accessible. Record seeds and direction. Venue and citations are signals only. Include promising recent work with few citations.
5. Stop intake at max_candidates_per_run raw candidates. Give each hit a session-local key. Record original title, all authors and first author, year, venue, type, publication status, DOI, arXiv ID, paper and PDF URLs, official code and dataset links, topic and provenance in the session ledger. Use global missing-value rules.
6. Check identity and apply the version rules below. Assess seven signals: relevance, technical difference, new capability, evidence strength, reusable resources, transfer potential and research opportunity. Name the decisive signal, closest comparison if known and evidence basis (metadata, abstract, figure or prior checked note). Mark preliminary novelty explicitly. Consider reproducibility and contrary results. Do not use a composite score.
7. Record S/A/B/C priority, concise reason and one decision per hit. Select up to max_selected_papers_per_run. Mark undecided overflow pending. Carry selected but unread items in history with session key, source, priority, reason and next action. Revisit priority after Reading or Review. This queue never changes the user's personal reading list.

### Handoff by mode
- Search Only and zero-reading digests stop after discovery registers, history and the requested shortlist or brief. Do not create notes, allocate P IDs, edit the index or conduct full-text reading. Log version alerts for follow-up.
- For Weekly Discovery merge prior daily candidates, the unread queue and new hits by work identity. Recheck sources and screen again. Report carried candidates separately from new raw hits. Old backlog items outside the window stay out of new highlights. Daily and weekly coverage checkpoints are distinct.
- For modes permitting admission, hand selected works to [Reading](reading.md) in priority order, respecting max_deep_reading_per_run and any smaller digest cap. For Update or Full Research follow with [Review](review.md). Only admitted works with sufficient source evidence receive notes and index rows. Keep the rest in the candidate register and history. Honor explicit user overrides for this run.

### Daily and weekly innovation digests

1. Use the requested digest profile or default_frequency for a routine update. Record the local date and time zone. Use today and the preceding days needed to fill the profile. On first use search that window only. Later start at the earlier of the window start and the last matching successful date minus update_overlap_days. Track source and topic separately. Restore unfinished work. Do not lose days after a missed run.
2. Run paper discovery and, when industry.enabled, a separate industry search. Apply max_events_per_run separately from the paper cap. Check watchlist and discovery channels for relevant changes, including small firms when discovery is enabled. Record actual coverage. Rotate sources left out of a bounded plan and report omissions. For a weekly brief include the week's daily records even if already logged.
3. Check first public date, event or revision date and date found separately. Group paper versions by the identity rule below. A company announcement of a paper is supporting provenance only. Register a distinct product or validation event once in the event table and reference its E ID in history using organization, product, milestone, version and event date. Merge syndicated reports, normalize aliases and cross-link related paper IDs or candidate keys. Never put events in the paper index. Check prior sessions before counting. Flag uncertain matches.
4. For each event log primary URL, claim, relevant evidence_types and corroboration with basis. Distinguish demonstration conditions, human involvement and deployment. For regulatory claims check jurisdiction, indication and date in the official record. Never infer clearance or routine use from a demo.
5. Rank by innovation_signals, relevance and evidence. Explain the difference from an identified baseline or label novelty unconfirmed. Separate first disclosures in the window from material revisions and late finds. Suppress unchanged repeats. Include each weekly highlight once regardless of daily mentions. Distinguish weekly coverage from newly indexed works. Never fill a quota.
6. Return an English brief using digest.sections and item_fields, up to max_highlights across both streams. Archive it via [Tracking](tracking.md) and link it under the matching history session when writing is allowed. State if no qualifying changes were found within searched sources. In Update apply max_papers_to_read as the digest cap. Zero means screening only. Finalize with links to admitted notes and identify preliminary items.

### Identity check
Compare within the batch and against the candidate register, index, historical variants and relevant notes in order. Normalize DOI by removing resolver prefixes and case, compare base arXiv IDs retaining revisions, then normalize title case, punctuation and whitespace. Check authors and publication history before merging uncertain matches. With remove_duplicates enabled collapse repeated hits for screening. Even if retained for inspection, never create duplicate notes.

Treat corresponding preprint and published versions as one work. Retain both identifiers and version dates, prefer formal metadata and flag substantive changes for fresh review. Keep distinct follow-ups separate. Queue ambiguous matches for resolution. Unchanged indexed hits are duplicates, changed versions are update candidates. Assign no paper ID here. For discovery runs maintain K records via [Tracking](tracking.md) after identity resolution. Direct submissions may proceed to admission without creating a new K record.

### Version changes
Compare dated versions before recommending action. Record the original and revised source, date, evidence and affected fields. Preserve ID, Added and earlier provenance. Only apply edits in a mode authorizing updates.

| Change | Action |
|---|---|
| Title, affiliations or authors | Confirm identity, correct metadata and preserve previous attribution. |
| Formal acceptance or publication | Check official status and compare content. Update venue, dates and links, moving the note only if the publication year changes. |
| Additional experiments | Re-read affected protocols and results, then review conclusions and limitations. |
| Architecture or training revisions | Reconstruct affected components and diagrams. Recheck dependent results. |
| Changed values or denominators | Recalculate comparisons and check the summary, tables, index and affected reports. |
| Code, weights or data release | Check actual access, version and license. Update resources and reassess reproducibility. |
| Correction or retraction | Verify the primary notice. Surface a prominent dated warning, preserve history and flag affected conclusions and reports. Exclude retracted evidence from positive synthesis. |

Mark materially changed claims Unverified until reviewed. Preserve dated checks on unchanged evidence. When only a version label is accessible, queue comparison without assuming equivalence. Never count a revision as a new paper.

## Quality requirements
- **S** directly addresses objectives and deserves comprehensive reading or reproduction.
- **A** makes an important technical contribution worth a complete note.
- **B** provides useful context worth a concise record.
- **C** adds little relevance or value and is normally excluded.

Priority measures usefulness, separate from scientific quality. Count each raw hit once as duplicate, excluded, selected or pending. Keep selected but unread items in the reading queue, outside the pending screening count.

## Outputs
Reconcile persistent candidate and event IDs with raw hit decisions. Append the candidate ledger, reasons, coverage and continuation details to history. Return a ranked shortlist with links and access caveats.

## Completion criteria
Reconcile counts and record search status. Complete requires finishing the declared bounded plan and screening, with no unresolved coverage interruption. Advance only the matching topic and source success dates for a Complete search through the date actually covered. A downstream reading backlog does not invalidate completed discovery.

## Failure handling
Try other accessible sources and document gaps. Mark Partial for interrupted coverage, unfinished screening or a cap cutting the planned search short, Failed if no search could run. Preserve queries, cursor and outstanding sources. Never advance dates on incomplete searches or describe bounded results as exhaustive.
