---
description: How to verify domain ownership for COS targets
---

# Verify Domain Ownership

Continuous Offensive Security (COS) scans only domains that you have verified. Verification proves that your company controls a domain, so Snyk never sends attack traffic to infrastructure you do not own. One verification covers all subdomains.

To add, delete, and verify a domain, you must have permission to create targets.

## How verification works

{% hint style="info" %}
Targets on private hosts, reached through a [Customer Gateway](../scans/customer-gateway.md), do not require verification. A public hostname still requires verification, even through a Customer Gateway.
{% endhint %}

Each domain has a status of **Verified** or **Not verified**. When you create a target, Snyk adds its domain as **Not verified** unless a verified domain already covers it.&#x20;

You can save a target on an unverified domain, but you cannot start a scan on it. The scan dialog shows `The scan cannot be started` and this message:

{% code collapsedlinecount="10" %}
```
Domain <your-domain> needs to be validated before starting a scan. Please verify your domain first.
```
{% endcode %}

Verify the domain, then restart the scan.

## Verify a domain

{% hint style="info" %}
Snyk has no fixed IP address for the **File** and **Meta tag** checks, so a site that allows only known IP addresses must use a DNS method.
{% endhint %}

Snyk offers four verification methods. You choose one in step 4.

| Method          | What you publish                                                                     |
| --------------- | ------------------------------------------------------------------------------------ |
| **DNS (TXT)**   | A TXT record on the domain                                                           |
| **DNS (CNAME)** | A CNAME record on the domain                                                         |
| **File**        | A file served over HTTPS with a valid certificate. The URL must not redirect.        |
| **Meta tag**    | A meta tag in the root page HTML as served. A tag that a script adds does not count. |

1. Navigate to **Targets** and select the **Domains** tab.
2. If the domain is not listed, click **Add domain**, enter the domain, and click **Add**. Snyk lists it as **Not verified**.
3. In the domain row, click **Verify**.
4. Select a verification method.
5. Publish the values that the dialog shows.
6. Click **Verify**.

Snyk checks the domain and usually returns a result within 10 seconds. When the check succeeds, the status changes to **Verified**.

## Verify with your work email

If you are a tenant admin, Snyk verifies your work email domain for you.

When you create a target that no verified domain covers yet, Snyk verifies your email domain. For example, when the tenant admin jane@acme.io creates a target on `app.acme.io`, Snyk automatically adds `acme.io` as **Verified**, with the method Corporate email. Snyk verifies only one domain per tenant from a work email, and never a public email provider such as `gmail.com`. Snyk verifies the exact domain after the `@`, so a tenant admin at jane@eu.acme.com gets `eu.acme.com` verified, not `acme.com`. To verify another company domain, use one of the four methods.

## Remove a domain

In the domain row, open the row menu and select **Delete domain**. Targets on the domain and its subdomains cannot start scans unless another verified domain covers them.

## Troubleshooting

#### A verification check fails

A failed check shows the reason and the value that Snyk expected. Find the reason in the following table.

| Error             | Method              | What it usually means                                                                                                                           | What to check                                                                                                        |
| ----------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Record not found  | DNS                 | COS found no record with the name shown                                                                                                         | The record is on the exact name the dialog shows, in the public DNS zone, and DNS has had time to propagate          |
| Value mismatch    | DNS, file, meta tag | A record exists, but its value is different. For file and meta tag: the file has the wrong content, or the tag has another value (an edge case) | Copy the value again from the dialog. Look for extra quotes, spaces, or a value from an earlier attempt              |
| File not found    | File                | The URL returned no file, or a 404                                                                                                              | The file is at the exact path shown, on the domain being verified, with the exact content shown                      |
| Tag not found     | Meta tag            | The home page HTML has no matching tag                                                                                                          | The tag is in the HTML as served, not added by JavaScript or a tag manager, and the page is not a login redirect     |
| DNS timeout       | Any                 | The domain's DNS servers did not answer in time                                                                                                 | Usually temporary. Wait a few minutes and try again. If it repeats, the customer's DNS provider is the place to look |
| TLS error         | File, meta tag      | COS could not make a trusted HTTPS connection                                                                                                   | The certificate: see the common issues below                                                                         |
| Redirect          | File, meta tag      | The URL answers with a redirect (any 3xx), to another host or to the same one                                                                   | Where the redirect goes: see the common issues below                                                                 |
| Connection failed | File, meta tag      | COS could not open an HTTPS connection to the site on port 443 (it only tries the HTTPS port)                                                   | The host is reachable from the internet, and no firewall or WAF rule blocks the request                              |

After you fix the problem, wait for DNS changes to propagate and click **Verify** again.

#### A File or Meta tag check fails with a correct file or tag

If your site allows only known IP addresses, it blocks the check, because Snyk has no fixed IP address for the **File** and **Meta tag** checks. Use a DNS method instead.

#### A scan does not start

If the scan dialog shows `The scan cannot be started`, the domain of the target is not verified. Follow the steps in [Verify a domain](verify-domain-ownership.md#verify-a-domain), and then start the scan again.

#### You cannot add a domain

You cannot add a public suffix, such as `co.uk` or `vercel.app`. Nobody can prove control of a shared domain. Add your own host instead, for example `acme.vercel.app`.

#### Verification still fails

For any other domain that Snyk cannot verify, or if you cannot publish a record or file, for example, on a third-party host, contact [Snyk support](https://support.snyk.io/s/).
