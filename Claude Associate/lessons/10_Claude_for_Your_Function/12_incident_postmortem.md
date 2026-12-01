# Draft the incident postmortem

Source: https://academy.claude.com/use-cases/incident-postmortem

Film: a self-playing walkthrough showing the user asking Claude to draft an incident postmortem from a Slack channel and alert timeline, with Claude pausing to ask a judgment call before returning a structured, blameless draft with owned action items.

Draft the incident postmortem

The incident is over and you need to write the postmortem.

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.951%209.85a1.47%201.47%200%201%201-2.94%200%201.47%201.47%200%200%201%201.47-1.471h1.47V9.85Zm.735%200a1.47%201.47%200%201%201%202.94%200v3.679a1.47%201.47%200%201%201-2.94%200V9.85Z'%20fill='%23E01E5A'/%3e%3cpath%20d='M6.157%203.943a1.47%201.47%200%201%201%200-2.943%201.47%201.47%200%200%201%201.47%201.471v1.472h-1.47Zm0%20.746a1.47%201.47%200%201%201%200%202.943H2.47a1.47%201.47%200%201%201%200-2.943h3.687Z'%20fill='%2336C5F0'/%3e%3cpath%20d='M12.049%206.16a1.47%201.47%200%201%201%202.94%200%201.47%201.47%200%200%201-1.47%201.472h-1.47V6.16Zm-.736%200a1.47%201.47%200%201%201-2.94%200V2.471a1.47%201.47%200%201%201%202.94%200V6.16Z'%20fill='%232EB67D'/%3e%3cpath%20d='M9.843%2012.057a1.47%201.47%200%201%201%200%202.943%201.47%201.47%200%200%201-1.47-1.471v-1.472h1.47Zm0-.735a1.47%201.47%200%201%201%200-2.943h3.687a1.47%201.47%200%201%201%200%202.943H9.843Z'%20fill='%23ECB22E'/%3e%3c/svg%3e)

Slack

PagerDuty

2026-04-22-checkout-5xx

3 files

Folder

postmortem-template.md

Team template

MD

Engineering

/debug

/deploy-checklist

/incident-response

How can I help you today?

M

Meridian

Channels

# eng-announce

# payments-sre

# inc-2026-04-22-checkout-5xx

# support-escalations

Direct messages

Marco Alvarez

Priya Nair

**# inc-2026-04-22-checkout-5xx**14 members

PagerDutyAPP*14:07*

**Triggered** #48213 checkout-service: HTTP 5xx rate 8.4% (threshold 5% for 3 min). Assigned to Priya Nair. Acknowledged 14:09

PN

Priya Nair*14:12*

Looking. 5xx on roughly 24% of checkout requests, p95 at 9.2 s, all `PoolTimeoutError: could not acquire connection within 8000 ms`. The dashboard link in the runbook 404s, using the service overview.

MA

Marco Alvarez*14:15*

Taking IC. Calling it SEV2: checkout is degraded, not down. @Dana Kim can you put a notice on the status page?

PN

Priya Nair*14:21*

Orders DB looks healthy and its connection count is flat, so this is on our side of the pool. What changed on checkout-service since 13:30?

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23181717'%20d='M12%20.3a12%2012%200%200%200-3.8%2023.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73%201.2.09%201.84%201.24%201.84%201.24%201.07%201.83%202.81%201.3%203.49%201%20.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93%200-1.31.47-2.38%201.24-3.22-.13-.3-.54-1.52.11-3.18%200%200%201.01-.32%203.3%201.23a11.5%2011.5%200%200%201%206%200c2.29-1.55%203.3-1.23%203.3-1.23.65%201.66.24%202.88.12%203.18.77.84%201.23%201.91%201.23%203.22%200%204.61-2.8%205.63-5.48%205.92.43.37.81%201.1.81%202.22v3.29c0%20.32.22.7.82.58A12%2012%200%200%200%2012%20.3'/%3e%3c/svg%3e)

deploy-botAPP*14:22*

checkout-service, last 2 production deploys: `13:31` release 2026.04.22-r3 (canary 13:05, prod 13:31, clean) and `14:02` config cfg-7f3c ΓÇ£pool sizing for canary profileΓÇ¥ (prod, no canary stage)

MA

Marco Alvarez*14:26*

