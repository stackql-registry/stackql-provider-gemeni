---
title: corpora
hide_title: false
hide_table_of_contents: false
keywords:
  - corpora
  - gemini
  - stackql
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage gemini corpora resources using SQL"
custom_edit_url: null
image: /img/stackql-gemini-provider-featured-image.png
---

corpora service documentation.

:::caution[Not available with an API key]

The `corpora` endpoints do not accept a Gemini API key: listing corpora with a `GEMINI_API_KEY` returns 401 `UNAUTHENTICATED` (verified 2026-12-16). They need OAuth credentials, which this provider does not use. Reads return no rows (stackql writes the HTTP error to stderr); other methods fail.

:::

:::info[Service Summary]

total resources: __3__  

:::

## Resources
<div class="row">
<div class="providerDocColumn">
<a href="/services/corpora/corpora/">corpora</a><br />
<a href="/services/corpora/operations/">operations</a>
</div>
<div class="providerDocColumn">
<a href="/services/corpora/permissions/">permissions</a>
</div>
</div>