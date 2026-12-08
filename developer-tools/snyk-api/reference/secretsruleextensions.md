---
description: Snyk API reference for the SecretsRuleExtensions endpoints, including request parameters and response schemas
---

# SecretsRuleExtensions

{% hint style="info" %}
This document uses the REST API. For more details, see the [Authentication for API](../authentication-for-api/) page.
{% endhint %}

When you create a Secrets rule extension, set `data.attributes.configuration.type` to `addition` or `suppression`:

* `addition`: Snyk Secrets uses the regex pattern to detect matching secrets, in addition to built-in rules.
* `suppression`: Snyk Secrets removes findings whose detected secret value matches the pattern.

You set the configuration type when you create the rule extension. Update requests do not include it, so you cannot change the type with a PATCH request. Only published rule extensions with an assignment apply to scans.

{% openapi src="../../.gitbook/assets/rest-spec.json" path="/groups/{group_id}/secrets/rule_extensions" method="post" %}
[rest-spec.json](../../.gitbook/assets/rest-spec.json)
{% endopenapi %}

{% openapi src="../../.gitbook/assets/rest-spec.json" path="/groups/{group_id}/secrets/rule_extensions" method="get" %}
[rest-spec.json](../../.gitbook/assets/rest-spec.json)
{% endopenapi %}

{% openapi src="../../.gitbook/assets/rest-spec.json" path="/groups/{group_id}/secrets/rule_extensions/{rule_extension_id}" method="patch" %}
[rest-spec.json](../../.gitbook/assets/rest-spec.json)
{% endopenapi %}

{% openapi src="../../.gitbook/assets/rest-spec.json" path="/groups/{group_id}/secrets/rule_extensions/{rule_extension_id}" method="get" %}
[rest-spec.json](../../.gitbook/assets/rest-spec.json)
{% endopenapi %}

{% openapi src="../../.gitbook/assets/rest-spec.json" path="/groups/{group_id}/secrets/rule_extensions/{rule_extension_id}" method="delete" %}
[rest-spec.json](../../.gitbook/assets/rest-spec.json)
{% endopenapi %}
