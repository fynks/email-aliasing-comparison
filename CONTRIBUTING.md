# Contributing

Thanks for helping keep this comparison accurate.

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

## Making changes

Small edits: use the GitHub web editor. Put the source and date in the commit message, for example `Update Addy.io pricing (verified 2026-11-26)`.

Larger changes:

1. Fork the repository
2. Create a branch, for example `fix/pricing-updates`
3. Make the change following the style guide below
4. Run `bun run docs:build` if you change VitePress files. Use the latest Bun 1.4.x and Node 26.x patches, as set in `engines` and `.nvmrc`
5. Open a pull request with sources listed

## New provider checklist

- Free tier limits and features
- Paid plan comparison
- Jurisdiction and GDPR status
- Security features such as two factor and encryption
- Reply support
- Short privacy and retention summary

## Style guide

Tables: keep formatting consistent. Write jurisdictions as plain text, for example Netherlands or Switzerland. Use prices like `$1/mo`, `Free` or `from $0.99/mo`. Use `Yes` and `No` for binary features.

Links: use descriptive text such as `[SimpleLogin documentation](url)`. Avoid bare URLs and check that links work.

Tone: neutral, factual and concise. Include both pros and cons. No marketing language.

## Review

Pull requests are checked for accuracy, sources, neutral tone, consistent formatting, complete comparison criteria and a clear description.

For major changes, open an issue first. For questions, open an issue with the `question` label. See existing [issues](https://github.com/fynks/email-aliasing-comparison/issues) before starting.
