---
title: tuned_models
hide_title: false
hide_table_of_contents: false
keywords:
  - tuned_models
  - gemini
  - stackql
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage gemini tuned_models resources using SQL"
custom_edit_url: null
image: /img/stackql-gemini-provider-featured-image.png
---

tuned_models service documentation.

:::caution[Not available with an API key]

Model tuning is not available through the Gemini API: the `tunedModels` endpoints return 501 `UNIMPLEMENTED` for a `GEMINI_API_KEY` (verified 2026-12-16). Reads return no rows (stackql writes the HTTP error to stderr); other methods fail.

:::

:::info[Service Summary]

total resources: __6__  

:::

## Resources
<div class="row">
<div class="providerDocColumn">
<a href="/services/tuned_models/content/">content</a><br />
<a href="/services/tuned_models/embeddings/">embeddings</a><br />
<a href="/services/tuned_models/operations/">operations</a>
</div>
<div class="providerDocColumn">
<a href="/services/tuned_models/permissions/">permissions</a><br />
<a href="/services/tuned_models/text/">text</a><br />
<a href="/services/tuned_models/tuned_models/">tuned_models</a>
</div>
</div>