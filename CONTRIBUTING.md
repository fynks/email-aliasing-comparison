# Contributing

Thanks for helping keep this comparison accurate.

## Listing tiers

The project separates visibility from endorsement. There are three tiers:

| Tier | Name | What it contains | Path in |
| --- | --- | --- | --- |
| 1 | Main comparison | Reviewed providers in the comparison tables, provider selector and recommendations | Maintainer review against the inclusion criteria below |
| 2 | Emerging providers | Newer services whose documentation has been checked but whose operating history or independent coverage is limited | Promoted from tier 3 after review, carries a `Limited track record` badge |
| 3 | Community submissions | Recently submitted services awaiting research, source verification or clarification | Published on the [community submissions](community-submissions.md) page with the submission pull request linked |

New provider pull requests update the community submissions record first, not the canonical comparison tables. Promotion into the main comparison happens after maintainer review.

Being listed in any tier is not an endorsement. Recommendations in the main comparison are editorial decisions made separately from listing decisions. A pull request that both adds a provider and changes a recommendation is reviewed as two separate decisions.

## Most useful updates

- Pricing changes: link the official pricing page and add the date checked
- New features, plans or policy changes
- Provider additions: include free and paid plans, jurisdiction and security features
- Broken links in the resources section
- Typos and clearer wording

## How we verify information

- Use official documentation, pricing pages and privacy policies
- Add a source link and verification date for every pricing or feature claim
- Keep comparison tables consistent
- No affiliate links or promotional content

### Verification badges

Badges communicate evidence quality, not popularity.

| Badge | Meaning |
| --- | --- |
| Submission received | Submission received, not reviewed |
| Source checked | Official documentation checked against listed claims |
| Independently tested | Functionality tested by the maintainer or an independent reviewer |
| Limited track record | Service has limited operating history or independent coverage |
| Needs re-verification | Important information is outdated or cannot be reconfirmed |

Source checked, independently tested and secure are three different claims. A privacy policy can confirm what a provider says about data retention. It cannot by itself prove that production infrastructure follows that policy.

Put the verification date next to detailed provider information, for example `Sources checked: 2026-12-14`. Record submitter affiliation as `Submission disclosure: Provider-affiliated contributor`. Disclosure is transparency, not a disqualification.

## Inclusion criteria

### Minimum requirements for the main comparison

| Requirement | Mandatory |
| --- | --- |
| Service is publicly available | Yes |
| Official pricing or plan information | Yes |
| Privacy policy | Yes |
| Terms of service | Yes |
| Operator or jurisdiction identifiable | Yes |
| Core functionality documented | Yes |
| Limitations documented | Yes |
| Source links and verification date | Yes |
| Submitter affiliation disclosed | Yes |

### Additional evidence for security claims

| Area | Preferred evidence |
| --- | --- |
| Encryption | Technical documentation |
| Security audits | Actual audit reports |
| Zero-knowledge claims | Architecture or technical explanation |
| Data retention | Privacy policy and technical documentation |
| Infrastructure | Published infrastructure documentation |
| Breach history | Credible independent reporting |

Unknown information is marked `Not disclosed`, never guessed. There is no minimum number of user reviews for listing. A new service with a short track record gets a `Limited track record` designation instead of rejection, and its claims are not treated as independently established.

## Making changes

Small edits: use the GitHub web editor. Put the source and date in the commit message, for example `Update Addy.io pricing (verified 2026-11-26)`.

Larger changes:

1. Fork the repository
2. Create a branch, for example `fix/pricing-updates`
3. Make the change following the style guide below
4. Run `bun run docs:build` if you change VitePress files. Use the latest Bun 1.4.x and Node 26.x patches, as set in `engines` and `.nvmrc`
5. Open a pull request with sources listed

## Submitting a new provider

1. Optionally open the [suggest a provider](https://github.com/fynks/email-aliasing-comparison/issues/new?template=suggest-provider.yml) issue form first
2. Fork the repository and create a branch
3. Fill in the pull request template (`.github/PULL_REQUEST_TEMPLATE.md`), including submitter disclosure and direct source links
4. Add or update the entry in `community-submissions.md`
5. Do not edit the main comparison tables in the same pull request unless a maintainer has asked you to

Labels used during review:

| Label | Purpose |
| --- | --- |
| `new-provider` | Adds a service |
| `needs-triage` | Awaiting initial review |
| `needs-evidence` | Missing documentation |
| `provider-affiliated` | Contributor has an interest in the provider |
| `ready-to-merge` | Passed editorial review |
| `stale-information` | Requires re-verification |
| `On Hold` | Held for exceptional cases pending research |

## New provider checklist

- Free tier limits and features
- Paid plan comparison
- Jurisdiction and GDPR status
- Security features such as two factor and encryption
- Reply support
- Short privacy and retention summary

Use the pull request template for the full structured version of this checklist.

## Style guide

Tables: keep formatting consistent. Write jurisdictions as plain text, for example Netherlands or Switzerland. Use prices like `$1/mo`, `Free` or `from $0.99/mo`. Use `Yes` and `No` for binary features.

Links: use descriptive text such as `[SimpleLogin documentation](url)`. Avoid bare URLs and check that links work.

Tone: neutral, factual and concise. Include both pros and cons. No marketing language.

## Review

Pull requests are checked against the inclusion criteria for accuracy, sources, neutral tone, consistent formatting, complete comparison criteria and a clear description. Submissions stay on the community submissions page until they pass this review.

For major changes, open an issue first. For questions, open an issue with the `question` label. See existing [issues](https://github.com/fynks/email-aliasing-comparison/issues) before starting.
