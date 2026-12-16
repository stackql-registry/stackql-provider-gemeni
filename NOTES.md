# Build notes - stackql-provider-gemeni

Working notes from the initial factory build (2026-07-31). The binding rules
and pinned findings live in CLAUDE.md; this file records context that does
not belong there.

## What was built

- Full factory pipeline (`make all`): locate -> convert -> pre-pass -> split ->
  normalize -> analyze -> CSV review -> generate -> post-pass -> guards, plus
  meta-routes walk, mock smoke suite, docgen chain and the docusaurus site.
- Surface: 10 services, 32 API resources (+1 view), 75 methods (37
  select-routed) from discovery revision 20260729 (80 ops; 5 documented
  exclusions: 3 SSE streaming variants, 2 resumable-upload paths).
- Conversion: the `stackql/google-discovery-to-openapi` CLI is hardwired to
  its four Google provider configs and refuses a seeded document, so
  `factory/convert.mjs` reimplements its conversion semantics (commit
  809d826) against the vendored doc directly. Deliberate deviations are
  documented in the script header (no global boilerplate params, no OAuth
  security schemes, richer param schemas).

## Test status

Re-run 2026-12-16 for publish readiness on stackql v1.2.1028 (Windows, Git
Bash), provider-utils 0.8.0 - details in CLAUDE.md, "Publish-readiness
findings".

- Build + guards: green; regenerated artifacts identical to the committed
  ones (apart from provider.yaml service order on NTFS).
- Meta routes: green, zero errors (10 services / 33 resources incl. the view
  / 76 methods).
- `make smoke` (mock): 17/17 green. Proves 401-without-header, no `key`
  query param, naive body fan-out (contents arrives as a real JSON array),
  pageToken auto-pagination (5 rows over 2 pages, terminates), objectKey
  list unwrapping, INSERT RETURNING, DELETE, EXEC with the schema_override
  envelope, and the vw_model_capabilities view.
- `make smoke-live`: 6/6 green (first run; it needed the empty-list fix in
  tests/smoke.cjs). Live sweep beyond the suite: models list 71 rows, model
  get, token count, vw_model_capabilities 71 rows, one generateContent on
  gemini-2.5-flash-lite; files, generated_files, cached_contents,
  file_search_stores, batches and models.operations empty (HTTP 200 `{}`);
  corpora 401, tuned_models 501 (doc callouts added).
- Registry e2e (stackql-provider-tests test-provider.py, run locally): full
  walk green once omnisdk's "declares no select verb" message is accepted
  (10 services, 33 resources, 76 methods, 26 selectable, every SHOW INSERT
  INTO clean); unmodified it stops at auth_tokens.tokens.

## Open items

1. Discovery drift: upstream 20261216 adds `environments` and
   `interactions.auth_tokens` (+8 methods) and removes
   `models.generateMessage` / `models.countMessageTokens`. Re-pin
   (`make pin && make all`) needs a taxonomy decision for the new
   resources.
2. Microsite host: GitHub Pages serves the site at
   `gemeni-provider.stackql.io` (DNS, Pages custom domain, stackql.io
   catalog and redirects all use the repo spelling), not the
   `gemini-provider.stackql.io` planned here, which has no DNS record.
   `website/docusaurus.config.js` sets `config.url` to the live host; move
   both together if the site is renamed.
3. Registry publication PR from `provider-dev/openapi/src/gemini/` - manual
   gate. Add `images/gemini.png` to the registry for the catalog icon.
4. `models.predict` / `models.predictLongRunning` (Imagen/Veo surface),
   `dynamic`, `auth_tokens` and `generated_files` operations were not
   exercised live and have no curated doc examples - extend
   factory/docgen-select-examples.yaml if they get real usage.
