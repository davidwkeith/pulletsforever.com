---
title: "Your Favorite Nonprofit Needs an IT Team. You Can Be One Now."
description: "In my spare time I helped a bike coalition replace Salesforce with Monday.com and more than 20 small open source programs. If you run a nonprofit, take the code. If you work in tech, come build the next one."
publishDate: "2027-01-05"
image: "../../assets/blog/your-favorite-nonprofit-needs-an-it-team-you-can-be-one-now-hero.webp"
imageAlt: "A watercolor-style illustration of one person in a helmet on the front seat of an eight-seat red bicycle, on a street of bungalows and palm trees, looking back with a hand held out to seven empty saddles"
tags: [ai, cloudflare, nonprofits]
draft: false
---

![A watercolor-style illustration of one person in a helmet on the front seat of an eight-seat red bicycle, on a street of bungalows and palm trees, looking back with a hand held out to seven empty saddles](/images/blog/your-favorite-nonprofit-needs-an-it-team-you-can-be-one-now-hero.webp)

Small nonprofits don't have IT departments. They have a volunteer: someone's nephew, a board member who "knows computers," or, in the case of the [Silicon Valley Bicycle Coalition](https://bikesiliconvalley.org "Silicon Valley Bicycle Coalition"), me.

Since August, in evenings and on weekends, I've moved SVBC off Salesforce and onto [Monday.com](https://monday.com/ "monday.com"). Monday is cheaper and easier for staff, but it doesn't do everything Salesforce did. So I rebuilt the missing pieces as more than 20 small programs, with [Claude Code](https://code.claude.com/docs/en/overview "Claude Code overview — Claude Code Docs") co-writing about 92% of the commits. Not long ago, a project that size would have meant hiring a consultancy. Nonprofits that can't afford one just go without.

They shouldn't have to. All of it is [open source on GitHub](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers "Silicon-Valley-Bicycle-Coalition/monday-workers — GitHub"), and this post is two invitations.

**If you run a nonprofit, take the code. If you work in tech, find a nonprofit and be its IT team.**

## What it does

Each piece is a [Cloudflare Worker](https://developers.cloudflare.com/workers/ "Cloudflare Workers — Cloudflare Docs"): a small program that does one job and runs without a server for anyone to look after. Together they do five things.

**They bring the money in.** Gifts arrive from everywhere: online donations through [Funraise](https://www.funraise.org/ "Funraise"), event tickets, workplace giving, employer matches. Workers like [`funraise-sync`](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/tree/main/funraise-sync "funraise-sync — GitHub") put them all on one Donations board. The first live gift landed on November 2nd.

**They do the math.** [`donation-rollups`](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/tree/main/donation-rollups "donation-rollups — GitHub") keeps each donor's totals, last gift and membership status current, so nobody maintains a spreadsheet on the side.

**They talk to members.** [`mailchimp-sync`](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/tree/main/mailchimp-sync "mailchimp-sync — GitHub") sorts members for newsletters and drives renewal emails. The [`member-portal`](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/tree/main/member-portal "member-portal — GitHub") lets members sign in for their card and their giving history.

**They answer staff questions.** [`report-digests`](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/tree/main/report-digests "report-digests — GitHub") emails five scheduled reports that replaced seven from Salesforce. Monday sells scheduled dashboard emails too, but only on its Enterprise plan.

**They keep an eye on things.** [`monday-backup`](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/tree/main/monday-backup "monday-backup — GitHub") snapshots every board nightly, because there's no Salesforce copy to fall back on anymore. [`sync-watchdog`](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/tree/main/sync-watchdog "sync-watchdog — GitHub") posts to staff Slack when something stops running.

As of December 22nd that's 2,703 commits, 76 [design documents](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/tree/main/docs/superpowers/specs "Design specs — GitHub"), and more test code than code. The hosting is cheap enough to round to zero: Cloudflare's [paid plan](https://developers.cloudflare.com/workers/platform/pricing/ "Pricing — Cloudflare Workers Docs") starts at five dollars a month, and SVBC's first tools ran for months on the free one.

## If you run a nonprofit, take it

SVBC is not the only nonprofit with a donation form, a mailing list and a database that don't speak to each other. The code is under the [MIT license](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/blob/main/LICENSE "MIT License — monday-workers on GitHub") so you can use it, change it, and never ask permission.

I'll be honest about the fit. Most of these Workers assume you're on Monday.com, and you'll want someone who's comfortable in a terminal to set them up. But board IDs, field names and city lists live in config files, not in the code, so [moving in](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/blob/main/docs/manual/09-extending.md#forking-for-another-organization "Forking for another organization — SVBC IT manual") should mean changing settings, not rewriting programs. There's an [IT manual](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/blob/main/docs/manual/README.md "SVBC IT manual — GitHub") for whoever does the setup, and [plain-language test scripts](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/blob/main/docs/uat/README.md "Staff UAT scripts — GitHub") for the staff who have to live with it.

Then tell us where it breaks. If your organization needs a code change that SVBC didn't, that's probably a bug, and I want to hear about it.

- **[File an issue](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/issues "Issues — monday-workers on GitHub").** You don't need to write code. "We don't use Funraise. Where do we start?" is a perfectly good issue.
- **[Send a pull request](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/pulls "Pull requests — monday-workers on GitHub").** Add the donation platform you use, and the next nonprofit on that platform gets it for free.
- **Found a security hole?** These programs handle donor records, so please [report it privately](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/blob/main/SECURITY.md "Security policy — monday-workers on GitHub") instead.

Every fix one organization sends back is one the rest never have to pay for.

## If you work in tech, be the IT team

You don't start with a CRM migration. I didn't. My first Worker for SVBC, last February, replaced a paid event-calendar subscription with an [events widget](https://events.bikesiliconvalley.org/widget "SVBC events widget") on Cloudflare's free tier. One gap, one Worker, one fewer bill.

Every nonprofit has a list of these: a tool that does one thing for a monthly fee, a spreadsheet someone updates by hand every Friday, two systems that should talk to each other but don't. Each one is a weekend project with an AI coding agent, and each one returns money to the mission.

The agent is what changed. It turns one volunteer into a team, and then it makes a team's mistakes. On August 25th three agents edited the same files at once, and one quietly swallowed another's work. No conflict, no error. In a donor database, a mistake like that costs real money and real trust, so the agents work under a team's rules:

**Give every agent its own workspace.** One [git worktree](https://git-scm.com/docs/git-worktree "git-worktree — Git Documentation"), one agent, ever.

**Keep donor data out of reach.** Real records stay out of the repo, and a separate sandbox can only email a test address.

**Build the off switch first.** Every Worker that writes to Monday has a pause switch. In rehearsal, 11 gifts that had piled up over 22 hours landed in 37 seconds.

**Make staff the testers.** They know what right looks like. You and the agent don't.

The rest of the rules are in the repo's [`CLAUDE.md`](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/blob/main/CLAUDE.md "CLAUDE.md — monday-workers on GitHub"). Steal them, too.

## Who looks after it when you leave?

That's the strongest objection to all of this, and I'll grant it. Volunteers leave. SVBC has one maintainer, and it's me.

Documentation helps, and there's a lot of it. But the real fix is more people. A program that one volunteer runs for one nonprofit is a liability. The same program, shared by ten nonprofits with a few volunteers each, is infrastructure. That's the part I can't build with an agent.

## How to start

- **Find a cause.** Ask the one you already give to. If you don't have one, [Catchafire](https://www.catchafire.org/ "Catchafire — Skills-Based Volunteering") and [Taproot](https://taprootfoundation.org/ "Taproot Foundation — Pro Bono Service") match skilled volunteers with nonprofits.
- **Ask what they pay for every month.** The first project is usually hiding in that list.
- **Pick one gap, and ship it.** Earn trust before you touch the donor database.
- **Take the discounts.** Cloudflare's [Project Galileo](https://www.cloudflare.com/galileo/ "Project Galileo — Cloudflare") gives free protection to public-interest sites that qualify, and Anthropic has [nonprofit pricing](https://claude.com/solutions/nonprofits "Claude for Nonprofits — Anthropic") for Claude.
- **Or start with ours.** The [open issues](https://github.com/Silicon-Valley-Bicycle-Coalition/monday-workers/issues "Issues — monday-workers on GitHub") are real work for a real nonprofit.

Somewhere tonight, a nonprofit is asking someone's nephew to fix the donor database. Be the nephew.
