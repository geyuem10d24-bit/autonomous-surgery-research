# Contributing to Surgical Intelligence

Start with the [README](README.md) and [agent rules](AGENTS.md). Use a disposable copy for testing. Keep the public checkout separate from your research library.

## Development

1. Install Node.js, npm and Microsoft Edge for browser tests. Run `npm --prefix reader ci --ignore-scripts` from the root.
2. Run `node reader/validate.mjs` and `node reader/check-release.mjs` in a blank distribution.
3. Start `npm --prefix reader start`. In a second terminal run `cd reader`, then `node smoke.mjs` and `node portal-test.mjs`.
4. For workflow changes describe the prompt, the intended stopping point and expected files. For UI changes test both an empty library and synthetic records at desktop and phone widths.

## Pull requests

- Describe the problem, implementation, tests and limitations. Include a migration plan for changes to stable IDs, CSV columns or paths.
- Keep agent rules in AGENTS.md only. After changing hooks or validation, test a passing library and a deliberately broken copy.
- Keep configuration, templates, portal field mappings and validation rules consistent. Use English for the research workflow.
- Use fictional fixtures in memory. Never submit real notes, search sessions, clinical records, personal paths, credentials, local PDFs, downloaded artifacts or private screenshots.
- Inspect the full diff and staged file list. Keep CSV headers and BOM intact. Empty report outlines and directory placeholders belong in the distribution.
- Report suspected security issues privately to the maintainer. Avoid posting sensitive examples in public issues.

Contributions to the original software and documentation are made under the [MIT license](LICENSE). External research materials and dependencies retain their own terms.
