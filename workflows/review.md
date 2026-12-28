# Review

## Objective
Answer three separate questions. Did the note reproduce the source accurately? What conclusions do the experiments support? How strong is the evidence for novelty?

## Required inputs
Use [global rules](../AGENTS.md), review switches in [configuration](../config.yaml), [index](../index.csv), requested notes, cited versions and [history](../logs/search-history.md). Review Only may retrieve original sources and linked resources. Record skipped checks and reasons.

## Procedure

### 1. Check for omissions from source to note
Reopen the cited source using [Reading](reading.md#acquire-the-source). Before relying on the note's interpretation, identify the paper's central question, primary experiment or argument, strongest contrary evidence and scope limits from the source. Inspect discussion, figures, captions, footnotes and relevant appendices.

Compare that outline with the overview, innovation table, diagram and conclusions. Look for omitted adverse outcomes, cherry-picked conditions, missing baselines, excluded trials and differences between abstract and body. Replace a secondary highlight that displaces the main contribution, or explicitly label the gap if the primary result cannot be checked.

### 2. Verify each material item from note to source
Use a working checklist. For each item mark checked, corrected, unresolved, skipped or not applicable and attach the evidence location. Keep only a compact checked-scope summary, corrections and outstanding exceptions in the permanent record.

| Item | Check |
|---|---|
| Identity | Title, authors, affiliations, venue, dates, identifiers, links and actual version cited |
| Task and novelty | Problem, closest comparison, inherited components and claimed changes |
| Method | Each critical diagram edge, model variant, training vs inference, control and human roles |
| Data | Names, sizes, units, collection, split independence, exclusions and possible leakage |
| Experiments | Protocol, conditions, baseline, results, ablations, failures and limitations |
| Resources and references | Verify cited anchors and access to claimed artifacts. Distinguish announcements from releases. |

Correct errors against the source. Never use agreement between the note and its CSV row as verification.

### 3. Audit quantitative claims
- Re-read the original row and column, grouped header, units, legend, caption and footnotes. Check variant, task, split, repetitions, denominator, independent unit and whether higher or lower is better. Keep observations nested within patients, animals or runs distinct.
- Recalculate derived changes from source values. Report absolute change as proposed minus baseline, percentage points for differences of rates expressed in percent, and relative percent as 100 × change / baseline only for a meaningful nonzero baseline. Label calculations, sign, rounding and any alternative convention such as error reduction.
- Distinguish mean, median, SD, SE and confidence intervals. Preserve reported significance, test and comparison. A nonsignificant difference alone cannot establish equivalence. Do not rank incompatible protocols or transfer an ablation result to another model.

### 4. Challenge scientific claims
For each central claim, give a result row or source anchor, the tested scope, a concise reason and one verdict: Supported, Partially Supported, Insufficient Evidence, Contradicted or Not Assessed. Use Not Assessed for missing access. Require affirmative conflicting evidence for Contradicted.

| Claim | Test against the source |
|---|---|
| Autonomous | Which steps require setup, approval, correction, takeover or recovery by a person? |
| Real-time | End-to-end latency and sustained control rate on which hardware and task? |
| Generalizable | Which subjects, tasks, sites or settings were genuinely unseen? |
| Robust | Which perturbations, failure rates and operating ranges were tested? |
| Safe | What hazards, adverse events, safeguards and residual risks were measured? |
| Efficient | Comparable compute, memory, batch size, hardware and baseline? |
| State of the art | Same benchmark, splits, metric and fair contemporary baselines? |
| Clinically applicable | What population and validation stage actually support the claim? |
| Open-source | Are the claimed code, weights, data and licenses accessible and sufficient for the stated use? |

Evaluate representativeness, sample size, metric choice, assumptions, causal support from ablations and deployment barriers. For surveys examine search coverage, selection bias, grouping, classification consistency and synthesis. Separate author limitations, reviewer findings, unresolved concerns and open questions.

### 5. Assess novelty and reproducibility
Use the novelty labels in [Reading](reading.md), pass 2. Distinguish a demonstrated improvement from evidence of priority. Cite the closest comparison and any scoped search. Log missing prior-art checks without launching a new search in Review Only.

Assess code, data, implementation, training configuration, hardware, compute and experimental access. Justify High (essential resources accessible), Medium (manageable gaps), Low (documented major barriers) or Unknown (insufficient information). Never claim reproduction without an actual experiment. Reassess reading priority if the evidence changes its usefulness, recording why.

## Quality requirements
Assign one verification status to the accuracy of the current note only.
- **Verified** requires checks of all material recorded facts against original evidence and resolution of material omissions.
- **Partially Verified** means some facts were checked and material gaps remain.
- **Unverified** means checks are absent or inadequate.

Keep scientific verdicts, novelty evidence and priority independent. Record reviewer type and label same-model self-review explicitly. Never claim independent human verification.

## Outputs
Update affected note sections, source line, Review record, Evidence, metadata, index and history. Record date, version, checked scope, corrections and exact pending items. Keep personal annotations unchanged. Apply LastReviewed only after actual checks.

## Completion criteria
Account for every requested note. Reconcile summary and result context, verification labels, review dates, index fields and links. Log unresolved claims individually and distinguish a completed review attempt from full verification.

## Failure handling
If a source is inaccessible, log the attempt and queue the missing evidence. Preserve valid dated checks on unchanged material. Never carry verification over to changed claims. Flag conflicting versions, avoid unsupported corrections and proceed with accessible works.