r3 sat on canary for 26 minutes with no errors. cfg-7f3c went straight to prod and touches pool sizing. Revert the config first; if that doesnΓÇÖt move the graph we roll back r3.

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23181717'%20d='M12%20.3a12%2012%200%200%200-3.8%2023.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73%201.2.09%201.84%201.24%201.84%201.24%201.07%201.83%202.81%201.3%203.49%201%20.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93%200-1.31.47-2.38%201.24-3.22-.13-.3-.54-1.52.11-3.18%200%200%201.01-.32%203.3%201.23a11.5%2011.5%200%200%201%206%200c2.29-1.55%203.3-1.23%203.3-1.23.65%201.66.24%202.88.12%203.18.77.84%201.23%201.91%201.23%203.22%200%204.61-2.8%205.63-5.48%205.92.43.37.81%201.1.81%202.22v3.29c0%20.32.22.7.82.58A12%2012%200%200%200%2012%20.3'/%3e%3c/svg%3e)

deploy-botAPP*14:41*

checkout-service: revert of cfg-7f3c deployed to production (3/3 regions)

PN

Priya Nair*14:44*

Pool is recovering. 5xx down to 3% and dropping, p95 back under 1 s.

PagerDutyAPP*14:49*

**Resolved** #48213 checkout-service: HTTP 5xx rate 0.2%, below threshold for 5 min. Open for 42 min.

MA

Marco Alvarez*14:56*

Resolved as of 14:49. On PriyaΓÇÖs graph the errors start climbing at 14:04, three minutes before the page, so impact starts at 14:04 or 14:07 depending on how we count. Review is Thursday, I own the doc.

DK

Dana Kim*15:20*

Status page set to resolved. Final support count is 62 tickets, all tagged INC-48213. Peak on the shared graph was 31% at 14:16 if you need it for the doc.

Message #inc-2026-04-22-checkout-5xx

