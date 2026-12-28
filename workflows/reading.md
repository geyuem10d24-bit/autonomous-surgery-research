# Reading

## Objective
Understand a paper deeply enough to explain its central contribution, mechanism, evidence and limits in a short English note.

## Required inputs
Use [global rules](../AGENTS.md), [configuration](../config.yaml), [index](../index.csv), [template](../templates/paper.md) and relevant [history](../logs/search-history.md). Accept selected candidates, IDs, DOIs, URLs or local files. Apply the [Search identity check](search.md#identity-check) before allocating an ID. Do not start unrelated discovery.

## Procedure

### Choose scope
Record requested reading_depth and output_detail separately. Task overrides apply to this run only. Respect search.max_deep_reading_per_run and any lower digest cap.

| Depth | Work required |
|---|---|
| scan | Abstract, stated contributions and available headline evidence. Discovery stays in the ledger. Only an explicit reading request can create a scan-level note. |
| standard | All four passes over the main sections, key figures, data and core experiments. |
| deep | All four passes over the complete paper, including integral appendices, plus relevant supplementary material. |
| reproduction | Deep plus implementation, dependencies, resources and missing steps. This is a feasibility assessment unless experiments were separately requested and executed. |

Priority guides ordering and emphasis. Give S papers extra technical checks, cover applicable fields for A, compress B to essentials and normally exclude C. Never silently downgrade requested depth to meet length or volume limits.

### Acquire the source
1. Check a supplied PDF and matching copies in reading.local_pdf_dir first. Verify title, authors, identifiers, version, page continuity and legibility. A filename is not proof of identity. Use `local-pdfs/P0001.pdf` or versioned names such as `P0001-v2.pdf` for authorized local copies. Preserve originals, do not overwrite files or commit PDFs. No local copy is required.
2. Seek the publisher version, official proceedings, open full text (arXiv or PMC), author or lab pages, institutional archives, then official project material. If blocked, try accessible alternatives. Record version-specific URLs, failures and sections available. Use the requested version for its claims and formal metadata for citation. Keep version differences visible.
3. Use a readable primary abstract or selected original passages as a fallback. Search snippets alone cannot support a note. Use the same version for each claim and its evidence. Do not silently combine tables or diagrams from different revisions.

### Pass 1 — Map the paper
Read the title, abstract, introduction, main figure captions and conclusion where available. Identify the task, significance, prior limitation, assumptions, proposed solution, claimed novelty and primary outcome. Treat these as provisional. For a scan, limit later passes to available evidence and mark gaps.

### Pass 2 — Reconstruct the method
- Read prior work, preliminaries, method, algorithms, architecture, equations and implementation. For each decisive component trace input → representation → transformation → output → consumer. Recheck unexplained transitions, missing units, train/test differences and feedback paths. Leave unresolved edges out of the diagram.
- For models check pretraining, fine-tuning, representations, objective, optimization and decoding. For robots trace sensors, state, policy, action, timing, feedback, autonomy and human intervention. Capture decisive hardware and software settings per configuration. Define symbols for essential equations only.
- For each of one to three main contributions identify inherited components, closest documented predecessor, exact change, proposed mechanism and supporting test. Use the template innovation types. Distinguish model reuse from changes in integration, data or application. A citation alone cannot establish lineage.
- Use **Author-claimed novelty** for claims alone, **Documented technical difference** for a specific supported comparison, and **Externally corroborated novelty** only with a linked, scoped prior-art investigation. State its limits. Never infer global priority from a local absence. Queue unresolved comparisons for [Search](search.md) when appropriate.

### Pass 3 — Inspect the evidence
1. Inspect the original rendered architecture, key tables, experimental images, plots and failure panels where available. Check arrows, legend, axes, units, uncertainty, grouped headers, boldface criteria, variants, captions and footnotes. Record figure/table numbers and inspection method. Label text-only or caption-only evidence. Never invent unreadable values or infer a link from visual proximity.
2. Apply dataset settings. Record sources, access, acquisition, annotation, preprocessing, augmentation, split strategy, overlap and external validation. Separate samples, patients, procedures, videos, frames, demonstrations and trials. State the independent unit and keep counts in their original units.
3. Apply experimental settings and relevant research.evaluation_dimensions. For each key comparison retain method variant, dataset and split, task, environment, hardware, baseline, repetitions, metric, direction, units, uncertainty and significance. Check ablations, robustness, generalization and negative results. Attach section, table, figure or appendix anchors. Keep reported and derived values distinct.
4. For reviews trace corpus selection, categories and synthesis instead of imposing model-training fields. For datasets or benchmarks trace collection, splits and protocols. For nonexperimental claims identify the argument and cited support.
5. For reading.check_official_resources priorities, reproduction depth or explicit requests, inspect relevant official project pages, repository README, training and inference code availability, weights, dataset access, license, hardware requirements, supplements and demos. Check others as needed. Separate accessible artifacts from promises. Record blocked or skipped checks. Do not install, execute code or download large resources as part of reading.

### Pass 4 — Write for rapid reading
- Keep the source open. Copy each value, unit, denominator and condition from its table, figure or passage, never from the abstract alone, memory or a summary.
- Select the result that answers the main research question. Include its condition and decisive limitation. If only a secondary result is accessible, label it and flag the missing primary outcome.
- Follow the 12 [template](../templates/paper.md) headings in order. Keep the source line and four bold overview labels with line breaks, around 50 words total. Show concrete input → change → output. No reading recommendation. Priority stays in metadata.
- Use one compact fenced Mermaid graph with intermediate labels, distinguishing reused and proposed components. Cite the source. Separate training and inference only when needed. Draw documented feedback only. For reviews show screening or classification. If evidence cannot support a graph, state why.
- Innovation states the change, lineage identifies its origin, Method explains the mechanism. Use short phrases, narrow tables, relative links to existing notes and dollar-delimited LaTeX. Remove drafting comments except protected markers. Keep styles out of notes. Include supported reuse ideas and clearly labeled hypotheses only. Reserve scientific verdicts for [Review](review.md).

## Quality requirements
Brief retains only essential facts. Concise uses default_summary_length in length_unit as a soft narrative target. Detailed adds technical specifics. Comprehensive adds reproducibility evidence and exceptions. Preserve important units, context, uncertainty and anchors at all lengths. Never pad a note.

## Outputs
For each admitted work update one note, its exact NotePath and one 37-column index row, then name its paper ID in a history checkpoint. Do this before opening the next work. Set new or materially changed extractions to Unverified and unassessed reproducibility to Unknown. Keep prior dated findings, personal text and annotations. Hand off version, primary claims, evidence locations, unresolved discrepancies and remaining checks in history.

## Completion criteria
Check identity, paths, template and index agreement, protected text and actual coverage. Full Text requires reading the complete work. Partial Text covers selected or inaccessible portions. Abstract Only permits only abstract-supported claims. Log missing separate supplements or visual checks independently. Record the achieved passes and whether the requested depth was met.

## Failure handling
If identity, year or readable primary evidence is missing, log pending without creating a note. For incomplete requested depth mark Reading Partial and queue the exact missing version, page, figure or resource. Preserve stronger prior evidence, use global missing-value rules and continue other works. Resume at the first gap without repeating completed checks unless the version changed.
