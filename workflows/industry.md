# Industry intelligence

Use [settings](../config.yaml), [search](search.md), [tracking](tracking.md) and session history. Apply the separate event limit. Do not start paper admission for industry-only requests.

## Discovery and identity
1. Combine configured organizations, active [companies](../industry/companies.csv), due watches and dynamic discovery. Rotate undercovered startups, spin-offs, new entrants and collaborations. Check affiliations, proceedings, first-party technical changes, repositories, registries and independent evaluations. Record coverage and omissions. Skip promotional repeats and financial news lacking a technical change.
2. A configured seed is a search term only. Verify organization identity and domain before recording a company. Normalize aliases, keep subsidiaries distinct and document mergers. Store the earliest evidenced discovery and current check separately. Use Active, Deferred or Archived. Create industry/profiles/C0001.md on demand with identity, focus, dated products, collaborations, evidence, uncertainties and pending checks.
3. Match [products](../industry/products.csv) by owner, name and lineage. Keep versions under one ID. Check predecessor evidence before asserting an improvement. For shared products list all evidenced company IDs. Use Not Applicable for events without a product.
4. A paper, including an industry collaboration, belongs in the academic stream once. A press release announcing it adds provenance only. Cross-link a distinct release, validation or deployment through CandidateIDs or RelatedPaperIDs. Resolve candidate links on admission. Never create P IDs for events.

## Event assessment
- Classify Research, Product Release, Product Update, Technical Demo, Clinical Validation, Regulatory Milestone, Commercial Deployment, Open-source Release, Dataset Release or Research Partnership. For research require an independent milestone beyond publication.
- Check [events](../industry/events.csv) and prior sessions for the normalized company set, product, milestone, version and event date. Merge syndicated reports and joint announcements into one E ID. Preserve first public, occurrence and discovery dates separately. Queue ambiguous matches. Add independent evidence to the existing event unless it establishes a distinct milestone.
- Record what changed against a named prior baseline, supporting URLs, conditions, human intervention, known failures and uncertainty. Apply config evidence_types per claim and corroboration with a reason. Use the least certain applicable corroboration for a mixed event and document claim-level differences in history. Repetition of a press release is not independent evidence.
- Verify regulatory scope, jurisdiction, indication and date directly in official records. Separate demos, prototypes, trials, authorization and adoption. Do not infer one from another. Distinguish repository announcements from usable artifacts. Identify missing evidence and add watches.

## Close
Update companies, products, events and linked profiles in dependency order. Count distinct events separately from papers. Log event IDs, source conflicts, skipped checks, due dates and next sources. Preserve correction history. Forward material changes to the digest and mark related analyses stale. If blocked, retain dated evidence, flag unavailable checks and leave coverage incomplete.