**/**incident-response From #inc-2026-04-22-checkout-5xx and the PagerDuty timeline, reconstruct what happened with timestamps, then draft the postmortem in our template: impact, root cause, contributing factors, and action items with an owner on each. Be blameless. Draft a channel note linking it.

Reading #inc-2026-04-22-checkout-5xx0s

Read4 sources

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.951%209.85a1.47%201.47%200%201%201-2.94%200%201.47%201.47%200%200%201%201.47-1.471h1.47V9.85Zm.735%200a1.47%201.47%200%201%201%202.94%200v3.679a1.47%201.47%200%201%201-2.94%200V9.85Z'%20fill='%23E01E5A'/%3e%3cpath%20d='M6.157%203.943a1.47%201.47%200%201%201%200-2.943%201.47%201.47%200%200%201%201.47%201.471v1.472h-1.47Zm0%20.746a1.47%201.47%200%201%201%200%202.943H2.47a1.47%201.47%200%201%201%200-2.943h3.687Z'%20fill='%2336C5F0'/%3e%3cpath%20d='M12.049%206.16a1.47%201.47%200%201%201%202.94%200%201.47%201.47%200%200%201-1.47%201.472h-1.47V6.16Zm-.736%200a1.47%201.47%200%201%201-2.94%200V2.471a1.47%201.47%200%201%201%202.94%200V6.16Z'%20fill='%232EB67D'/%3e%3cpath%20d='M9.843%2012.057a1.47%201.47%200%201%201%200%202.943%201.47%201.47%200%200%201-1.47-1.471v-1.472h1.47Zm0-.735a1.47%201.47%200%201%201%200-2.943h3.687a1.47%201.47%200%201%201%200%202.943H9.843Z'%20fill='%23ECB22E'/%3e%3c/svg%3e)Read#inc-2026-04-22-checkout-5xx

ReadIncident #48213 timeline

Readpostmortem-template.md

Readerror-rate-graph.png

When did the incident start: first errors or the alert?

14:04, first errors on the graph

14:07, when the alert fired

14:04, first errors on the graph

14:04, from the first errors.

Used 4 sources44s

I rebuilt the incident from the channel and the PagerDuty timeline as 13 timestamped entries, counted impact from 14:04, and gave all five action items an owner and a date. Two numbers I am unsure of are under Open questions, and the channel note waits for your approval.

checkout-5xx-postmortem-2026-04-22.md

Document

Download

inc-48213-action-items.csv

Spreadsheet

Download

**checkout-5xx-postmortem-2026-04-22.md**MDSaved to Incidents / 2026-04-22-checkout-5xx

# Postmortem: checkout 5xx errors, 22 April 2026

**SEV2***Incident* #48213*Impact window* `14:04ΓÇô14:49` UTC (45 min)*Detected* by alert at `14:07`*Incident commander* Marco Alvarez*Status* Draft for review Thu 23 Apr*Template* Blameless format v3

## Summary

A config change shrank checkout-serviceΓÇÖs database connection pool far below afternoon load. About a quarter of checkouts failed for 45 minutes until it was reverted.

## Customer impact

- **4,350 of ~18,900** checkout requests returned 5xx (23%, peak 31% at 14:16)
- **~310 orders** not completed, about $18,000 at $58 average order value
- **62 support tickets** tagged INC-48213; ~1,870 signed-in customers affected

## Timeline (UTC) 13 entries ┬╖ shaded rows are the impact window

| Time | Event | Source |
| --- | --- | --- |
| 14:02 | Config change cfg-7f3c deployed to production, no canary stage | deploy-bot |
| 14:04 | 5xx rate begins climbing | error-rate graph |
| 14:07 | Alert #48213 triggers at 8.4% 5xx | PagerDuty |
| 14:09 | On-call acknowledges | PagerDuty |
| 14:12 | Errors identified as pool timeouts; runbook dashboard link broken | channel |
| 14:15 | Incident commander assigned, SEV2 declared, status page requested | channel |
| 14:16 | Peak error rate 31% | error-rate graph |
| 14:22 | Recent deploys listed; cfg-7f3c identified as untested on canary | deploy-bot |
| 14:26 | Decision: revert cfg-7f3c before considering a release rollback | channel |
| 14:41 | Revert live in all three regions | deploy-bot |
| 14:44 | 5xx at 3% and falling | channel |
| 14:49 | Alert resolves; end of impact window | PagerDuty |
| 15:20 | Status page resolved; 62 tickets counted | channel |

## Root cause

cfg-7f3c set `db.pool.max` to 20 connections per instance, a value meant for the canary profile. The canary and production profiles read the same key, so production picked it up at 14:02. At ~420 requests a minute the pool was exhausted within two minutes; requests waited the full 8-second acquire timeout and returned 5xx until the revert at 14:41 let the pool refill.

## Contributing factors

1. Config changes deploy without the canary stage that releases use.
2. The pool-saturation alert exists on the orders database but not on checkout-service, so detection waited for the 5xx alert.
3. The runbookΓÇÖs dashboard link pointed at a retired dashboard.
4. An 8 s acquire timeout turns pool pressure into slow failures rather than fast ones.

## What went well

- The alert fired within three minutes of first errors.
- The deploy-bot listing made the untested change obvious within 15 minutes of the page.
- Reverting first avoided an unnecessary release rollback.

## Action items 5, each with an owner and a date

| # | Action | Owner | Due | Addresses |
| --- | --- | --- | --- | --- |
| 1 | Send config changes through the same canary stage as releases | Marco Alvarez (Platform) | 6 May | Factor 1 |
| 2 | Add a pool-saturation alert on checkout-service at 80% for 2 min | Priya Nair (SRE) | 29 Apr | Factor 2 |
| 3 | Split canary and production pool settings into separate keys | Luis Romero (Checkout) | 13 May | Root cause |
| 4 | Fix runbook dashboard links and add a weekly link check | Dana Kim (On-call tooling) | 25 Apr | Factor 3 |
| 5 | Lower the acquire timeout and fail fast when the pool is saturated | Luis Romero (Checkout) | 20 May | Factor 4 |

## Open questions

- ΓÇ£Orders not completedΓÇ¥ assumes no retries after 14:49; confirm against next-day orders before the review.
- The 1,870 customer count covers signed-in sessions only; guest checkouts are not in the logs I had.

Every timeline entry comes from a message or an alert.

Every action item already has an owner and a date.

Claude wants to use **Send message draft** from Slack

To **#inc-2026-04-22-checkout-5xx**

Postmortem draft for INC-48213: checkout-5xx-postmortem-2026-04-22.md in the incident folder. Impact 14:04ΓÇô14:49 UTC, root cause cfg-7f3c pool setting, five action items with owners; please comment in the doc before ThursdayΓÇÖs review.

Allow onceAlways allowDeny

Draft saved in Slack for you to send

**Postmortem first draft**Weekdays at 6:00 PM

Each run

Drafts a postmortem for each resolved incident

Saves it to the incident folder*for review*

Claude Academy

εâü

εâü0:03 / 0:561├ù

Illustration. Product screens are simplified.

Draft the incident postmortem

The incident is over and you need to write the postmortem.

Using the Engineering pluginΓÇÖs incident response skill, ask for a timestamped sequence and owned action items.

Claude reads the channel, the alert timeline and your template.

When something is yours to decide, Claude stops and asks.

Claude says what it rebuilt and gives you the postmortem and a draft note.

Every timeline entry comes from a message or an alert.

Every action item already has an owner and a date.

You approve the channel note first, and can schedule a first draft after every incident.

The postmortem is written from what actually happened, ready to review.

From #inc-2026-04-22-checkout-5xx and the PagerDuty timeline, reconstruct what happened with timestamps, then draft the postmortem in our template: impact, root cause, contributing factors, and action items with an owner on each. Be blameless. Draft a channel note linking it.

When did the incident start: first errors or the alert? 14:04, first errors on the graph / 14:07, when the alert fired

I rebuilt the incident from the channel and the PagerDuty timeline as 13 timestamped entries, counted impact from 14:04, and gave all five action items an owner and a date. Two numbers I am unsure of are under Open questions, and the channel note waits for your approval.

checkout-5xx-postmortem-2026-04-22.md, inc-48213-action-items.csv

Skill: /incident-response (Engineering)

Connectors: Slack, PagerDuty

## Set up[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#set-up)

### Try a plugin[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#try-a-plugin)

The Engineering plugin ships with `/incident-response` and other incident-and-ops skills as a starting point, already structured to write a blameless postmortem with a timestamped timeline. If your admin manages plugins and it's not available yet, skip this step. The prompt below works without it.

εâà

EngineeringStreamline engineering workflows ΓÇö standups, code review, architecture decisions, incident response, and technical documentation. Works with your existing tools or standalone.

[εÇüAdd](https://claude.ai/desktop/customize/plugins/new?marketplace=github.com%2Fanthropics%2Fknowledge-work-plugins&plugin=engineering)

`/incident-response`Run an incident response workflow ΓÇö triage, communicate, and write postmortem.

[Open in Claude](https://claude.ai/new?surface=cowork&q=%2Fincident-response)

`/standup`Generate a standup update from recent activity.

[Open in Claude](https://claude.ai/new?surface=cowork&q=%2Fstandup)

εÇºShow all 10 skills

### Connect your tools[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#connect-your-tools)

Claude is more powerful when it works directly with your systems. You control permissions and access. [Learn about tool access(opens in new tab)](https://support.claude.com/en/articles/13730515-manage-claude-s-tool-access).

[Add a connector(opens in new tab)](https://claude.ai/desktop/customize/connectors) for each tool you want Claude to use.

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.951%209.85a1.47%201.47%200%201%201-2.94%200%201.47%201.47%200%200%201%201.47-1.471h1.47V9.85Zm.735%200a1.47%201.47%200%201%201%202.94%200v3.679a1.47%201.47%200%201%201-2.94%200V9.85Z'%20fill='%23E01E5A'/%3e%3cpath%20d='M6.157%203.943a1.47%201.47%200%201%201%200-2.943%201.47%201.47%200%200%201%201.47%201.471v1.472h-1.47Zm0%20.746a1.47%201.47%200%201%201%200%202.943H2.47a1.47%201.47%200%201%201%200-2.943h3.687Z'%20fill='%2336C5F0'/%3e%3cpath%20d='M12.049%206.16a1.47%201.47%200%201%201%202.94%200%201.47%201.47%200%200%201-1.47%201.472h-1.47V6.16Zm-.736%200a1.47%201.47%200%201%201-2.94%200V2.471a1.47%201.47%200%201%201%202.94%200V6.16Z'%20fill='%232EB67D'/%3e%3cpath%20d='M9.843%2012.057a1.47%201.47%200%201%201%200%202.943%201.47%201.47%200%200%201-1.47-1.471v-1.472h1.47Zm0-.735a1.47%201.47%200%201%201%200-2.943h3.687a1.47%201.47%200%201%201%200%202.943H9.843Z'%20fill='%23ECB22E'/%3e%3c/svg%3e)

Slack

Read the incident channel end to end and pull every timestamp, decision, and status update.

[εÇüConnect](https://claude.ai/desktop/directory/slack)

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%2306AC38'%20d='M4.05%2017.71h4.6V24h-4.6zM16.59.32C14.75.01%2013.45%200%2011.13%200H4.05v14.19h7.24c2.05%200%203.59-.13%204.95-.96%201.5-.9%202.71-2.77%202.71-5.55%200-2.98-1.39-5.01-2.36-5.85C15.89.93%2016.59.32%2016.59.32zm-4.66%2010.39H8.65V3.55h2.87c2.96%200%204.45%201.12%204.45%203.53%200%202.59-1.62%203.63-4.04%203.63z'/%3e%3c/svg%3e)

PagerDuty

Pull the alert timeline, who was paged, and when the incident was acknowledged and resolved.

[εÇüConnect](https://claude.ai/desktop/directory/pagerduty)

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23632CA6'%20d='m20.43%2017.56-1.86-1.24-1.6%202.63-1.85-.53-1.73%202.7.07.71%208.92-1.63-.52-6.45zm-6.33-3.64c.46-.06.86-.13%201.35-.42.08-.32.1-.83-.04-1.43-.21-.87-.5-1.4-1.1-1.31-.6.1-.63.84-.42%201.71.12.5.33.98.54%201.28zm-2.54.4c.45-.08.96-.43%201.12-.64-.12-.18-.33-.54-.42-1.04-.32-.05-.6-.01-.92.19-.43.26-.77.86-.67%201.28.24.24.53.28.89.21zm-1.87.92c.18-.32.13-.86-.14-1.28-.19.02-.38.07-.57.18-.42.24-.86.77-.73%201.24.35.19.98.2%201.44-.14zm12.63%206.24-1.06-13.1L1.68.13.07%2019.05l8.6%201.24%201.55-2.42c-.85-.56-1.38-1.4-1.62-2.06-.42-1.14-.07-2.45.86-3.13.24-.18.5-.3.77-.37-.07-.43-.01-.93.24-1.37.42-.73%201.2-1.12%202-1.06.06-.58.36-1.13.9-1.46.86-.53%201.98-.33%202.63.44.35-.06.73-.02%201.12.14%201.21.5%201.6%201.88%201.39%202.96.5.36.86.86%201.02%201.45.33%201.21-.24%202.5-1.32%203.07l-1.37%202.25%201.84.53%201.58-2.6%202.44%201.63.63-.07zm-14.2-9.95c.14-.65.86-1.02%201.14-1.18-.33-.56-.5-1.28-.42-1.84.14-.93.93-1.5%201.63-1.43-.14-.5-.14-1.07.06-1.6.36-.93%201.32-1.36%202.14-1%20.03-.5.24-1%20.65-1.36.77-.7%201.93-.6%202.6.2.38-.2.84-.24%201.28-.07.86.33%201.28%201.32.93%202.2.43.2.77.6.93%201.1.3.93-.2%201.93-1.1%202.27.1.45.04.93-.2%201.35-.18.32-.43.55-.71.7.28.59.37%201.27.2%201.93l.5.35c.31-.55.85-.93%201.5-.98a8.53%208.53%200%200%201-.06-2.24c.2-1.84%201.36-2.56%202.35-2.45.43.05.77.24%201.02.5l.23-2.85L3.07%201.7%201.73%2017.56l5.77.83c-.12-.5-.12-1.02.04-1.5-.86-.42-1.5-1.32-1.5-2.4a2.6%202.6%200%200%201%201.28-2.24c-.24-.43-.33-.93-.2-1.43z'/%3e%3c/svg%3e)

DatadogOptional

Attach the error-rate and latency graphs for the impact window.

[εÇüConnect](https://claude.ai/desktop/directory/datadog)

[εÇòBrowse connectors in Claude](https://claude.ai/desktop/customize/connectors)

εéù

**Want to try this task before setting anything up?** Drag in your files, or give Claude access to a folder in the Claude desktop app. Then start with the prompt.

### Set your working folder[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#set-your-working-folder)

Drag the files you'll use (your postmortem template, the runbook, any log exports or graph screenshots) into one folder and [give Claude access to it(opens in new tab)](https://academy.claude.com/tutorials/navigating-the-claude-desktop-app#folders) in the Claude desktop app. Claude reads the template from there and writes the draft back to it. [Create a project(opens in new tab)](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork) from your incidents folder so your template, severity definitions, and blameless-language guide stay attached.

Incidents / 2026-04-22-checkout-5xx

postmortem-template.mdJan 9, 20263 KB

checkout-service-logs.txtApr 22, 20261.4 MB

error-rate-graph.pngApr 22, 202688 KB

In CoworkΓÇÖs chat bar:εü▓Incidents / 2026-04-22-checkout-5xxεÇº

## The prompt[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#the-prompt)

### Copy this into Claude[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#copy-this-into-claude)

From #inc-2026-04-22-checkout-5xx, reconstruct the sequence of events with timestamps, write the customer impact summary, identify the root cause and contributing factors, and draft the postmortem in our template with owners on every action item. Be blameless: describe what the system did, not who made a mistake.

εüû

εü▓Incidents / 2026-04-22-checkout-5xxεÇòOpen in Claude

### Why this works[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#why-this-works)

εÇ▒Prompt

**Reconstruct, don't summarize.** Asking for the timestamped sequence means the timeline is built from evidence, not memory.

εÇ▒Prompt

**Separate root cause from contributing factors.** Forces a real causal chain instead of a single scapegoat line.

εÇ▒Prompt

**State the tone you want.** Language stays on system behavior; the doc survives review.

εüòSource

**Provide your template as context.** Output drops straight into your sections, your severity scale, your action-item format.

### Get a better draft[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#get-a-better-draft)

εÇ┐Practice

**Add an example to match.** Drop an example you like into the folder and Claude matches your structure and voice.

εÇ┐Practice

**Ask it to flag uncertainty.** Add "flag anything you're not confident about" so you know where to look first when you review the draft.

## Make Claude work for you[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#make-claude-work-for-you)

Tell Claude your team's standards for postmortems, such as your severity definitions and your blameless-language rules, then save what you've done as a skill of your own. A few minutes of conversation and it runs with your standards from then on.

Make what we've done in this task so far into a skill called /postmortem-draft.

εüû

εü▓IncidentsεÇòOpen in Claude

Review the skill, and save it if Claude hasn't already.

εéù

**Tip:** tell Claude to edit the skill for you.

## Make it repeatable[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#make-it-repeatable)

### Run it when the incident closes[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#run-it-when-the-incident-closes)

The draft should exist before the review meeting is scheduled. Ask Claude to set up a scheduled task, or open **Scheduled** in the sidebar, and `/postmortem-draft` runs on each resolved incident and writes the first draft into the matching folder.

Set up a scheduled task for every weekday at 6pm: check PagerDuty for incidents resolved since the last run, run /postmortem-draft on each one, and write the draft to Incidents/<incident-folder>/postmortem-draft.md.

εüû

εü▓IncidentsεÇòOpen in Claude

εüâScheduled taskActive

Postmortem first draft

Every weekday at 6pm, finds incidents resolved since the last run, runs `/postmortem-draft` against the channel and timeline, and writes the draft to the incident folder.

Every **weekdays at 6:00pm**[εÇòOpen in Claude](https://claude.ai/desktop/scheduled-task)

To use a folder on your computer during a scheduled task, keep your computer on and awake with the Claude desktop app open so Claude can access it.

## Share with your teammates[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#share-with-your-teammates)

Your `/postmortem-draft` skill now carries your template, your severity definitions, and your blameless-language rules. Share it so every on-call engineer writes the doc the same way, and the review meeting starts at "is this right" instead of "who's writing this up."

εéÅ

Share the skill

You can share a skill you created. In [your skills(opens in new tab)](https://claude.ai/customize/skills/yours), open the **...** menu next to `/postmortem-draft`, select **Share**, and pick your teammates. For your whole organization, open the skill and select **Publish to org**, if your admin allows. They get the skill with your template and tone baked in, so they don't have to build it again.

## What changes for incident review[εéÖ](https://academy.claude.com/use-cases/incident-postmortem#what-changes-for-incident-review)

You have a postmortem drafted from the incident record, with an owner on every action item ΓÇö ready to review instead of write.

You did this for one incident. The same approach covers on-call handoffs, runbook updates, and sprint retros ΓÇö each one a skill your team runs the same way.

[Next: Sprint retro and on-call handoffεÇÉ](https://academy.claude.com/use-cases/sprint-retro-handoff)
