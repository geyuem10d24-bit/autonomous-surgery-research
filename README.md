# Surgical Intelligence

A research agent and local reading portal for autonomous surgery, medical robotics, computer vision, large language models (LLMs), and vision-language-action (VLA) models. Follow new work, read papers against the original evidence, compare methods, and track product developments alongside academic research.

**Give tasks to Claude Code, Codex or another coding agent. Read the results in the portal.** The repository stores instructions and research records. Searches and updates run on request. There is no background scheduler.

[Daily use and prompts](#1-daily-use-and-prompts) · [Open results](#open-and-use-the-results) · [Run on a Mac](#run-on-a-mac) · [Prompt catalog](#prompt-catalog) · [Workflow](#2-how-the-agent-works) · [File reference](#3-file-reference-and-customization) · [Maintenance](#4-maintenance-and-troubleshooting)

**Project status** · Public beta candidate · 0.1.0-beta.1 · Local-first · [MIT](LICENSE) · [Changelog](CHANGELOG.md) · [Contribute](CONTRIBUTING.md) · [Cite](CITATION.cff)

| Discover | Verify | Synthesize |
|---|---|---|
| Daily research and industry briefs with a persistent candidate queue | Evidence-linked notes, version checks and reproducibility reviews | Technical comparisons, transfer hypotheses and testable questions |

![Clean installation with an empty library and navigation to research reports](docs/images/home.png)

<details>
<summary>Preview the paper reader with a fictional interface example</summary>

![Temporary browser fixture showing a note, diagram and personal reading controls](docs/images/reader.png)

No papers, briefs, past sessions or user annotations are bundled. Screenshots of the reading view use temporary test data.

</details>

## 1. Daily use and prompts

### Start here

Download and extract the repository or clone it with Git. The portal runs on your machine. Research tasks require an agent with access to this folder. Mac users can follow [Run on a Mac](#run-on-a-mac) from download to first launch.

```sh
git clone https://github.com/geyuem10d24-bit/autonomous-surgery-research.git
cd autonomous-surgery-research
```

1. Open the repository folder itself, the one containing [AGENTS.md](AGENTS.md), in Claude Code, Codex or [another agent](#agent-setup). Accept the prompt to trust the folder so the workflow checks can run. In Codex also open `/hooks` and trust the listed hooks. Use a session with workspace write access for saved results and web access for discovery. You can work with existing notes offline.
2. Paste a request into the **agent chat**. English and Chinese prompts both work. Research outputs default to English and preserve original titles and names.
3. Read the completion message for links, coverage and unfinished checks. Open the files directly or use the [local portal](#open-and-use-the-results). If it is already open, click **↻** to reload the files.

**First run** · The distributed library starts empty. Run a discovery task, select a candidate and request Read and Review. After the first successful admission, refresh the portal and open the new P ID.

**Most mornings**, send this request. It keeps the reading queue separate from your formal library.

> Run today's daily discovery for autonomous surgery, medical AI and vision-language-action models. Include meaningful industry developments, check due watches and archive a concise English brief. Return the brief link and candidate IDs. Stop after screening.

Open **Brief archive → Daily**. Pick a candidate from **Discovery queue → Candidates**. To add it to the library, replace the bracketed text with its actual ID.

> Read and review [candidate ID] in depth. Check the main experiment, model variants and failure cases. Save a concise English note, sync the index and give me the paper ID.

**Once a week**, use this prompt even if you skipped the daily runs.

> Run a weekly update covering the last seven local calendar days. Merge daily discoveries with new searches, remove duplicates, review up to three papers and refresh affected reports. Archive the weekly brief and link the new or revised notes.

| Default run | Coverage | Maximum highlights across papers and industry | Formal reading | Where to look |
|---|---|---|---|---|
| Daily | Today in local time | 5 | 0 papers | [Daily editions](digests/daily/) and [candidates](logs/candidates.csv) |
| Weekly | Today and the previous six days | 10 | Up to 3 papers | [Weekly editions](digests/weekly/), [notes](papers/) and [reports](reports/) |
| Monthly or quarterly retrospective | Requested period | Based on available editions | Local synthesis | [Monthly archive](digests/monthly/) for monthly reports, or the path returned for a quarter |

These are ceilings. A quiet day can produce zero highlights. If coverage was interrupted, check [session history](logs/search-history.md) before interpreting an empty result.

### Agent setup

[AGENTS.md](AGENTS.md) holds the rules for every agent. Install Node.js so the checks can run. They need no other packages.

| Agent | How it receives the rules | What is checked automatically |
|---|---|---|
| Claude Code | [CLAUDE.md](CLAUDE.md) imports AGENTS.md | [Hooks](.claude/settings.json) at the start, after each change and at the end |
| Codex | Reads AGENTS.md directly | [Hooks](.codex/hooks.json) at the start, after each change and at the end, once trusted in `/hooks` |
| Gemini CLI | [GEMINI.md](GEMINI.md) imports AGENTS.md | Nothing locally. The agent is told to run the validator |
| Cursor | Reads AGENTS.md directly | Nothing locally. The agent is told to run the validator |
| GitHub Copilot | [Copilot instructions](.github/copilot-instructions.md) and AGENTS.md | Nothing locally. The agent is told to run the validator |

- **Start.** The agent is told to read the rules, the configuration and the matching workflows. The reminder repeats after a context compaction.
- **After each change.** Two unfinished papers at once trigger a correction. Each paper needs its note, index row and checkpoint before the next one.
- **End.** A failed [validation](reader/validate.mjs) sends the agent back to work once. If the problem remains, you see a warning.
- **On GitHub.** The [library check](.github/workflows/library-check.yml) validates every push and pull request, whichever agent or person made the change. Forks may need Actions enabled first.

These checks cover structure, identity and record keeping. They cannot prove that an agent read a paper or copied a number correctly. A completion message should start with the mode, the workflow files read and the validation result. If it does not, send this request.

> Read AGENTS.md and the matching workflows in full, compare your last run with them and correct every step you skipped.

### Run on a Mac

The project has two launchers that open the same portal. On a Mac use **Open Reader.command**. `Open Reader.cmd` is for Windows only. Steps 1 to 4 are needed once.

**1. Download the library.** On the GitHub page of this repository choose **Code → Download ZIP** and double-click the ZIP to extract it. The folder name ends in `-main`. Move it where you want to keep it. If you use Git, you can clone the repository instead.

**2. Install Node.js.** The portal needs it to run on your Mac.

1. Open the [Node.js download page](https://nodejs.org/en/download) and keep the version marked **LTS**.
2. Go to **Or get a prebuilt Node.js for macOS**. Select **ARM64** for an Apple M-series chip or **x64** for an Intel processor. **Apple menu → About This Mac** shows which one you have.
3. Click **macOS Installer (.pkg)**. You can ignore the `nvm` commands and the Standalone Binary on that page.
4. Open the downloaded file, follow the installer and enter your Mac password when asked.

**3. Allow the launcher.** Double-click **Open Reader.command**. After a ZIP download macOS shows **"Open Reader.command" Not Opened** and says that Apple could not verify it. The launcher is a plain text script without a paid Apple developer signature, so this message is expected. Allow it only if you downloaded it from this repository. You can read it in a text editor first.

1. Click **Done**. Do not click **Move to Trash**.
2. Open **System Settings → Privacy & Security** and scroll down to **Security**.
3. Next to the message about Open Reader.command click **Open Anyway**. If the button is missing, double-click the launcher again and return to this page.
4. Confirm with **Open Anyway** and your Mac password or Touch ID.

A copy obtained with `git clone` normally opens without this message. You do not need to turn off any macOS security setting.

**4. Wait for the first launch.** A Terminal window opens. If macOS asks whether Terminal may access the folder, allow it. The launcher downloads the portal dependencies, which needs a network connection, and then prints an address such as:

```text
Paper reader: http://127.0.0.1:4173
```

The browser opens this page. If it does not, copy the address from Terminal into the browser. An empty library is normal until papers have been added.

**5. Use it every day.** Double-click **Open Reader.command**. Keep the Terminal window open while you read. To stop, press Control+C in that window and close it.

| What you see on the Mac | What to do |
|---|---|
| "Open Reader.command" Not Opened | Follow step 3. A newly downloaded ZIP may need it again. |
| Node.js was not found | Complete step 2, close the Terminal window and double-click the launcher again. |
| The reader dependencies could not be installed | Check the network connection and double-click the launcher again. |
| The file could not be executed because of access privileges | Open Terminal, type `cd` and a space, drag the project folder into the window and press Return. Run `chmod +x "Open Reader.command"` and double-click the launcher again. |
| Open Reader.cmd opens as text or does nothing | It is the Windows launcher. Use Open Reader.command. |
| `reader/index.html` shows no papers | Do not open it directly. The portal must be started with the launcher. |

If the launcher still does not work, open Terminal in the project folder as described above and use the [terminal commands](#open-and-use-the-results).

### Open and use the results

**Windows.** Install Node.js with npm for the portal. Double-click [Open Reader.cmd](Open%20Reader.cmd) in the project root. The first launch needs network access to install missing runtime dependencies. Keep the terminal open. If the browser does not open, visit the address printed there. Stop the service with Ctrl+C in its terminal.

**macOS.** Double-click [Open Reader.command](Open%20Reader.command) in the project root. The first launch needs the one-time steps in [Run on a Mac](#run-on-a-mac).

**Any system, from a terminal.** Run these commands from the repository root. After installation, only the second command is needed to start the server.

```sh
npm --prefix reader ci --omit=dev --ignore-scripts
npm --prefix reader start
```

**Address.** The portal uses `http://127.0.0.1:4173/`. If another library or program already uses that port, it tries the next ones up to 4182 and prints the address it chose. Each library copy gets its own address, so use the one from its own terminal. Launching the same copy twice opens the running portal. To fix the port, set `READER_PORT` before starting. A fixed port is never changed.

**Without the portal.** Open Markdown files directly. In VS Code, open the repository folder and run `Markdown: Open Preview` from the Command Palette. The portal renders diagrams and math. The [illustrated Chinese guide](reader/guide.html) also opens directly from disk. The portal itself needs the local server.

Use the menu beside **Surgical Intelligence** to switch views. The menu label changes to the current page title.

| Portal view | What to do there | Files behind it |
|---|---|---|
| Research home | Open the latest brief or a recently added paper. | [Digests](digests/) and [index](index.csv) |
| Paper library | Search the left sidebar by ID, title, author or organization. Click a match to open the note. | `papers/YYYY/Pxxxx.md` |
| Verified notes | Limit the list to notes checked against primary evidence. | [Index](index.csv), Verification field |
| Brief archive | Choose Daily, Weekly or Monthly and open a dated edition. | [Digests](digests/) |
| Research domains | Start with Synthesis, then follow a topic, comparison or G ID. | [Reports](reports/) |
| Industry intelligence | Find a company ID, then filter products and events by that ID. Expand rows for sources. | [Industry registers](industry/) |
| Discovery queue | Inspect candidates, watch dates and report changes. Use the filter above each register. | [Logs](logs/) |
| Personal reading | Revisit favorites, reading history and items marked for reading or reproduction. | Local `personal-reading.csv` |

**Try a complete reading path.** Open Paper library, select a paper, use the outline to jump to Evidence and match its anchor to the primary source. Click **To read**, wait for **Saved locally** and open Personal reading. Click the highlighted button again to remove it.

- **Search** filters the local index in the left sidebar. Filters combine, so use **Clear filters** if a paper disappears. On narrow screens, open the sidebar with **☰**. **Aa** changes text size and **☾** toggles the theme.
- **Unread**, **Skimmed**, **Read** and **Deep Read** are manual states. **My priority**, **Favorite**, **To read** and **To reproduce** are independent. Opening a note leaves the state unchanged. Marking a paper for reproduction only adds a flag.
- **Personal Notes** are editable in the Markdown file. Write between the two comment markers in section 12. Keep both markers intact.

### Prompt catalog

Use natural language. Mode names make the stopping point explicit. Replace bracketed placeholders with actual IDs, dates, topics or paths. To override a default once, add *for this run only*. To inspect without writing, add *return the answer in chat only and leave all files unchanged*.

#### Discover papers and track developments

| Task | Copy into the agent chat | Result |
|---|---|---|
| Topic Search | Search Only. Find up to ten papers on tissue tracking under occlusion. Include negative results and rank by relevance. | [Candidates](logs/candidates.csv) and a shortlist |
| Foundational Search | Trace the foundational work behind motion-aware surgical planning. Include influential papers before 2022 and explain each exception. Stop at a shortlist. | Candidates and lineage evidence in [history](logs/search-history.md) |
| Citation Expansion | Start from [paper ID]. Search one hop backward and forward, with up to five works per direction. Keep the directions separate. | Candidates and citation paths |
| Institution Search | Find surgical robotics work from Johns Hopkins and its collaborators. Check author affiliations and separate funders. Search only. | Candidates and affiliation evidence |
| Venue Search | Search the 2025 MICCAI proceedings for surgical scene understanding. Separate main-track papers and workshops. | Candidates and venue coverage |
| Prior Art Search | Search for prior work on percentile action bins and rare motion errors. Compare the closest methods and list unresolved differences. Stop before admission. | Linked shortlist and [search record](logs/search-history.md) |
| Industry Search | Track surgical robotics product changes over the last seven days. Check startups and established firms. Separate demonstrations, validation and deployment. Skip paper admission. | [Companies](industry/companies.csv), [products](industry/products.csv) and [events](industry/events.csv) |
| Follow an artifact | Track the release of [specific artifact] for [paper ID] at [official URL]. Record what is missing and the next check date. | [Watchlist](logs/watchlist.csv) |
| Recheck watches | Check due watches for [topic]. Verify changes against primary sources and report outstanding items. | Watch status and session record |
| Historical backfill | Update the library with surgical robot learning papers from 2022 through 2024. Screen up to 20 candidates and deep-read at most two. | Candidates, selected notes and affected reports |
| Retrospective | Summarize last month's saved briefs. Deduplicate repeated work, identify missing weeks and archive the result. Use local records only. | [Monthly digest](digests/monthly/) |

#### Read, verify and maintain the library

| Task | Copy into the agent chat | Result |
|---|---|---|
| Full Research | Investigate deformation compensation in autonomous suturing. Screen up to eight candidates, read and review up to two, then compare their methods and limitations. | Search records, [notes](papers/), [index](index.csv) and [reports](reports/) |
| Reading Only | Read [DOI, URL, candidate ID or local PDF path] at standard depth. Write a concise note and stop before review. | Note and index. New claims remain unverified |
| Read and Review | Deep-read [source]. Verify primary results, ablations and data splits. Reuse the existing paper ID if present. | Reviewed note, index and evidence anchors |
| Review Only | Recheck [paper ID] against its cited version. Audit trial counts, scoring and model variants. List corrections and unresolved claims. | Updated note, index and review record |
| Reproduction feasibility | Read and review [paper] at reproduction depth. Inventory dependencies, data access, compute and missing steps. Do not run the experiment. | Feasibility assessment in the note |
| Version or correction check | Check [paper ID] for a revised preprint, formal publication or correction. Compare changed claims and flag affected reports. | Version history, updated records where justified and [report status](logs/report-changes.csv) |
| Resume | Resume [session ID] from the first unfinished checkpoint. Keep the original limits and stop at the original endpoint. | Continuation in [history](logs/search-history.md) and the original outputs |
| Read-only audit | Check IDs, paths, DOI and arXiv duplicates, verification labels, links and personal note markers. Report issues in chat without editing files or searching online. | Chat findings only |

#### Analyze the collection and develop research questions

| Task | Copy into the agent chat | Result |
|---|---|---|
| Analysis Only | Use [selected paper IDs] to explain who plans, executes and corrects actions. Use local evidence only. | [Overview](reports/overview.md) |
| Technical evolution | Using local VLA notes, map technical lineage by first disclosure. Cite each relationship and flag gaps in coverage. | [Domain reports](reports/domains/) |
| Method and benchmark comparison | Compare the selected local papers on inputs, training, data, human intervention and failure recovery. Identify which endpoints can be ranked. | [Comparison](reports/comparison.md) and [topic comparisons](reports/comparisons/) |
| Research groups | Map teams and institutional collaborations from the local notes. Count each paper once per institution and document uncertain affiliations. | [Research landscape](reports/research-landscape.md) |
| Cross-domain transfer | Identify components of general robot policies that might transfer to surgical robotics. Include contrary evidence and a minimum offline test. Use local notes only. | [Transfer report](reports/cross-domain-transfer.md) |
| Research Gap Exploration | Identify unresolved problems in the local notes. For each, propose a baseline, measurable outcome and disconfirming result. Do not search externally. | [Gap register](reports/research-gaps.md) and individual [question files](reports/research-gaps/) |
| Check a proposed gap | Run a targeted external prior-art search for [gap ID]. Compare the closest studies and update the question's status. Keep unreviewed candidates separate. | Gap history, candidates and search evidence |
| Incremental refresh | Use local evidence to refresh only reports affected by [paper ID]. Record what changed and preserve unrelated conclusions. | Affected reports and [change log](logs/report-changes.csv) |

## 2. How the agent works

A **mode** determines how far the agent goes. A **search strategy** determines where it looks. For instance, a venue search can end with a shortlist or continue through reading, review and analysis. The [routing rules](AGENTS.md) define nine modes, including Full Research and Resume.

```mermaid
flowchart TD
    A[Request and run limits] --> S[Search and identity checks]
    S --> K[Screen and record candidates]
    S --> I[Verify industry milestones]
    K -->|Selected for admission| R[Read original work]
    R --> N[Paper note and index]
    N --> V[Review against source]
    V -->|Correct and synchronize| N
    V --> L[Analyze affected findings]
    I --> E[Company, product and event records]
    K --> D[Daily or weekly brief]
    E --> D
    L --> T[Reports and research questions]
    T -->|Weekly synthesis| D
    D --> H[Local portal]
    T --> H
    N --> H
    E --> H
```

### From request to record

1. **Set scope.** Read configuration, the index and relevant checkpoints. Record the mode, time window, sources, limits and intended endpoint. Direct submissions begin with an identity check. Analysis Only starts with the local collection.
2. **Discover and deduplicate.** Compare DOI, base arXiv ID, title, authors and publication history. Merge versions of one work. A new candidate receives a K ID. Search Only stops at discovery records and the requested shortlist or brief.
3. **Read selected work.** Check supplied or local PDFs before remote sources. Map the question, reconstruct the method, inspect figures and experiments, then write the note. Admission requires a confirmed identity, year and readable evidence. Allocate one permanent P ID and synchronize the note with its index row. Reading Only stops here.
4. **Review in both directions.** Check the source for omitted findings, then trace claims back to the source. Recalculate differences, check denominators and separate model variants. Record corrections, access gaps and reviewer type. Review Only can revisit an existing note. Read and Review ends before cross-paper synthesis.
5. **Analyze.** Compare compatible endpoints, attribute improvements cautiously and retain negative evidence. Link conclusions to notes and original evidence locations. Mark affected reports **Stale** until refreshed. The portal displays **Review pending** for those reports. Research Gap Exploration uses local evidence unless you request a targeted search.
6. **Reconcile and publish locally.** Record distinct works, duplicate decisions, coverage limits and next steps. Update the affected reports and archive requested briefs. Search and task completion are tracked separately. Resume follows the original scope.

### What an update counts

- **Academic work.** A preprint, publication and company announcement about the same paper share one research identity. A revised edition keeps the P ID even if the year and note path change.
- **Industry milestones.** A distinct product release, validation result or deployment can have its own E ID linked to the paper. The agent records company claims and independent corroboration separately. A demonstration alone cannot establish regulatory authorization or adoption.
- **Time.** First disclosure, event date and discovery date can differ. The first digest uses its requested window. Later searches check back 14 days from the last successful coverage for each matching source and topic, reaching further back when a run was missed. Incomplete searches do not advance coverage dates.
- **Archives.** Daily files use `digests/daily/YYYY/YYYY-MM-DD.md`. Weekly files use `digests/weekly/YYYY/YYYY-Www.md` with the ISO week-year of the end date. The window still rolls over seven days. Monthly files use `digests/monthly/YYYY/YYYY-MM.md`. A new session in the same period adds a suffix to preserve earlier editions.

### How to interpret the evidence

| Label | Meaning |
|---|---|
| Full Text, Partial Text, Abstract Only | How much of the cited work the agent actually read. A request for deep reading can still end with partial access. |
| Verified, Partially Verified, Unverified | How thoroughly the note was checked against the source. Verification does not establish scientific validity, independent replication or clinical readiness. |
| S, A, B, C | Research priority, from direct relevance through important contributions and background to low-priority items. Your personal priority is separate. |
| Evidence, Inference, Hypothesis | A source observation, a synthesis of observations, or a proposition still to test. A gap marked Identified has no implied novelty guarantee. |
| Directly Comparable, Partially Comparable, Qualitatively Comparable, Not Comparable | Whether to quantify a difference, restrict it to matched conditions, compare mechanisms only or discuss results separately. |

Source coverage depends on access. Check the original work for decisions that depend on a specific result. The agent records same-model self-review where applicable. Human review and independent validation remain separate steps.

## 3. File reference and customization

Start with [config.yaml](config.yaml) for lasting preferences. Use a prompt for one-off changes. Edit a workflow to change **how the agent works**, a template to change **what future outputs contain**, or a stylesheet to change **how existing content looks**.

[Settings](#settings-and-rules) · [Workflows and templates](#workflows-and-templates) · [Research records](#research-records) · [Portal code](#portal-and-development-files)

### Settings and rules

| File or section | What it controls and what to change |
|---|---|
| [README.md](README.md) | User instructions. Update examples and links when behavior or paths change. |
| [AGENTS.md](AGENTS.md) | Mode routing, evidence rules, record identity, protected notes and completion reporting. Edit when changing behavior across workflows. |
| [CLAUDE.md](CLAUDE.md), [GEMINI.md](GEMINI.md) and [Copilot instructions](.github/copilot-instructions.md) | Entry points that lead other agents to AGENTS.md. Change rules in AGENTS.md only. |
| [.claude/settings.json](.claude/settings.json) and [.codex/hooks.json](.codex/hooks.json) | Hooks that run [reader/agent-hook.mjs](reader/agent-hook.mjs). Codex asks for trust again after an edit. |
| [config.yaml](config.yaml) → `research`, `time` | Change the domain, objectives, boundaries, keywords, exclusions, taxonomy and evaluation dimensions. Historical searches default to 2022 through the current year. Disable foundational exceptions for a strict window. |
| `search` | Adjust sources, preferred venues, topic weights, overlap and workload. Defaults allow 50 raw candidates, 10 selections and 5 deep reads per run, subject to lower digest limits. |
| `digest` | Set daily or weekly defaults, windows, highlight limits, formal reading caps, innovation signals and brief fields. Frequency selects a profile when you ask for an update. |
| `industry`, `tracking` | Edit company seeds, dynamic discovery channels, evidence types and the separate event cap of 20. Follow-up defaults are 7 days for active items and 30 days for deferred items. Checks run during eligible searches. |
| `reading`, `review`, `analysis`, `output` | Choose depth, length, verification checks, synthesis options and output language. Preserve field names and YAML indentation. |

**Depth and length are independent.** Choose `scan` for headline evidence, `standard` for core sections, `deep` for the full paper and integral appendices, or `reproduction` for implementation feasibility. Choose `brief`, `concise`, `detailed` or `comprehensive` for the written result. Defaults are `deep` and `concise`. The 300-word setting is a guide for the summary. Reproduction depth by itself does not run experiments.

### Workflows and templates

| File | Edit when you want to change |
|---|---|
| [workflows/search.md](workflows/search.md) | Discovery strategies, query budgets, screening, version handling and stopping conditions. |
| [workflows/reading.md](workflows/reading.md) | Source acquisition, reading passes, figure inspection and evidence extraction. |
| [workflows/review.md](workflows/review.md) | Omission checks, numerical audits, scientific verdicts and reproducibility criteria. |
| [workflows/analysis.md](workflows/analysis.md) | Comparison rules, technical lineage, transfer analysis, gap assessment and report refreshes. |
| [workflows/industry.md](workflows/industry.md) | Company identity, event classification, product lineage and corroboration. |
| [workflows/tracking.md](workflows/tracking.md) | Record lifecycles, innovation labels, watch checks, archive names and reruns. |
| [templates/paper.md](templates/paper.md) | The 12-section paper note. Preserve personal note markers. The validator compares every note with these headings, so changing them requires migrating existing notes. Changing headings or overview labels may also require reader and test changes. |
| [templates/domain-overview.md](templates/domain-overview.md) | Domain taxonomy, progression, teams and contrary evidence. |
| [templates/comparison.md](templates/comparison.md) | Dimensions used to compare technical approaches and benchmarks. |
| [templates/research-gap.md](templates/research-gap.md) | Question-level evidence, feasibility, falsification criteria and status history. |
| [Daily](templates/daily-digest.md), [weekly](templates/weekly-digest.md) and [monthly](templates/monthly-digest.md) templates | Daily item length, weekly synthesis and longer retrospectives. Keep the relevant fields aligned with `digest`. |

Template edits apply when the agent writes or refreshes a document. Request a separate migration to change existing notes.

### Research records

The agent normally maintains these files. Ask for corrections by ID so the note, index and dependent reports stay in sync.

| File or directory | Role and editing guidance |
|---|---|
| [papers/](papers/) | One Markdown note per P ID, grouped by publication year. Write annotations between `<!-- BEGIN PERSONAL NOTES -->` and `<!-- END PERSONAL NOTES -->`. |
| [index.csv](index.csv) | One row per admitted paper. Keep all 37 columns, stable IDs and root-relative NotePath values. Year refers to the cited version. FirstPublished records the earliest disclosure and Added stays fixed. |
| [local-pdfs/](local-pdfs/) | Place authorized copies here, such as `P0001.pdf` or `P0001-v3.pdf`. Supply a path for a new work without an ID. Never commit protected PDFs. |
| `personal-reading.csv` | Created on the first successful personal save. Use the portal controls to change flags, status and personal priority. |
| [logs/search-history.md](logs/search-history.md) | Session IDs, actual queries, coverage dates, decisions and recovery checkpoints. Preserve previous attempts when resuming. |
| [logs/candidates.csv](logs/candidates.csv) | K records for discovered works. A queued candidate can become Indexed with a link to its P ID. Retain reasons for deferrals, exclusions and duplicates. |
| [logs/watchlist.csv](logs/watchlist.csv) | W records for expected changes. Specify the target, source, expected evidence and next check. |
| [logs/report-changes.csv](logs/report-changes.csv) | Dated changes and freshness by report path. Append transitions. The latest row determines the displayed status. |
| [industry/companies.csv](industry/companies.csv) | C records for verified company identities and aliases. Change search seeds in configuration. |
| [industry/products.csv](industry/products.csv) | R records for products, models and platforms. Preserve identity across versions. |
| [industry/events.csv](industry/events.csv) | E records for distinct milestones. Link evidence, products and related papers. |
| [industry/profiles/](industry/profiles/) | Optional company dossiers named by C ID. Request a profile when a company merits a longer history. |
| [digests/](digests/) | Dated briefs. Preserve published editions and add a dated correction when evidence changes. |
| [reports/overview.md](reports/overview.md) and [domains/](reports/domains/) | Collection overview and detailed domain reports. Request a scoped refresh when adding topics. |
| [reports/comparison.md](reports/comparison.md) and [comparisons/](reports/comparisons/) | Cross-paper results and focused comparisons. Keep protocol limitations beside each result. |
| [reports/research-landscape.md](reports/research-landscape.md) | Team affiliations and collaborations. Counts can overlap across institutions. |
| [reports/cross-domain-transfer.md](reports/cross-domain-transfer.md) | Source techniques, target applications, barriers and testable hypotheses. |
| [reports/research-gaps.md](reports/research-gaps.md) and [research-gaps/](reports/research-gaps/) | Question register and individual G files. Keep status history when revising a question. |

### Portal and development files

| File | Purpose and safe changes |
|---|---|
| [Open Reader.cmd](Open%20Reader.cmd) | Windows dependency check and startup. Keep the working directory aligned with the reader. |
| [Open Reader.command](Open%20Reader.command) | The same for macOS. Keep its LF line endings and executable permission. |
| [reader/server.mjs](reader/server.mjs) | Local HTTP server, allowed resources and automatic port choice. Preserve loopback binding. Coordinate URL changes with tests, documentation and guide links. |
| [reader/catalog.mjs](reader/catalog.mjs) | Lists allowed report, digest, profile and register paths. Add new collections here before exposing them in the portal. |
| [reader/index.html](reader/index.html) | Page structure, controls and script loading. Preserve IDs used by the scripts. |
| [reader/reader.js](reader/reader.js) | Note rendering, navigation, filters, diagrams, equations and personal controls. |
| [reader/portal.js](reader/portal.js) | Home page, archives, report directories and searchable registers. Update field mappings when schemas change. |
| [reader/personal.mjs](reader/personal.mjs) | Validates personal changes and saves them locally. Coordinate schema changes with the reader and back up existing records first. |
| [reader/paper.css](reader/paper.css) and [VS Code settings](.vscode/settings.json) | Shared paper typography and Markdown preview settings. Change fonts, spacing or tables here. |
| [reader/reader.css](reader/reader.css) | Portal layout, navigation, responsive behavior and reading controls. |
| [reader/guide.html](reader/guide.html) | Illustrated Chinese guide. Update screenshots and navigation examples when the interface changes. |
| [reader/package.json](reader/package.json) and [lockfile](reader/package-lock.json) | Node dependencies and start command. Use npm to regenerate the lockfile after dependency changes. |
| [reader/validate.mjs](reader/validate.mjs) | Checks CSV headers, IDs, references, links, note structure, note and index agreement and checkpoints. Update checks alongside any new schema. |
| [reader/agent-hook.mjs](reader/agent-hook.mjs) and [library check](.github/workflows/library-check.yml) | Workflow checks for coding agents and for GitHub. |
| [reader/smoke.mjs](reader/smoke.mjs) and [reader/portal-test.mjs](reader/portal-test.mjs) | Browser tests for paper reading, personal controls, navigation, registers and archives. Keep fixtures independent of real records. |
| [.gitignore](.gitignore), [.gitattributes](.gitattributes) and `.gitkeep` files | Local exclusions, text normalization and empty directory placeholders. Keep credentials, local PDFs, `tmp/` and `reader/node_modules/` out of version control. |
| [reader/check-release.mjs](reader/check-release.mjs) | Checks an empty distribution for records. Run only on a release copy. |
| [reader/fixtures.mjs](reader/fixtures.mjs) | Generates fictional browser fixtures in memory. |

## 4. Maintenance and troubleshooting

### Share a working copy

Before sharing a Git revision, check `git status --short` and `git ls-files`. Files marked `??` exist only in your working directory until you add and commit them. Include the agent instructions, configuration, workflows, templates, reader source, registers and the directories the portal expects. Review sample notes, logs and reports for private content. Test the instructions in a fresh checkout before distributing it.

### Protect the collection

- Keep CSV headers and UTF-8 BOM encoding. Separate multiple values inside a field with a semicolon followed by a space. Quote fields containing commas, quotes or line breaks. Preserve all assigned IDs.
- Back up the repository **including ignored personal files** before migrating computers. Personal reading flags and local PDFs are excluded from Git. Text annotations live inside the paper notes and can be included in a commit. Review them before sharing.
- Avoid simultaneous manual and agent edits to a note. Review changes before committing. The agent does not publish the library automatically.

### Check an installation

Run the following from the project root. The validator needs Node.js only and reads local files without starting the server.

```sh
node reader/validate.mjs
# Only in the blank copy intended for release
node reader/check-release.mjs
```

For browser tests, install development dependencies from the project root with `npm --prefix reader ci --ignore-scripts`. Start the portal, then use a second terminal from the project root on a machine with Microsoft Edge.

```sh
cd reader
node portal-test.mjs
node smoke.mjs
```

The tests use port 4173. If the portal chose another port, set `READER_PORT` to it in the test terminal. The tests use synthetic examples in browser routes and temporary personal data. The smoke test deliberately simulates a failed save. Check the final test outcome. Screenshots go to `tmp/`.

### Common problems

| Symptom | What to check |
|---|---|
| The portal will not open | Start the server from the project root and check the terminal for errors. Opening `reader/index.html` directly bypasses the server. |
| macOS says "Open Reader.command" Not Opened | Click **Done**, then follow step 3 of [Run on a Mac](#run-on-a-mac). |
| The portal is empty or shows another library | Another copy may be open at that address. Use the address printed in the terminal of the library you want. |
| The agent skipped steps | Check that you opened the repository folder itself, trusted it and, in Codex, trusted the hooks. Then use the request in [Agent setup](#agent-setup). |
| The library check fails | Run `node reader/validate.mjs`, give the output to the agent and ask it to correct the cause against the original source. |
| A new note is missing | Click **↻**, clear the sidebar filters and check the ID. A K ID lives in Candidates until admitted. For a P ID, check NotePath and run the validator. |
| An archive or company list is empty | Run the corresponding discovery task in the agent chat. The refresh button only reloads saved records. |
| Changes to the interface are missing | Hard-refresh the browser after frontend edits. Restart the local server after changing server code or the catalog. |
| Personal changes do not save | Close the CSV in Excel, check write access and retry. Keep the original file if validation fails. Wait for **Saved locally**. |
| A source was inaccessible or a run stopped | Check the last session in [history](logs/search-history.md). Provide an authorized local copy if available and request Resume with the session ID. |
| A report shows Review pending | Check the [change log](logs/report-changes.csv) for the affected claim and request a local refresh. |

### Temporary files

The root `tmp/` folder is disposable between completed runs. Keep drafts, original PDFs, unique backups and resume checkpoints outside it. Check active jobs and move anything you still need before clearing it. Daily cleanup is optional. Tests recreate the directory. No scheduled deletion is installed.

### License and attribution

The original software and documentation are provided under the [MIT license](LICENSE). Third-party code, papers, datasets, models and logos retain their respective terms. Use [CITATION.cff](CITATION.cff) to cite this project and cite research sources separately. This tool supports literature review and does not provide clinical advice.
