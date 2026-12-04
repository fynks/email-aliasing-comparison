<div class="intro" align="center">

<picture>
  <source media="(prefers-color-scheme: light)" srcset="./public/logo/logo_dark.svg">
  <source media="(prefers-color-scheme: dark)" srcset="./public/logo/logo_light.svg">
  <img src="./public/logo/logo_light.svg" alt="Email Aliasing Comparison Logo" width="120" height="120" />
</picture>

# Email Aliasing Comparison

[![GitHub Stars](https://img.shields.io/github/stars/fynks/email-aliasing-comparison?style=for-the-badge&logo=github&label=Star%20on%20GitHub)](https://github.com/fynks/email-aliasing-comparison)
[![Last Commit](https://img.shields.io/github/last-commit/fynks/email-aliasing-comparison?style=for-the-badge&logo=github&label=Last%20Update)](https://github.com/fynks/email-aliasing-comparison/commits)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**Compare 13+ email alias services by features, pricing, and privacy**

[Quick Start](#provider-selector) • [Comparisons](#quick-reference-table) • [Privacy & Security](#privacy-and-security-analysis) • [Best Practices](#best-practices) • [FAQ](#frequently-asked-questions)

</div>

---

## What is Email Aliasing?

Email aliasing gives you alternate addresses that forward to your real inbox. Give a different address to each service, then disable one if it leaks or gets spammed.

**Example:**
- Real inbox: `john.doe@gmail.com`
- Aliases: `shopping@provider.com`, `news@provider.com`
- Both forward to your real inbox (most services also support replying from the alias)

---

## Key Benefits

- **Privacy**: Hide your real email; reduce breach exposure
- **Spam control**: Instantly disable compromised aliases
- **Organization**: Sort and filter emails by alias or source
- **Tracking**: Identify who leaked or sold your data
- **Security**: Unique address per service = breach isolation

---

## How Email Aliasing Works

Think of it like a P.O. Box for your email - you hand out forwarding addresses, never your real one.

![How Email Aliasing Works](./public/diagrams/email-aliasing-flow.svg)

---

## Types of Email Aliasing

- **Built in:** Gmail `+` tags and Outlook aliases. Free and instant, but easy to guess and cannot be disabled one by one.
- **Dedicated services:** Addy.io, SimpleLogin, Forward Email and others. Per alias control, custom domains, replies, rules and APIs.
- **Browser-integrated:** Brave Email Aliases generates random forwarding addresses inside the browser's email fields. A Brave account is required; replies are not yet supported.

[Privacy Guides](https://privacyguides.org/en/email-aliasing) recommends Addy.io and SimpleLogin as dedicated aliasing services.

---

## Provider Selector

| Your need | Pick | Why |
|---|---|---|
| Fastest free start | DuckDuckGo Email | Unlimited `@duck.com` aliases, tracker removal, no setup |
| Best value | Addy.io Lite | $1/mo, replies and one custom domain |
| Strongest privacy | SimpleLogin | Swiss based, Proton backed, PGP and WebAuthn |
| Apple devices | Hide My Email | Built into iCloud+ on iOS and macOS |
| Self hosting | Forward Email | Open source, unlimited domains |
| Already in Brave | Brave Email Aliases | 20 free aliases generated right in the email field, no extra app |
| All in one privacy | Ivy | Email, phone and card masking plus password manager |

> [!NOTE]
> Prices are starting paid tiers. Many services have free plans. Check the provider site before you decide.

---

## Top Recommendations

- **DuckDuckGo Email.** Free, unlimited `@duck.com` aliases with tracker removal. Only `@duck.com`, no custom domain.
- **Addy.io.** From $1/mo, unlimited standard aliases, replies and a custom domain. Smaller team than Proton.
- **SimpleLogin.** From $4/mo, unlimited aliases, PGP and Proton Pass premium included. Free plan stops at 10 aliases.
- **Brave Email Aliases.** 20 free aliases generated inside Brave's email fields. Forwarding only (no replies yet) and desktop only.

---

# Provider Comparisons

## Quick Reference Table

| Provider | Based in | Free tier | Paid from | Reply | Open source |
|---|---|---|---|---|---|
| [Addy.io](https://addy.io) | Netherlands | Unlimited standard, 10 shared | $1/mo | Paid | Yes |
| [SimpleLogin](https://simplelogin.io) | Switzerland | 10 aliases | $4/mo | Free | Yes |
| [Forward Email](https://forwardemail.net) | USA | Your domain, forwarding only | $3/mo | Paid | Yes |
| [DuckDuckGo Email](https://duckduckgo.com/email) | USA | Unlimited `@duck.com` | Free only | Free | Partial |
| [Firefox Relay](https://relay.firefox.com) | USA | 50 masks | Waitlist | Paid | Partial |
| [AdGuard Mail](https://app.adguard-mail.com) | Cyprus | Limited | $2.99/mo | Paid | Partial |
| [33Mail](https://33mail.com) | UK | Unlimited | $1/mo | Paid | No |
| [Ivy](https://getivy.ai) | USA | 5 masks | $8.25/mo | Yes | No |
| [Cloaked](https://www.cloaked.com) | USA | No | $9.99/mo | Yes | No |
| [StartMail](https://www.startmail.com) | Netherlands | 7 day trial | from $2.50/mo | Yes | No |
| [Erine.email](https://erine.email) | France | Unlimited | Free | Yes | Yes |
| [Apple Hide My Email](https://support.apple.com/en-us/102548) | USA | iCloud+ required | from $0.99/mo | Yes | No |
| [Brave Email Aliases](https://brave.com/privacy-updates/41-email-aliases-limit-bump/) | USA | 20 aliases, desktop only | Free only | No | Partial |

> [!IMPORTANT]
> **Skiff** was acquired by Notion in 2024 and shut down. Provider risk is real, so keep a backup plan.

---

## Free Plans Detailed Comparison

| Provider | Free aliases | Reply | Custom domain | Note |
|---|---|---|---|---|
| Addy.io | Unlimited standard + 10 shared | No | No | Replies start on Lite |
| SimpleLogin | 10 | Yes | No | Proton Pass free included |
| DuckDuckGo | Unlimited `@duck.com` | Yes | No | Tracker removal |
| Firefox Relay | 50 masks | No | No | Premium is waitlist only |
| Erine.email | Unlimited | Yes | No | Open source, EU hosted |
| Forward Email | Unlimited on your domain | No | Yes | Forwarding only on free |
| 33Mail | Unlimited | Paid | No | Simple forwarding |
| AdGuard Mail | Limited | No | No | Temporary aliases |
| Brave Email Aliases | 20 | No | No | Built into Brave browser, needs a Brave account |

> [!NOTE]
> Addy.io shared aliases are `@addy.io`. Unlimited standard aliases are `@username.addy.io`.

---

## Paid Plans Detailed Comparison

| Plan | Price | Aliases | Reply | Key limits |
|---|---:|---|---|---|
| Addy.io Lite | $1/mo yearly | Unlimited standard, 50 shared | 50/day | 1 domain, 100MB bandwidth |
| Addy.io Pro | $3/mo yearly, $4 monthly | Unlimited | 200/day | 20 domains, unlimited bandwidth |
| SimpleLogin Premium | $4/mo ($36/yr) | Unlimited | Yes | PGP, Proton Pass premium included |
| Forward Email Enhanced | $3/mo | Unlimited | Yes | 10GB IMAP, API, unlimited domains |
| Forward Email Team | $9/mo | Unlimited | Yes | Shared access, priority support |
| Firefox Relay Premium | Waitlist | Unlimited | Yes | Masks, replies and phone masking |
| 33Mail Premium | $1/mo | Unlimited | 20/day | 1 domain, 50MB bandwidth |
| 33Mail Pro | $5/mo | Unlimited | 100/day | 5 domains, 500MB bandwidth |
| Ivy Pro | $8.25/mo ($99/yr) | 500 masks | Yes | Phone masking, virtual cards |
| Cloaked | $9.99/mo ($119.99/yr) | Unlimited | Yes | Identity data removal |
| StartMail Personal | $2.50/mo first year | Unlimited | Yes | Renews $4.99/mo, 20GB, PGP |
| Apple iCloud+ | from $0.99/mo | Up to 1,000 | Yes | Built into Apple Mail |

> [!IMPORTANT]
> Unlimited means no fixed cap, subject to fair use. Regional prices vary.

> [!NOTE]
> **Brave Email Aliases** is free only — no paid plan exists yet. A Premium tier with more aliases and custom domains is planned but not available.

---

## Addy.io vs SimpleLogin

| | Addy.io | SimpleLogin |
|---|---|---|
| Based in | Netherlands | Switzerland, Proton AG |
| Free aliases | Unlimited standard, 10 shared | 10 |
| Reply from alias | Paid plans | Free plan |
| PGP encryption | Free plan | Paid plans |
| Two factor | TOTP | TOTP and WebAuthn |
| Security audit | Securitum, 2023 | Securitum, 2022 |
| Best for | Power users, lower price | Beginners, Proton users |

Both are open source and can be self hosted.


<br>
<details>
<summary><strong>Detailed Feature & Security Analysis</strong> (click to expand)</summary>

### Company Structure

**Addy.io - Independent**
- Fast updates, direct communication, lower costs, innovative
- Single point of failure, no formal succession plan

**SimpleLogin - Proton-backed**
- Team redundancy, financial stability, 24/7 infrastructure
- Proton acquisition (2022) eliminated "shutdown risk" concern
- Higher cost, slower feature iteration

### Core Feature Comparison

| Feature | Addy.io | SimpleLogin |
|---------|---------|-------------|
| Bulk operations | CSV import/export | Basic bulk |
| Search & filter | Advanced | Basic |
| Bounce handling | Detailed logs | Basic |
| Spam detection | SpamAssassin | Basic |
| Conditional rules | Advanced regex | Basic patterns |
| Usage analytics | Detailed per-alias charts | Basic counts |
| Bandwidth tracking | Per-alias | Not available |
| Alert system | Configurable | Basic notifications |

### Security Comparison

| Feature | Addy.io | SimpleLogin |
|---------|---------|-------------|
| 2FA | TOTP only | TOTP + WebAuthn |
| Password hashing | bcrypt | Argon2 |
| Security audits | 2023 (Securitum) | Regular (Proton program) |
| Encryption at rest | Partial (recipients) | Partial (standard) |

</details><br>

---

## Brave Email Aliases

Brave Email Aliases is a forwarding service built into the Brave browser. It generates random addresses on the `@bravealias.com` domain that forward to your real inbox, so websites never learn your personal address. It was launched in desktop version **1.94** (Aug 2026) with 5 free aliases, and the free limit was raised to **20 aliases** in desktop version **1.99.41** (Dec 2026).

Aliases are free, but you need a **Brave Account** — separate from the Brave Premium account used for services like the Brave VPN. Creating an account requires email verification, and sign-in uses the OPAQUE protocol, so your password never leaves your device.

**How to use:**

1. Go to `brave://settings/email-aliases`, log in to (or create) a Brave Account, and verify your email.
2. On any site that asks for an email, click the **New Email Alias** prompt in the email field. If it does not appear, right-click the field and choose **New Email Alias**.
3. Manage aliases in **Settings > Autofill & Passwords > Email Aliases**. You can refresh a generated address, add a note, copy it, or delete it.

### Brave Email Aliases at a Glance

| Feature | Details |
|---------|---------|
| Alias domain | `@bravealias.com` (random generated addresses) |
| Free aliases | 20 (raised from 5 in Dec 2026) |
| Reply from alias | No (two-way replies planned) |
| Custom domain | No (planned with a future Premium tier) |
| Platform | Desktop only (Windows, macOS, Linux); Android and iOS in progress |
| Account required | Yes — Brave Account, separate from Brave Premium |
| Login security | OPAQUE (RFC 9807); password never sent to Brave |
| Notes | Stored locally; end-to-end encrypted across devices via Brave Sync |
| Forwarding | Amazon Web Services (AWS); failed deliveries retried for up to 24 hours |
| Delivery | Emails deleted from Brave servers within seconds of delivery |
| Spam/virus filtering | Yes (AWS SES verdicts), needed to maintain sending reputation |

> [!IMPORTANT]
> Brave does not read the contents of emails sent to an alias. Messages are processed only for standard spam and virus filtering, then deleted. The account email and all aliases are stored encrypted at rest.

**Privacy details:**

- Brave logs receipt timestamps, alias IDs, message IDs, SES verdicts (spam, virus, SPF, DKIM, DMARC) and a filtered subset of headers. It does not log message content or sender information.
- Statistics for a received email are deleted after 7 days; log events are deleted within 14 days.
- Notes you add to an alias are stored locally on your device, or end-to-end encrypted between devices when Brave Sync is enabled.

**Limitations:**

- Desktop only — mobile support is in development.
- No replying from an alias and no custom domains yet; a Premium tier is planned.
- Some sites reject `@bravealias.com` addresses because the domain appears on disposable-email blocklists.
- Some forwarded mail may initially land in spam while Brave builds its sending reputation; mark such messages as "not spam."

**Sources:** [Brave privacy update: 20 free aliases (Dec 2026)](https://brave.com/privacy-updates/41-email-aliases-limit-bump/), [Brave Email Alias help center](https://support.brave.app/hc/en-us/articles/45530506862349-What-is-a-Brave-Email-Alias). Verified 2026-12-04.

---

# Privacy and Security Analysis

## Data Collection and Retention

> [!IMPORTANT]
> Always read the provider's current privacy policy. Practices change.

| Provider | Message content | IP logs | Note |
|---|---|---|---|
| Addy.io | In queue until delivery | Short term, abuse only | Recipients encrypted at rest |
| SimpleLogin | In queue until delivery | Short term, abuse only | Privacy focused analytics |
| Forward Email | In queue until delivery | Configurable | Self host option |
| DuckDuckGo | Strips trackers | Minimized | Stores the address only |
| Firefox Relay | Deleted after forwarding | Mozilla policy | Mozilla account data |
| AdGuard Mail | Deleted after forwarding | Anti abuse | Account data |
| 33Mail | Deleted after forwarding | Standard logs | Account info |
| Erine.email | Deleted after forwarding | Not published | Open source |
| Ivy | Deleted after forwarding | Standard logs | Account and payment data |
| Cloaked | Deleted after forwarding | Standard logs | Identity data |
| StartMail | Stored, full mailbox | Standard logs | PGP available |
| Apple Hide My Email | Deleted after forwarding | Apple policy | iCloud account data |
| Brave | Deleted within seconds of delivery | Minimal, no sender info; logs deleted in 14 days | AWS SES spam/virus filtering; notes local or E2E via Sync |

> [!TIP]
> Aliasing hides your address, not your message content. Use PGP with contacts who need content privacy.

---

## Legal and Compliance

| Provider | Jurisdiction | Government requests |
|---|---|---|
| SimpleLogin | Switzerland | Swiss or EU legal process |
| Addy.io, StartMail | Netherlands | EU legal process |
| Erine.email | France | EU legal process |
| AdGuard Mail | Cyprus | EU legal process |
| 33Mail | UK | UK legal process |
| Forward Email, DuckDuckGo, Firefox Relay, Ivy, Cloaked, Apple, Brave | USA | US law, several publish transparency reports |

---

## Cancellation and Downgrade Policies

| Provider | What happens | Risk |
|---|---|---|
| SimpleLogin | Existing aliases keep sending and receiving, new ones stop past 10 | Low |
| Forward Email | Existing forwarding stays, premium features stop | Low |
| Addy.io | Reverts to free, custom domains and replies turn off | Medium |
| Firefox Relay | First 50 masks stay | Medium |
| 33Mail | Basic forwarding stays | Medium |
| Cloaked | Aliases deleted | High |
| StartMail | Mailbox closes, export first | High |
| Brave Email Aliases | No paid plan to cancel; deleting your Brave account deactivates aliases | Low |

> [!IMPORTANT]
> Export your alias to service map before any upgrade, downgrade or cancellation.

---

# Best Practices

## Alias Naming Conventions

| Format | Example | Use Case |
|--------|---------|----------|
| `service-purpose@` | `amazon-shopping@provider.com` | Per-service isolation |
| `category-year@` | `newsletters-2025@provider.com` | Time-based rotation |
| `trustlevel-service@` | `trusted-banking@provider.com` | Risk-based sorting |

### Avoid These Patterns

- `abc123@provider.com` - hard to track
- `general@provider.com` - defeats breach isolation
- Reusing the same alias across services

---

## Organization Strategies

<details>
<summary><strong>View organization strategies</strong> (click to expand)</summary>

### By Category
- `shopping@` - e-commerce
- `social@` - social media
- `work@` - professional accounts
- `newsletters@` - subscriptions

### By Trust Level
- `trusted@` - banking, critical services
- `testing@` - new/unfamiliar services
- `disposable@` - one-time signups

### By Time Period
- `news-2025@` - rotate annually
- `monthly-2025-04@` - rotate monthly for high-volume

</details>

---

## Common Mistakes to Avoid

| Mistake | Wrong | Right |
|---------|-------|-------|
| Random/reused aliases | `abc123@` or `general@` | `amazon-shopping@` (unique per service) |
| Not testing replies | Assuming replies work | Send a test before important use |
| No alias log | Not tracking alias → account mapping | Use a password manager to record each alias |
| No backup plan | Switching all accounts immediately | Keep original active; export aliases first |
| Banking/2FA first | Migrating critical accounts early | Start low-risk, then banking/2FA last |

---

# Reference and Support

## Feature Glossary

- **Alias:** forwarding address that hides your real inbox
- **Catch all:** receives any address on your domain
- **Reply support:** sending from the alias
- **Custom domain:** using your own domain for aliases
- **Rules engine:** automatic actions by sender, subject or content
- **Webhook:** HTTP callback to another app
- **PGP:** end to end message encryption
- **WebAuthn:** hardware key login
- **Zero knowledge:** the provider cannot read your data

---

## Troubleshooting Guide

<details>
<summary>Emails are not forwarding</summary>

Check spam first, send a direct test, allow 24 to 48 hours for DNS changes, then review your mail filters.

</details>

<details>
<summary>Cannot reply from an alias</summary>

Confirm your plan includes replies, set SMTP in the provider dashboard, then check the Reply To header.

</details>

<details>
<summary>Delivery is slow</summary>

Delivery is usually quick. Allow more time for international mail, then check the provider status page.

</details>

<details>
<summary>Sending limits reached</summary>

Addy.io resets bandwidth monthly. SimpleLogin has no per alias send limit on Premium. Firefox Relay caps email size at 10MB.

</details>

---

## Frequently Asked Questions

<details>
<summary>Will recipients know it is an alias?</summary>

No. They see the alias as the sender. Your real address stays hidden unless you share it.

</details>

<details>
<summary>Can I reply from my alias?</summary>

Yes on most paid plans. DuckDuckGo and SimpleLogin allow replies on the free plan. Addy.io requires a paid plan.

</details>

<details>
<summary>What if a provider shuts down?</summary>

Keep your main inbox active, record every alias to account mapping, prefer providers with export tools, and use a custom domain so you can redirect aliases later. Skiff shut down in 2024.

</details>

<details>
<summary>Are aliases safe for banking?</summary>

Yes. Migrate critical accounts last and use a stable provider.

</details>

<details>
<summary>How many aliases do I need?</summary>

Start with a few categories such as shopping, social, newsletters, work and disposable, then add aliases as you need them.

</details>

<details>
<summary>Is Brave Email Aliases free?</summary>

Yes. Brave offers 20 free aliases on desktop (raised from 5 in December 2026). Replying from an alias and custom domains are not available yet; a Premium tier is planned.

</details>

<details>
<summary>Does SimpleLogin Premium include Proton Pass?</summary>

Yes. Proton Pass premium features are included with SimpleLogin Premium, and the reverse also applies.

</details>

<details>
<summary>What is the difference between Addy.io Lite and Pro?</summary>

- **Lite ($1/mo):** 1 custom domain, 50 shared aliases, 50 replies per day and 100MB bandwidth.
 - **Pro ($3/mo annual):** Unlimited shared aliases, 20 domains, 200 replies per day and unlimited bandwidth.

</details>

## Additional Resources

### Official Documentation
- [Addy.io Help Center](https://addy.io/help/)
- [SimpleLogin Documentation](https://simplelogin.io/docs/)
- [Forward Email Documentation](https://forwardemail.net/en/blog/docs)
- [DuckDuckGo Email Help](https://duckduckgo.com/duckduckgo-help-pages/email-protection/)
- [Firefox Relay Support](https://support.mozilla.org/en-US/products/relay)
- [StartMail Help Center](https://support.startmail.com)
- [Cloaked Help Center](https://help.cloaked.app/hc/en-us)
- [Brave Email Alias Help Center](https://support.brave.app/hc/en-us/articles/45530506862349-What-is-a-Brave-Email-Alias)
- [Brave: 20 free email aliases](https://brave.com/privacy-updates/41-email-aliases-limit-bump/) - Privacy update, Dec 2026

### Privacy & Security Guides
- [Privacy Guides - Email Aliasing](https://www.privacyguides.org/en/email-aliasing/) - Independent analysis
- [The New Oil - Email Aliasing](https://thenewoil.org/en/guides/moderately-important/email-aliasing/) - Practical education
- [Proton - What is an Email Alias](https://proton.me/blog/what-is-email-alias) - Technical explanation

### Video Tutorials
- [The Ultimate Guide to Aliasing For Privacy & Security](https://www.youtube.com/watch?v=cgnsa5IMufs) - *Techlore*
- [ULTIMATE Email Privacy Guide (5 Ways to Use Aliases)](https://www.youtube.com/watch?v=buJHg7HRHPc) - *All Things Secured*
- [STOP Giving Your Real Email Address](https://www.youtube.com/watch?v=J7uGUD9kprs) - *All Things Secured*
- [Use an Email Alias!](https://www.youtube.com/watch?v=5HHdk_GP-Ew) - *Naomi Brockwell TV*

### Community
- [r/privacy](https://reddit.com/r/privacy)
- [r/emailprivacy](https://www.reddit.com/r/emailprivacy)
- [r/SimpleLogin](https://www.reddit.com/r/SimpleLogin)
- [r/addy_io](https://www.reddit.com/r/addy_io/)

[(↑ Back to top)](#email-aliasing-comparison)

---

## Contributing

Found outdated information or want to add a provider? See [CONTRIBUTING.md](CONTRIBUTING.md). Include source links and a verification date.

## License

[MIT](LICENSE.md). Free to use, modify and distribute with attribution. Information is provided as is.

---

### Disclaimer
Always verify current pricing, limits and policies on official provider sites. The authors are not affiliated with any provider.

<br>
<div align="center">

Maintained by [fynks](https://github.com/fynks)

</div>
