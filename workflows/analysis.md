# Analysis

## Scope and inputs
Read [rules](../AGENTS.md), [settings](../config.yaml), [index](../index.csv), selected notes, relevant [history](../logs/search-history.md), [changes](../logs/report-changes.csv) and affected reports. Respect analysis switches. Analysis Only uses local evidence. A separate prior-art search requires an explicit request.

1. State the question, date range, cutoff, eligible IDs, unique work count, verification mix, access gaps and selection bias. Check corrections, versions and retractions first. Exclude retracted results from support and propagate warnings. Keep conflicting versions separate. Never count a review and its included primary trials as independent replications.
2. Choose a full collection, domain or named subset. Read original anchors through notes for material claims. Mark **Evidence** for reported observations, **Inference** for synthesis and **Hypothesis** for proposed explanations. Link each to a relative note and section, table or figure. A verified transcription says nothing about external validity. Keep partial material provisional.
3. Update only relevant outputs below. If there are no records, preserve the empty structure. For sparse records give a scoped description, missing evidence and next checks. Do not infer prevalence or trends from the sampling plan.

## Domain and collaboration maps
Maintain [overview](../reports/overview.md) as a directory. Create reports/domains/<slug>.md using the [domain template](../templates/domain-overview.md) when a topic needs its own synthesis. Use lowercase ASCII words separated by hyphens. Reuse existing slugs and cite the same P ID across domains. Separate a new observation from an established trend. For trends compare dated periods, denominators, coverage changes and contrary cases.

Order by first disclosure and retain publication year. Explain each transition as prior limitation → technical change → measured effect → remaining problem. Label edges Builds on, Extends, Replaces, Combines, Transfers, Improves, Challenges or Validates. Require explicit evidence for lineage, a comparable test for improvement and independent evaluation for validation. Use dated Mermaid diagrams for branching paths with a linked evidence table per edge. Chronology alone establishes no edge.

Maintain [landscape](../reports/research-landscape.md) from affiliation evidence. Resolve aliases and distinguish authors, institutions, labs and funders. Link companies by CompanyID when identified. Count each work once per institution and each coauthorship pair once per work. Mark team identity unknown if only an institution is known. Track new entrants, collaborations, technical focus, resources and recent changes with dates and sources. Avoid global rankings.

## Methods and evidence
Use [comparison](../reports/comparison.md) as the directory and [template](../templates/comparison.md) for reports/comparisons/<slug>.md. Select relevant dimensions. Classify each pair for a specific endpoint before calculating differences.

| Comparability | Decision |
|---|---|
| Directly Comparable | Same task, dataset, split, baseline conditions, protocol, unit, scoring and relevant human roles. Quantify with uncertainty and denominator |
| Partially Comparable | Named differences remain. Compare matched subsets only and qualify conclusions |
| Qualitatively Comparable | Related objective with incompatible conditions. Compare mechanisms only |
| Not Comparable | Different question or outcome. Discuss separately |

Audit architecture, algorithm, training, data volume and quality, supervision, hardware, integration, engineering and scoring changes. Identify what was held fixed. Report controlled ablations, confounders, interactions, external validation and alternatives. Never sum unrelated ablations or infer causal shares. Map benchmark availability, repeated datasets, missing conditions and reproduction barriers. Include failed tasks, negative findings, human corrections, contradictory evidence and unresolved debates alongside gains.

## Transfer and opportunities
1. Use [transfer](../reports/cross-domain-transfer.md) to trace the original problem, analogous medical task, reusable components, required changes, domain mismatch, data, equipment, safety barriers and an initial test. Link contrary examples, prior art and evidence stage. Keep potential transfer hypothetical.
2. Look for recurring limitations, missing tests and opposing results. Use [gap register](../reports/research-gaps.md) and [gap template](../templates/research-gap.md). Merge overlapping questions before allocating G0001 onward. Recheck on new evidence. Never infer novelty from local absence. Record specific prior-art queries to run when authorized.
3. Compare dimensions independently with reasons. No aggregate score or inferred personal preference. Require a baseline, measurable outcome and disconfirming result for proposed experiments. Do not infer clinical readiness.

## Incremental maintenance
- Before updating a note, find references by ID and path in current reports, including linked domains, comparisons, landscape, transfers and gaps. For new notes also match topics and unresolved questions. Queue affected paths in [change log](../logs/report-changes.csv) as Stale. Preserve archived digests and add a dated correction reference when needed.
- Read related notes and challenge each affected claim. Classify as New Evidence, New Direction, Contradiction or Gap Resolution. Append a Current row per refreshed path with the triggering IDs, prior conclusion, revision or unchanged rationale, coverage and session. Latest row per path controls freshness. Missing evidence keeps it Stale with a next step. Use historical rows to trace earlier conclusions.
- Update affected sections and navigation links only. Preserve unrelated findings and protected text. Label subsets. Repair moved links, verify dates, counts, citations, evidence labels, IDs and comparison limits. Log refreshed and outstanding paths, unresolved checks and handoff. Do not report a pending refresh as complete.
