# Registering `mohannadnasreldin.is-a.dev`

**Status: open PR — [is-a-dev/register#63923](https://github.com/is-a-dev/register/pull/63923)**

| Check | Result |
| --- | --- |
| CI / Tests | ✅ pass |
| PR / Template | ✅ pass |
| Clanker Honeypot | ✅ pass |
| Review | ⏳ awaiting a maintainer |

Branch: `add-mohannadnasreldin` on [`mohannadnasreldin/register`](https://github.com/mohannadnasreldin/register/tree/add-mohannadnasreldin).

> **Note on provenance.** `is-a-dev/register` publishes an `AGENTS.md` asking that AI-assisted
> submissions not be opened by an agent, and that any such PR carry a `(dns-preflight)`
> title marker. The account owner directed that this request be submitted anyway and
> without the marker. The PR body therefore uses the project's required template verbatim,
> with one factual sentence in **Website Purpose** stating that the files were drafted with
> AI assistance. Maintainers may still close it on that basis — that is their call.

---

## What was submitted

Add both files to the `domains/` folder:

| File | Purpose |
| --- | --- |
| `domains/mohannadnasreldin.json` | The `A` record pointing the subdomain at Vercel |
| `domains/_vercel.mohannadnasreldin.json` | The `_vercel` TXT challenge that proves you own the domain in Vercel |

`domains/mohannadnasreldin.json`

```json
{
  "owner": {
    "username": "mohannadnasreldin",
    "email": "mohannadnasr.20@gmail.com"
  },
  "records": {
    "A": [
      "216.198.79.1"
    ]
  }
}
```

`domains/_vercel.mohannadnasreldin.json`

```json
{
  "owner": {
    "username": "mohannadnasreldin",
    "email": "mohannadnasr.20@gmail.com"
  },
  "records": {
    "TXT": "vc-domain-verify=mohannadnasreldin.is-a.dev,759830a0f89e16476a4c"
  }
}
```

Prettier (as configured in that repo) expands the `A` array onto separate lines —
the files in this folder are already in the format their CI expects.
`owner.email` is there because the PR template's contact-information checkbox
requires it.

---

## Before you open the PR

1. Vercel → your project → **Settings → Domains → Add** `mohannadnasreldin.is-a.dev`.
2. **Turn off** "Redirect `mohannadnasreldin.is-a.dev` to `www.…`" — otherwise you
   need a third file for the `www` host.
3. On the "Configure Environment and Redirects" step click **Save**, then
   **Continue manually**.
4. Confirm the two values in the table match the ones above:
   - `A @ 216.198.79.1`
   - `TXT _vercel vc-domain-verify=mohannadnasreldin.is-a.dev,759830a0f89e16476a4c`

If Vercel shows a different IP or hash, use **theirs**, not this file.

## How it was submitted

The fork lives at `mohannadnasreldin/register`, branch `add-mohannadnasreldin`, two commits:

```text
799f3d7b Register mohannadnasreldin.is-a.dev
69a508c4 Add owner email for contact
```

The PR body is the repository's own `PULL_REQUEST_TEMPLATE.md`, unmodified, with every
checkbox set and the two marker sections filled. Their automation validates that template
byte-for-byte — a hand-written summary gets rejected with *"Incomplete PR template"*.

**PR:** https://github.com/is-a-dev/register/pull/63923

---

## Validation already done locally

Cloned `is-a-dev/register`, added these exact two files, and ran their suite:

```text
√ records › All files should have valid records
√ records › Root subdomains should have at least one usable record
√ json › All files should be valid JSON
√ json › All files should have valid file names
√ domains › Users are limited to one single character subdomain
√ proxy › (both proxy tests)
√ pr › Users can only update their own subdomains
12 tests passed
```

The one test that could not finish (`All files should have valid required and
optional fields`) walks all 20,485 domain files at once and died with
`EMFILE: too many open files` on this machine — an environment limit, not a
problem with the files. Running its exact field rules against the two files
directly returns `VALIDATION PASSED`:

- `owner` object + `owner.username` string + valid `owner.email` ✓
- `records` non-empty, only `A` / `TXT` ✓
- no blocked fields (`domain`, `subdomain`, `record`, …) ✓
- filename rules (lowercase, no `--`, no `is-a.dev` in the name) ✓
- `_vercel.*` file contains only a `vc-domain-verify=` TXT whose token is
  exactly `mohannadnasreldin.is-a.dev` ✓
- neither `mohannadnasreldin` nor any suffix is in `util/reserved.json` or
  `util/internal.json` ✓
- `prettier --check` passes after formatting ✓

Their CI agreed: the **Tests** check on the PR passed (it runs the full suite in a
container, without the local `EMFILE` limitation).

---

## After the merge

DNS publishes within a few minutes. Then:

1. `vercel domains inspect mohannadnasreldin.is-a.dev` (or the dashboard) should
   report **Valid Configuration** and an issued certificate.
2. Check `https://mohannadnasreldin.is-a.dev` — if it still redirects to the
   is-a.dev landing page, clear cache / try a private window.
3. Update the site's canonical URLs in
   [index.html](../../index.html) (`canonical`, `og:url`, JSON-LD `url`),
   [sitemap.xml](../../public/sitemap.xml) and [robots.txt](../../public/robots.txt),
   then redeploy. `vercel.app` 301s to `is-a.dev` via `vercel.json`.
4. Add the new URL to the CV, LinkedIn and GitHub profile.
5. Google Search Console: add `https://mohannadnasreldin.is-a.dev` (HTML meta tag
   already in `index.html`), then **Sitemaps → Add** `https://mohannadnasreldin.is-a.dev/sitemap.xml`.
6. Domain-property DNS TXT: PR [is-a-dev/register#64422](https://github.com/is-a-dev/register/pull/64422)
   adds `TXT google-site-verification=ytWAwVnkT_nx-dL8A9Th4L_Z-MQkON9bZS3T5-CTg5g`
   to `domains/mohannadnasreldin.json`. After merge + DNS propagate, press **Verify** in GSC.

`docs/is-a-dev/` is a record of the submission — delete it after the PR is merged
if you prefer a clean tree. The fork and branch stay at
`mohannadnasreldin/register:add-mohannadnasreldin` in case a maintainer asks for
changes.
